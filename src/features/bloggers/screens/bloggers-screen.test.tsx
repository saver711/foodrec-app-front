import { expect, it } from "@jest/globals"
import { Stack } from "expo-router"
import { act, fireEvent, renderRouter, screen, waitFor } from "expo-router/testing-library"
import { createQueryWrapper } from "@/shared/testing/create-query-wrapper"
import { mockApi } from "@/shared/testing/mock-api"
import BloggersScreen from "./bloggers-screen"

const StackLayout = () => (
  <Stack>
    <Stack.Screen name="index" />
  </Stack>
)

it("searches bloggers by the text typed in the header search bar", async () => {
  const adapter = mockApi(() => ({ data: { message: "", data: [] } }))
  await renderRouter({ _layout: StackLayout, index: BloggersScreen }, { wrapper: createQueryWrapper() })

  const [searchBar] = screen.container.queryAll((instance) => instance.props.placeholder === "Search bloggers")
  await act(() => fireEvent(searchBar, "changeText", { nativeEvent: { text: "omar" } }))

  await waitFor(() => expect(adapter.mock.lastCall?.[0].params).toMatchObject({ name: "omar" }))
})
