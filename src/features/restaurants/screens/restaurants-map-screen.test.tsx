import { beforeEach, expect, it, jest } from "@jest/globals"
import { useQueryClient } from "@tanstack/react-query"
import { act, fireEvent, userEvent, waitFor } from "@testing-library/react-native"
import * as Location from "expo-location"
import { renderRouter, screen } from "expo-router/testing-library"
import { useState } from "react"
import { BackHandler, Pressable, Text } from "react-native"
import { createQueryWrapper } from "@/shared/testing/create-query-wrapper"
import { mockApi } from "@/shared/testing/mock-api"
import { useMapSearchStore } from "../map-search-store"
import { MapSearchType } from "../map-search-type"
import type { MapSearch } from "../restaurant-types"
import { RestaurantsMapScreen } from "./restaurants-map-screen"

jest.mock("expo-location")
const mockAnimateToRegion = jest.fn()
jest.mock("react-native-maps", () => {
  const { Component } = require("react")
  const { Pressable, Text, View } = require("react-native")
  class MapView extends Component<{ children: unknown; onRegionChangeComplete: (region: object) => void }> {
    animateToRegion = mockAnimateToRegion
    render() {
      return (
        <View testID="map" onRegionChangeComplete={this.props.onRegionChangeComplete}>
          {this.props.children}
        </View>
      )
    }
  }
  const Marker = ({ description, opacity, onPress }: { description: string; opacity: number; onPress: () => void }) => (
    <Pressable onPress={onPress} style={{ opacity }} testID="pin">
      <Text>{`Pin ${description}`}</Text>
    </Pressable>
  )
  return { __esModule: true, default: MapView, Marker }
})

const createLocation = (id: string, name: string, distance: number) => ({
  _id: id,
  name,
  address: `${name} St`,
  coordinates: { coordinates: [31.2, 30] },
  restaurant: { _id: "r1", name: "Zooba" },
  distance,
  recommendations: [{ _id: "m1", mealName: "Hawawshi", mealImages: [], rating: 8 }],
})
const zamalek = createLocation("l1", "Zamalek", 2544)
const dokki = createLocation("l2", "Dokki", 3000)

const renderMap = async (nearestLocations: ReturnType<typeof createLocation>[], total = nearestLocations.length) => {
  mockApi(({ url }) => {
    if (url === "locations/nearest") return { data: { data: nearestLocations, pagination: { total } } }
    if (url === "locations/map") return { data: { data: [zamalek, dokki] } }
    if (url === "categories") {
      return {
        data: {
          data: [
            { _id: "c1", name: "Grills", recommendationsCount: 2 },
            { _id: "c2", name: "Sushi", recommendationsCount: 0 },
          ],
        },
      }
    }
    return { data: { data: url === "locations/l1" ? zamalek : dokki } }
  })
  await renderRouter(
    { index: () => <RestaurantsMapScreen renderMeal={({ mealName }) => <Text>{`Meal ${mealName}`}</Text>} /> },
    { wrapper: createQueryWrapper() },
  )
  return userEvent.setup()
}

const mealSearch = { type: MapSearchType.MEAL, label: "hawawshi" }
const restaurantSearch = { type: MapSearchType.RESTAURANT, label: "Zooba", restaurantId: "r1" }
const startSearch = (search: MapSearch) =>
  act(() => useMapSearchStore.getState().startSearch(search))

const MapWithRefresh = () => {
  const queryClient = useQueryClient()
  return (
    <>
      <Pressable onPress={() => queryClient.invalidateQueries({ queryKey: ["user-location"] })}>
        <Text>Refresh position</Text>
      </Pressable>
      <RestaurantsMapScreen renderMeal={() => <Text>Meal</Text>} />
    </>
  )
}

beforeEach(() => {
  useMapSearchStore.getState().reset()
  jest
    .mocked(Location.requestForegroundPermissionsAsync)
    .mockResolvedValue({ granted: true } as Location.LocationPermissionResponse)
  jest
    .mocked(Location.getCurrentPositionAsync)
    .mockResolvedValue({ coords: { latitude: 30.04, longitude: 31.23 } } as Location.LocationObject)
})

