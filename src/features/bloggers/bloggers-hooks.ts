import { keepPreviousData, useQuery } from "@tanstack/react-query"
import { fetchBlogger, fetchBloggers } from "./bloggers-api"

export const useBloggers = (searchTerm: string) =>
  useQuery({
    queryKey: ["bloggers", "list", searchTerm],
    queryFn: () => fetchBloggers(searchTerm),
    placeholderData: keepPreviousData,
  })

export const useBlogger = (bloggerId: string) =>
  useQuery({ queryKey: ["bloggers", "detail", bloggerId], queryFn: () => fetchBlogger(bloggerId) })
