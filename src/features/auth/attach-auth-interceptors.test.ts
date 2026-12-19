import { beforeEach, expect, it, jest } from "@jest/globals"
import axios, { AxiosError, type InternalAxiosRequestConfig } from "axios"
import { Alert } from "react-native"
import { requestAccessToken } from "./auth-api"
import { attachAuthInterceptors } from "./attach-auth-interceptors"
import { useSessionStore } from "./session-store"

jest.mock("./auth-api", () => ({ requestAccessToken: jest.fn() }))

const respondWith = (config: InternalAxiosRequestConfig, status: number) => {
  const response = { status, statusText: "", data: {}, headers: {}, config }
  if (status < 400) return Promise.resolve(response)
  return Promise.reject(new AxiosError("Request failed", undefined, config, null, response))
}

const createClient = (statusFor: (authorization: unknown) => number) => {
  const adapter = jest.fn((config: InternalAxiosRequestConfig) =>
    respondWith(config, statusFor(config.headers.Authorization)),
  )
  const client = axios.create({ adapter })
  attachAuthInterceptors(client)
  return { client, adapter }
}

beforeEach(() => {
  jest.mocked(requestAccessToken).mockReset()
  useSessionStore.setState({
    session: { user: { name: "Mona" }, accessToken: "expired-token", refreshToken: "refresh-token" },
  })
})

it("sends the session's access token", async () => {
  const { client, adapter } = createClient(() => 200)

  await client.get("meals")

  expect(adapter.mock.calls[0][0].headers.Authorization).toBe("Bearer expired-token")
})

it("refreshes the access token once for concurrent 401s and retries each request with it", async () => {
  jest.mocked(requestAccessToken).mockResolvedValue("fresh-token")
  const { client, adapter } = createClient((authorization) => (authorization === "Bearer fresh-token" ? 200 : 401))

  await Promise.all([client.get("meals"), client.get("bloggers")])

  expect(requestAccessToken).toHaveBeenCalledTimes(1)
  expect(requestAccessToken).toHaveBeenCalledWith("refresh-token")
  expect(useSessionStore.getState().session?.accessToken).toBe("fresh-token")
  expect(adapter).toHaveBeenCalledTimes(4)
})

it("rejects without retrying again when the refreshed token is also refused", async () => {
  jest.mocked(requestAccessToken).mockResolvedValue("fresh-token")
  const { client, adapter } = createClient(() => 401)

  await expect(client.get("meals")).rejects.toMatchObject({ response: { status: 401 } })

  expect(adapter).toHaveBeenCalledTimes(2)
})

it("signs out and tells the user when the refresh token is refused", async () => {
  jest.spyOn(Alert, "alert").mockImplementation(jest.fn())
  jest.mocked(requestAccessToken).mockRejectedValue(
    new AxiosError("Forbidden", undefined, undefined, null, {
      status: 403,
      statusText: "",
      data: {},
      headers: {},
      config: {} as InternalAxiosRequestConfig,
    }),
  )
  const { client } = createClient(() => 401)

  await expect(client.get("meals")).rejects.toMatchObject({ response: { status: 401 } })

  expect(useSessionStore.getState().session).toBeNull()
  expect(Alert.alert).toHaveBeenCalledWith("Session ended", "Please log in again.")
})

it("keeps the session when the refresh fails for another reason", async () => {
  jest.mocked(requestAccessToken).mockRejectedValue(new Error("Network Error"))
  const { client } = createClient(() => 401)

  await expect(client.get("meals")).rejects.toMatchObject({ response: { status: 401 } })

  expect(useSessionStore.getState().session).not.toBeNull()
})

it("does not refresh when signed out", async () => {
  useSessionStore.setState({ session: null })
  const { client, adapter } = createClient(() => 401)

  await expect(client.get("meals")).rejects.toMatchObject({ response: { status: 401 } })

  expect(adapter.mock.calls[0][0].headers.Authorization).toBeUndefined()
  expect(requestAccessToken).not.toHaveBeenCalled()
})