it("opens the tapped branch's meals while browsing, with nothing to go back to", async () => {
  const user = await renderMap([])

  await user.press(await screen.findByText("Pin Zamalek St"))

  expect(await screen.findByText("Meal Hawawshi")).toBeOnTheScreen()
  expect(screen.queryByLabelText("Back to results")).not.toBeOnTheScreen()
})

it("lists the places of a meal search with only their pins, opens one and returns to the list", async () => {
  const user = await renderMap([zamalek])
  await startSearch(mealSearch)

  await user.press(await screen.findByText("Zamalek · 2.5 km\nHawawshi · ★ 8"))
  expect(screen.getAllByTestId("pin")).toHaveLength(1)
  expect(await screen.findByText("Meal Hawawshi")).toBeOnTheScreen()

  await user.press(screen.getByLabelText("Back to results"))
  expect(await screen.findByText("Zamalek · 2.5 km\nHawawshi · ★ 8")).toBeOnTheScreen()
})

it("shows the matching meals of a dish search, like a meal search", async () => {
  await renderMap([zamalek])
  await startSearch({ type: MapSearchType.DISH, label: "Hawawshi", dishId: "d1" })

  expect(await screen.findByText("Zamalek · 2.5 km\nHawawshi · ★ 8")).toBeOnTheScreen()
})

it("highlights a pin tapped during a search and moves its row to the top", async () => {
  const user = await renderMap([zamalek, dokki])
  await startSearch(mealSearch)

  await user.press(await screen.findByText("Pin Dokki St"))

  const [zamalekPin, dokkiPin] = screen.getAllByTestId("pin")
  expect(zamalekPin).toHaveStyle({ opacity: 0.5 })
  expect(dokkiPin).toHaveStyle({ opacity: 1 })
  expect(screen.getAllByText(/★ 8/).map((row) => row.props.children)).toEqual([
    "Dokki · 3.0 km\nHawawshi · ★ 8",
    "Zamalek · 2.5 km\nHawawshi · ★ 8",
  ])
})

it("says when there are more places than it lists", async () => {
  await renderMap([zamalek, dokki], 40)
  await startSearch(mealSearch)

  expect(await screen.findByText("Showing the nearest 2 of 40.")).toBeOnTheScreen()
})

it("steps back from a branch to the results, then to browsing, with the hardware back button", async () => {
  const addEventListener = jest.spyOn(BackHandler, "addEventListener")
  const pressBack = () => act(() => addEventListener.mock.lastCall![1]({} as never))
  const user = await renderMap([zamalek, dokki])
  await startSearch(mealSearch)
  await user.press(await screen.findByText("Zamalek · 2.5 km\nHawawshi · ★ 8"))

  expect(await pressBack()).toBe(true)
  expect(useMapSearchStore.getState()).toMatchObject({ search: mealSearch, openedLocationId: null })
  expect(await pressBack()).toBe(true)
  expect(useMapSearchStore.getState().search).toBeNull()
  expect(await pressBack()).toBe(false)
})

it("moves the map once per chosen search, not again when the user's position refreshes", async () => {
  const adapter = mockApi(({ url }) => ({
    data: { data: url === "locations/nearest" ? [zamalek] : [], pagination: { total: 1 } },
  }))
  await renderRouter({ index: MapWithRefresh }, { wrapper: createQueryWrapper() })
  await startSearch(mealSearch)
  await screen.findByText("Zamalek · 2.5 km\nHawawshi · ★ 8")
  expect(mockAnimateToRegion).toHaveBeenCalledTimes(1)

  jest
    .mocked(Location.getCurrentPositionAsync)
    .mockResolvedValue({ coords: { latitude: 30.05, longitude: 31.24 } } as Location.LocationObject)
  await userEvent.setup().press(screen.getByText("Refresh position"))
  await waitFor(() =>
    expect(adapter.mock.calls.filter(([{ url, params }]) => url === "locations/nearest" && params.lat === 30.05)).toHaveLength(1),
  )
  await screen.findByText("Zamalek · 2.5 km\nHawawshi · ★ 8")

  expect(mockAnimateToRegion).toHaveBeenCalledTimes(1)
})

