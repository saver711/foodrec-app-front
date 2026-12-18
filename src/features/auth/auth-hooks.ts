import { useMutation } from "@tanstack/react-query"
import { login, registerUser, verifyOtp } from "./auth-api"
import type { AuthResponse } from "./auth-types"
import { useSessionStore } from "./session-store"

const useSignInFromAuthResponse = () => {
  const signIn = useSessionStore((state) => state.signIn)
  return ({ user, accessToken, refreshToken }: AuthResponse) =>
    signIn({ user: { name: user.name }, accessToken, refreshToken })
}

export const useLogin = () => useMutation({ mutationFn: login, onSuccess: useSignInFromAuthResponse() })

export const useRegister = () => useMutation({ mutationFn: registerUser })

export const useVerifyOtp = () => useMutation({ mutationFn: verifyOtp, onSuccess: useSignInFromAuthResponse() })
