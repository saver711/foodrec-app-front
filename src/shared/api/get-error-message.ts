import type { ApiError } from "./api-types"

export const getErrorMessage = (error: ApiError) => error.response?.data.message ?? error.message
