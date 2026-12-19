import axios from "axios"
import type { ApiResponse } from "@/shared/api/api-types"
import { httpClient } from "@/shared/api/http-client"
import type { AuthResponse, AuthTokens, LoginPayload, RegisterPayload, VerifyOtpPayload } from "./auth-types"

export const login = async (payload: LoginPayload) => {
  const response = await httpClient.post<ApiResponse<AuthResponse>>("app-users/login/phone", payload)
  return response.data.data
}

export const registerUser = async (payload: RegisterPayload) => {
  const response = await httpClient.post<ApiResponse<AuthResponse>>("app-users/register/phone", payload)
  return response.data.data
}

export const verifyOtp = async (payload: VerifyOtpPayload) => {
  const response = await httpClient.post<ApiResponse<AuthResponse>>("app-users/verify-otp", payload)
  return response.data.data
}

export const requestAccessToken = async (refreshToken: string) => {
  // When the Authorization header is set, auth/refresh-token reads the refresh token from it instead of
  // the body, so this request skips httpClient, whose interceptor sets that header to the access token.
  const response = await axios.post<ApiResponse<Pick<AuthTokens, "accessToken">>>(
    "auth/refresh-token",
    { refreshToken },
    { baseURL: httpClient.defaults.baseURL },
  )
  return response.data.data.accessToken
}
