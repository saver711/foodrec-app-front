import { beforeEach, expect, it } from "@jest/globals"
import { userEvent } from "@testing-library/react-native"
import { renderRouter, screen } from "expo-router/testing-library"
import { createQueryWrapper } from "@/shared/testing/create-query-wrapper"
import { mockApi } from "@/shared/testing/mock-api"
import { useSessionStore } from "../session-store"
import RegisterScreen from "./register-screen"

beforeEach(() => {
  useSessionStore.setState({ session: null })
})

it("asks for the OTP after registering and verifies it for the registered user", async () => {
  const adapter = mockApi(() => ({
    data: { message: "", data: { user: { _id: "u1", name: "Mona" }, accessToken: "access", refreshToken: "refresh" } },
  }))
  const user = userEvent.setup()
  await renderRouter({ register: RegisterScreen }, { initialUrl: "/register", wrapper: createQueryWrapper() })

  await user.type(screen.getByLabelText("Name"), "Mona")
  await user.type(screen.getByLabelText("Phone"), "01012345678")
  await user.type(screen.getByLabelText("Password"), "secret")
  await user.press(screen.getByRole("button", { name: "Register" }))
  await user.type(await screen.findByLabelText("Code sent to 01012345678"), "123456")
  await user.press(screen.getByRole("button", { name: "Verify" }))

  expect(adapter.mock.calls.map(([request]) => [request.url, JSON.parse(request.data)])).toEqual([
    ["app-users/register/phone", { name: "Mona", phone: "01012345678", password: "secret" }],
    ["app-users/verify-otp", { _id: "u1", otp: "123456" }],
  ])
  expect(useSessionStore.getState().session?.user.name).toBe("Mona")
})
