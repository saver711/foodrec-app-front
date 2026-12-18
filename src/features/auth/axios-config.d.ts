import "axios"

declare module "axios" {
  interface AxiosRequestConfig {
    isRetryAfterRefresh?: boolean
  }
}
