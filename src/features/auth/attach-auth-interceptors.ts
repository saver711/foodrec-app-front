import { type AxiosInstance, HttpStatusCode, isAxiosError } from "axios"
import { Alert } from "react-native"
import { requestAccessToken } from "./auth-api"
import { useSessionStore } from "./session-store"

export const attachAuthInterceptors = (client: AxiosInstance) => {
  let pendingRefresh: Promise<string> | null = null

  const refreshAccessToken = (refreshToken: string) => {
    pendingRefresh ??= requestAccessToken(refreshToken).finally(() => {
      pendingRefresh = null
    })
    return pendingRefresh
  }

  client.interceptors.request.use((request) => {
    const accessToken = useSessionStore.getState().session?.accessToken
    if (accessToken) request.headers.Authorization = `Bearer ${accessToken}`
    return request
  })

  client.interceptors.response.use(undefined, async (error) => {
    const { session, updateAccessToken, signOut } = useSessionStore.getState()
    const failedRequest = error.config
    if (!session || error.response?.status !== HttpStatusCode.Unauthorized || failedRequest.isRetryAfterRefresh) {
      throw error
    }
    try {
      updateAccessToken(await refreshAccessToken(session.refreshToken))
    } catch (refreshError) {
      if (isAxiosError(refreshError) && refreshError.response?.status === HttpStatusCode.Forbidden) {
        signOut()
        Alert.alert("Session ended", "Please log in again.")
      }
      throw error
    }
    return client({ ...failedRequest, isRetryAfterRefresh: true })
  })
}
