import { beforeEach, expect, it } from "@jest/globals"
import { userEvent } from "@testing-library/react-native"
import { Stack } from "expo-router"
import { renderRouter, screen, testRouter } from "expo-router/testing-library"
import { Text } from "react-native"
import { createQueryWrapper } from "@/shared/testing/create-query-wrapper"
import { mockApi } from "@/shared/testing/mock-api"
import { useMapFocusStore } from "../map-focus-store"
import { useRecentLocationsStore } from "../recent-locations-store"
import LocationSearchScreen from "./location-search-screen"

beforeEach(() => {
  useRecentLocationsStore.setState({ recentLocations: [] })
  useMapFocusStore.setState({ focusedRegion: null })
})

it("saves the chosen result, moves the map to it and closes the search", async () => {
  const adapter = mockApi(() => ({
    data: {
      message: "",
      data: [
        {
          _id: "l1",
          name: "Zamalek branch",
          address: "26 July St",
          coordinates: { coordinates: [31.22, 30.06] },
          restaurant: { _id: "r1", name: "Abou Tarek" },
        },
      ],
    },
  }))
  const user = userEvent.setup()
  await renderRouter(
    { _layout: () => <Stack />, index: () => <Text>Map</Text>, search: LocationSearchScreen },
    { wrapper: createQueryWrapper() },
  )
  await testRouter.push("/search")

  await user.type(screen.getByLabelText("Search locations"), "Zamalek", { submitEditing: true })
  await user.press(await screen.findByText("Zamalek branch"))

  expect(adapter.mock.calls[0][0].params).toMatchObject({ name: "Zamalek" })
  expect(useRecentLocationsStore.getState().recentLocations).toEqual([
    {
      locationId: "l1",
      name: "Zamalek branch",
      address: "26 July St",
      coordinate: { latitude: 30.06, longitude: 31.22 },
    },
  ])
  expect(useMapFocusStore.getState().focusedRegion).toMatchObject({ latitude: 30.06, longitude: 31.22 })
  expect(screen).toHavePathname("/")
})
