import type { UseQueryResult } from "@tanstack/react-query"
import type { ReactNode } from "react"
import { getErrorMessage } from "../api/get-error-message"
import { LoadingView, MessageView } from "./status-views"

type QueryBoundaryProps<TData> = {
  query: Pick<UseQueryResult<TData>, "data" | "error">
  children: (data: TData) => ReactNode
}

export const QueryBoundary = <TData,>({ query, children }: QueryBoundaryProps<TData>) => {
  if (query.data !== undefined) return children(query.data)
  if (query.error) return <MessageView message={getErrorMessage(query.error)} />
  return <LoadingView />
}
