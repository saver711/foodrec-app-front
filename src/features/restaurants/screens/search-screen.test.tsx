import { beforeEach, expect, it, jest } from "@jest/globals"
import { userEvent } from "@testing-library/react-native"
import * as Location from "expo-location"
import { Stack } from "expo-router"
import { renderRouter, screen, testRouter } from "expo-router/testing-library"
import { Text } from "react-native"
import { createQueryWrapper } from "@/shared/testing/create-query-wrapper"
import { mockApi } from "@/shared/testing/mock-api"
import { useMapSearchStore } from "../map-search-store"
import { MapSearchType } from "../map-search-type"
import { useRecentSearchesStore } from "../recent-searches-store"
import SearchScreen from "./search-screen"

jest.mock("expo-location")

beforeEach(() => {
  useRecentSearchesStore.setState({ recentSearches: [] })
  useMapSearchStore.getState().reset()
  jest
    .mocked(Location.requestForegroundPermissionsAsync)
    .mockResolvedValue({ granted: false } as Location.LocationPermissionResponse)
})

const openSearch = async () => {
  await renderRouter(
    { _layout: () => <Stack />, index: () => <Text>Map</Text>, search: SearchScreen },
    { wrapper: createQueryWrapper() },
  )
  await testRouter.push("/search")
  return userEvent.setup()
}

const suggestions = {
  dishes: [],
  meals: { locationsCount: 4, nearestDistance: 290 },
  restaurants: [{ _id: "r1", name: "Koshary El Tahrir", locationsCount: 1, nearestDistance: 290 }],
}

it("starts a meal search from the meals suggestion, saves it and returns to the map", async () => {
  const adapter = mockApi(() => ({ data: { message: "", data: suggestions } }))
  const user = await openSearch()

  await user.type(screen.getByLabelText("Search restaurants or meals"), "koshary")
  await user.press(await screen.findByText("“koshary”"))

  const search = { type: MapSearchType.MEAL, label: "koshary" }
  expect(adapter.mock.lastCall![0].params).toMatchObject({ text: "koshary" })
  expect(useMapSearchStore.getState().search).toEqual(search)
  expect(useRecentSearchesStore.getState().recentSearches).toEqual([search])
  expect(screen).toHavePathname("/")
})

it("completes a half-typed dish and starts a search for that dish", async () => {
  const taameya = { _id: "d1", name: "Taameya", locationsCount: 3, nearestDistance: 290 }
  mockApi(() => ({ data: { message: "", data: { dishes: [taameya], meals: null, restaurants: [] } } }))
  const user = await openSearch()

  await user.type(screen.getByLabelText("Search restaurants or meals"), "ta")
  await user.press(await screen.findByText("Taameya"))

  expect(useMapSearchStore.getState().search).toEqual({ type: MapSearchType.DISH, label: "Taameya", dishId: "d1" })
})

it("starts a restaurant search from a restaurant suggestion", async () => {
  mockApi(() => ({ data: { message: "", data: suggestions } }))
  const user = await openSearch()

  await user.type(screen.getByLabelText("Search restaurants or meals"), "koshary")
  await user.press(await screen.findByText("Koshary El Tahrir"))

  expect(useMapSearchStore.getState().search).toEqual({
    type: MapSearchType.RESTAURANT,
    label: "Koshary El Tahrir",
    restaurantId: "r1",
  })
})

it("shows no distances when the user's position is unknown", async () => {
  mockApi(() => ({ data: { message: "", data: suggestions } }))
  const user = await openSearch()

  await user.type(screen.getByLabelText("Search restaurants or meals"), "koshary")

  expect(await screen.findByText("4 places")).toBeOnTheScreen()
  expect(screen.getByText("1 branch")).toBeOnTheScreen()
})

it("repeats a recent search and removes one", async () => {
  const grills = { type: MapSearchType.MEAL, label: "Grills" }
  const zooba = { type: MapSearchType.RESTAURANT, label: "Zooba", restaurantId: "r1" }
  useRecentSearchesStore.setState({ recentSearches: [grills, zooba] })
  const user = await openSearch()

  await user.press(screen.getByLabelText("Remove Grills"))
  expect(useRecentSearchesStore.getState().recentSearches).toEqual([zooba])

  await user.press(screen.getByText("Zooba"))
  expect(useMapSearchStore.getState().search).toEqual(zooba)
  expect(screen).toHavePathname("/")
})

it("says so when nothing matches", async () => {
  mockApi(() => ({ data: { message: "", data: { dishes: [], meals: null, restaurants: [] } } }))
  const user = await openSearch()

  await user.type(screen.getByLabelText("Search restaurants or meals"), "zzz")

  expect(await screen.findByText('No results for "zzz"')).toBeOnTheScreen()
})
