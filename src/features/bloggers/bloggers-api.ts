import type { ApiResponse } from "@/shared/api/api-types"
import { httpClient } from "@/shared/api/http-client"
import type { Blogger } from "./blogger-types"

export const fetchBloggers = async (searchTerm: string) => {
  const response = await httpClient.get<ApiResponse<Blogger[]>>("bloggers", {
    params: { sortBy: "recommendations", sortOrder: "desc", perPage: 25, name: searchTerm },
  })
  return response.data.data
}

export const fetchBlogger = async (bloggerId: string) => {
  const response = await httpClient.post<ApiResponse<Blogger[]>>("bloggers/bloggersIds", { bloggersIds: bloggerId })
  return response.data.data[0]
}
