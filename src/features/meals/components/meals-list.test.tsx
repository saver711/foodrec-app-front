import { expect, it } from "@jest/globals"
import { renderRouter, screen } from "expo-router/testing-library"
import { createQueryWrapper } from "@/shared/testing/create-query-wrapper"
import { mockApi } from "@/shared/testing/mock-api"
import { MealsList } from "./meals-list"

const renderMealsList = () =>
  renderRouter({ index: () => <MealsList filters={{ bloggerId: "b1" }} /> }, { wrapper: createQueryWrapper() })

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

  expect(await screen.findByText("No meals yet.")).toBeOnTheScreen()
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
