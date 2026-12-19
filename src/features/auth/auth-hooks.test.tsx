import { beforeEach, expect, it } from "@jest/globals"
import { act, renderHook } from "@testing-library/react-native"
import { createQueryWrapper } from "@/shared/testing/create-query-wrapper"
import { mockApi } from "@/shared/testing/mock-api"
import { useLogin, useRegister, useVerifyOtp } from "./auth-hooks"
import { useSessionStore } from "./session-store"

beforeEach(() => {
  useSessionStore.setState({ session: null })
  mockApi(() => ({
    data: {
      message: "",
      data: { user: { _id: "u1", name: "Mona", phone: "01012345678" }, accessToken: "access", refreshToken: "refresh" },
    },
  }))
})

it("signs in with the user's name and tokens after logging in", async () => {
  const { result } = await renderHook(() => useLogin(), { wrapper: createQueryWrapper() })

  await act(() => result.current.mutateAsync({ phone: "01012345678", password: "secret" }))

  expect(useSessionStore.getState().session).toEqual({
    user: { name: "Mona" },
    accessToken: "access",
    refreshToken: "refresh",
  })
})

it("signs in after the OTP is verified", async () => {
  const { result } = await renderHook(() => useVerifyOtp(), { wrapper: createQueryWrapper() })

  await act(() => result.current.mutateAsync({ _id: "u1", otp: "123456" }))

  expect(useSessionStore.getState().session?.accessToken).toBe("access")
})

it("does not sign in on register, before the phone is verified", async () => {
  const { result } = await renderHook(() => useRegister(), { wrapper: createQueryWrapper() })

  await act(() => result.current.mutateAsync({ name: "Mona", phone: "01012345678", password: "secret" }))

  expect(useSessionStore.getState().session).toBeNull()
})
