import { useQuery } from "@tanstack/react-query"
import { fetchBlogger, fetchBloggers } from "./bloggers-api"

export const useBloggers = () => useQuery({ queryKey: ["bloggers", "list"], queryFn: fetchBloggers })

export const useBlogger = (bloggerId: string) =>
  useQuery({ queryKey: ["bloggers", "detail", bloggerId], queryFn: () => fetchBlogger(bloggerId) })
