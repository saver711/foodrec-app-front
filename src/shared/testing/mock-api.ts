import { jest } from "@jest/globals"
import { AxiosError, type InternalAxiosRequestConfig } from "axios"
import { httpClient } from "../api/http-client"

type MockResponse = { status?: number; data?: unknown }

export const mockApi = (respond: (request: InternalAxiosRequestConfig) => MockResponse | Promise<MockResponse>) => {
  const adapter = jest.fn(async (config: InternalAxiosRequestConfig) => {
    const { status = 200, data = {} } = await respond(config)
    const response = { status, statusText: "", headers: {}, config, data }
    if (status >= 400) throw new AxiosError("Request failed", undefined, config, null, response)
    return response
  })
  httpClient.defaults.adapter = adapter
  return adapter
}
