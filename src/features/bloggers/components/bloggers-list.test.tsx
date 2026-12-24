import { expect, it } from "@jest/globals"
import { act, fireEvent, renderRouter, screen } from "expo-router/testing-library"
import { useState } from "react"
import { Pressable, Text } from "react-native"
import { createQueryWrapper } from "@/shared/testing/create-query-wrapper"
import { mockApi } from "@/shared/testing/mock-api"
import { BloggersList } from "./bloggers-list"

const renderBloggersList = (searchTerm: string) =>
  renderRouter({ index: () => <BloggersList searchTerm={searchTerm} /> }, { wrapper: createQueryWrapper() })

it("lists the bloggers whose name matches the search", async () => {
  const adapter = mockApi(() => ({
    data: { message: "", data: [{ _id: "b1", name: "Nour Eats Cairo", bio: "", socialLinks: [] }] },
  }))

  await renderBloggersList("nour")

  expect(await screen.findByText("Nour Eats Cairo")).toBeOnTheScreen()
  expect(adapter.mock.calls[0][0].params).toMatchObject({ name: "nour" })
})

it("says there are no bloggers yet when nothing is searched", async () => {
  mockApi(() => ({ data: { message: "", data: [] } }))

  await renderBloggersList("")

  expect(await screen.findByText("No bloggers yet")).toBeOnTheScreen()
})

it("says no blogger matches the search", async () => {
  mockApi(() => ({ data: { message: "", data: [] } }))

  await renderBloggersList("zz")

  expect(await screen.findByText('No results for "zz"')).toBeOnTheScreen()
  expect(screen.queryByText("No bloggers yet")).not.toBeOnTheScreen()
})

it("shows a loader, not the previous search's empty result, while the next search loads", async () => {
  mockApi((request) => (request.params.name === "a" ? { data: { message: "", data: [] } } : new Promise(() => {})))
  const SearchAgain = () => {
    const [searchTerm, setSearchTerm] = useState("a")
    return (
      <>
        <Pressable onPress={() => setSearchTerm("b")}>
          <Text>Search b</Text>
        </Pressable>
        <BloggersList searchTerm={searchTerm} />
      </>
    )
  }
  await renderRouter({ index: SearchAgain }, { wrapper: createQueryWrapper() })
  expect(await screen.findByText('No results for "a"')).toBeOnTheScreen()

  await act(() => fireEvent.press(screen.getByText("Search b")))

  expect(screen.getByLabelText("Loading")).toBeOnTheScreen()
  expect(screen.queryByText('No results for "b"')).not.toBeOnTheScreen()
})
