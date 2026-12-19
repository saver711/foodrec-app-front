import type { AxiosError } from "axios"

export type ApiResponse<T> = {
  message: string
  data: T
}

export type ApiError = AxiosError<{ message: string; errorCode?: string }>
