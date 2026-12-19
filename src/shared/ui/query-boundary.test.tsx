import { expect, it } from "@jest/globals"
import { render, screen } from "@testing-library/react-native"
import { AxiosError, type InternalAxiosRequestConfig } from "axios"
import { Text } from "react-native"
import { QueryBoundary } from "./query-boundary"

const notFoundError = new AxiosError("Request failed", undefined, undefined, null, {
  status: 404,
  statusText: "",
  headers: {},
  config: {} as InternalAxiosRequestConfig,
  data: { message: "Blogger not found" },
})

const renderBoundary = (query: { data: string | undefined; error: typeof notFoundError | null }) =>
  render(<QueryBoundary query={query}>{(name) => <Text>{name}</Text>}</QueryBoundary>)

it("keeps showing the loaded data when a refetch fails", async () => {
  await renderBoundary({ data: "Mona", error: notFoundError })

  expect(screen.getByText("Mona")).toBeOnTheScreen()
  expect(screen.queryByText("Blogger not found")).not.toBeOnTheScreen()
})

it("shows the API's error message when there is no data", async () => {
  await renderBoundary({ data: undefined, error: notFoundError })

  expect(screen.getByText("Blogger not found")).toBeOnTheScreen()
})

it("shows a loading indicator until data or an error arrives", async () => {
  await renderBoundary({ data: undefined, error: null })

  expect(screen.getByLabelText("Loading")).toBeOnTheScreen()
})
