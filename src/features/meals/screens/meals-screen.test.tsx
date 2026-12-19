import { expect, it } from "@jest/globals"
import { Tabs } from "expo-router/js-tabs"
import { act, fireEvent, renderRouter, screen, waitFor } from "expo-router/testing-library"
import { createQueryWrapper } from "@/shared/testing/create-query-wrapper"
import { mockApi } from "@/shared/testing/mock-api"
import MealsScreen from "./meals-screen"

const TabsLayout = () => (
  <Tabs>
    <Tabs.Screen name="index" />
  </Tabs>
)

it("searches meals by the text typed in the header search bar", async () => {
  const adapter = mockApi(() => ({ data: { message: "", data: [] } }))
  await renderRouter({ _layout: TabsLayout, index: MealsScreen }, { wrapper: createQueryWrapper() })

  await act(() => fireEvent.press(screen.getAllByRole("button")[0]))
  await act(() => fireEvent(screen.getByPlaceholderText("Search meals"), "change", { nativeEvent: { text: "koshary" } }))

  await waitFor(() => expect(adapter.mock.lastCall?.[0].params).toMatchObject({ mealName: "koshary" }))
})
