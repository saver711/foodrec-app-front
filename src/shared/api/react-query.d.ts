import "@tanstack/react-query"
import type { ApiError } from "./api-types"

declare module "@tanstack/react-query" {
  interface Register {
    defaultError: ApiError
  }
}
