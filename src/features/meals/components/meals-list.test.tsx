import { expect, it } from "@jest/globals"
import { act, fireEvent, renderRouter, screen } from "expo-router/testing-library"
import { useState } from "react"
import { Pressable, Text } from "react-native"
import { createQueryWrapper } from "@/shared/testing/create-query-wrapper"
import { mockApi } from "@/shared/testing/mock-api"
import type { MealFilters } from "../meal-types"
import { MealsList } from "./meals-list"

const renderMealsList = (filters: MealFilters = { bloggerId: "b1" }) =>
  renderRouter({ index: () => <MealsList filters={filters} /> }, { wrapper: createQueryWrapper() })

it("lists the meals the API returns for the filter", async () => {
  const adapter = mockApi(() => ({
    data: {
      message: "",
      data: [
        {
          _id: "m1",
          mealName: "Koshari",
          mealImages: [],
          blogger: { name: "Mona" },
          restaurant: { name: "Abou Tarek" },
        },
      ],
    },
  }))

  await renderMealsList()

  expect(await screen.findByText("Koshari")).toBeOnTheScreen()
  expect(adapter.mock.calls[0][0].params).toMatchObject({ bloggersIds: "b1" })
})

it("says so when there are no meals", async () => {
  mockApi(() => ({ data: { message: "", data: [] } }))

  await renderMealsList()

  expect(await screen.findByText("No meals yet")).toBeOnTheScreen()
})

it("searches meals by name and says so when none match", async () => {
  const adapter = mockApi(() => ({ data: { message: "", data: [] } }))

  await renderMealsList({ mealName: "pizza" })

  expect(await screen.findByText('No results for "pizza"')).toBeOnTheScreen()
  expect(screen.queryByText("No meals yet")).not.toBeOnTheScreen()
  expect(adapter.mock.calls[0][0].params).toMatchObject({ mealName: "pizza" })
})

it("shows the API's error message when the meals fail to load", async () => {
  mockApi(() => ({ status: 500, data: { message: "Failed to fetch recommendations" } }))

  await renderMealsList()

  expect(await screen.findByText("Failed to fetch recommendations")).toBeOnTheScreen()
})

it("shows a loading indicator while the meals load", async () => {
  mockApi(() => new Promise(() => {}))

  await renderMealsList()

  expect(screen.getByLabelText("Loading")).toBeOnTheScreen()
})

it("shows a loader, not the previous search's empty result, while the next search loads", async () => {
  mockApi((request) => (request.params.mealName === "a" ? { data: { message: "", data: [] } } : new Promise(() => {})))
  const SearchAgain = () => {
    const [mealName, setMealName] = useState("a")
    return (
      <>
        <Pressable onPress={() => setMealName("b")}>
          <Text>Search b</Text>
        </Pressable>
        <MealsList filters={{ mealName }} />
      </>
    )
  }
  await renderRouter({ index: SearchAgain }, { wrapper: createQueryWrapper() })
  expect(await screen.findByText('No results for "a"')).toBeOnTheScreen()

  await act(() => fireEvent.press(screen.getByText("Search b")))

  expect(screen.getByLabelText("Loading")).toBeOnTheScreen()
  expect(screen.queryByText('No results for "b"')).not.toBeOnTheScreen()
})