it("loads the pins of the visible area only while browsing, not during a search", async () => {
  const adapter = mockApi(({ url }) => ({
    data: { data: url === "locations/nearest" ? [zamalek] : [dokki], pagination: { total: 1 } },
  }))
  const countAreaRequests = () => adapter.mock.calls.filter(([{ url }]) => url === "locations/map").length
  await renderRouter({ index: () => <RestaurantsMapScreen renderMeal={() => <Text>Meal</Text>} /> }, { wrapper: createQueryWrapper() })
  await screen.findByText("Pin Dokki St")
  await startSearch(mealSearch)
  await screen.findByText("Pin Zamalek St")

  await fireEvent(screen.getByTestId("map"), "regionChangeComplete", {
    latitude: 29.9,
    longitude: 31.1,
    latitudeDelta: 0.1,
    longitudeDelta: 0.1,
  })
  expect(countAreaRequests()).toBe(1)

  await act(() => useMapSearchStore.getState().reset())
  expect(await screen.findByText("Pin Dokki St")).toBeOnTheScreen()
  await waitFor(() => expect(countAreaRequests()).toBe(2))
})

it("keeps the results of a repeated search on screen while the user's position refreshes", async () => {
  mockApi(({ url, params }) => {
    if (url === "locations/nearest" && params.lat === 30.05) return new Promise(() => {})
    return { data: { data: url === "locations/nearest" ? [zamalek] : [], pagination: { total: 1 } } }
  })
  await renderRouter({ index: MapWithRefresh }, { wrapper: createQueryWrapper() })
  await startSearch(mealSearch)
  await screen.findByText("Zamalek · 2.5 km\nHawawshi · ★ 8")
  await act(() => useMapSearchStore.getState().reset())
  await startSearch(mealSearch)
  jest
    .mocked(Location.getCurrentPositionAsync)
    .mockResolvedValue({ coords: { latitude: 30.05, longitude: 31.24 } } as Location.LocationObject)

  await userEvent.setup().press(screen.getByText("Refresh position"))
  await waitFor(() => expect(Location.getCurrentPositionAsync).toHaveBeenCalledTimes(2))
  await act(async () => {})

  expect(screen.getByText("Zamalek · 2.5 km\nHawawshi · ★ 8")).toBeOnTheScreen()
})

it("forgets the search when the map unmounts, as it does on sign-out", async () => {
  mockApi(() => ({ data: { data: [], pagination: { total: 0 } } }))
  const SignedInMap = () => {
    const [isSignedIn, setIsSignedIn] = useState(true)
    return (
      <>
        <Pressable onPress={() => setIsSignedIn(false)}>
          <Text>Sign out</Text>
        </Pressable>
        {isSignedIn && <RestaurantsMapScreen renderMeal={() => <Text>Meal</Text>} />}
      </>
    )
  }
  await renderRouter({ index: SignedInMap }, { wrapper: createQueryWrapper() })
  await startSearch(mealSearch)
  expect(await screen.findByText('No results for "hawawshi"')).toBeOnTheScreen()

  await userEvent.setup().press(screen.getByText("Sign out"))

  expect(useMapSearchStore.getState().search).toBeNull()
})

it("opens a restaurant's only branch straight away", async () => {
  await renderMap([zamalek])
  await startSearch(restaurantSearch)

  expect(await screen.findByText("Meal Hawawshi")).toBeOnTheScreen()
  expect(screen.queryByLabelText("Back to results")).not.toBeOnTheScreen()
})

it("lists the branches of a restaurant that has several", async () => {
  await renderMap([zamalek, dokki])
  await startSearch(restaurantSearch)

  expect(await screen.findByText("Zamalek St · 2.5 km")).toBeOnTheScreen()
  expect(screen.getByText("Dokki St · 3.0 km")).toBeOnTheScreen()
})

it("says how far the nearest place is when none is nearby", async () => {
  await renderMap([createLocation("l3", "Bahary", 182_557)])
  await startSearch(mealSearch)

  expect(await screen.findByText("Nothing within 10 km. The nearest is 183 km away.")).toBeOnTheScreen()
})

it("searches a category from its chip, hiding categories without meals, and clears it", async () => {
  const user = await renderMap([zamalek])

  const grillsChip = await screen.findByText("Grills")
  expect(screen.queryByText("Sushi")).not.toBeOnTheScreen()
  await user.press(grillsChip)
  expect(useMapSearchStore.getState().search).toEqual({ type: MapSearchType.MEAL, label: "Grills" })

  await user.press(screen.getByLabelText("Clear search"))
  expect(useMapSearchStore.getState().search).toBeNull()
})
