import { beforeEach, expect, it } from "@jest/globals"
import { useRecentLocationsStore } from "./recent-locations-store"

const downtown = {
  locationId: "65f1c0ffee0000000000abcd",
  name: "Downtown",
  address: "1 Main St",
  coordinate: { latitude: 30.04, longitude: 31.23 },
}

const zamalek = {
  locationId: "65f1c0ffee0000000000dcba",
  name: "Zamalek",
  address: "26 July St",
  coordinate: { latitude: 30.06, longitude: 31.22 },
}

beforeEach(() => {
  useRecentLocationsStore.setState({ recentLocations: [] })
})

it("puts the newest location first", () => {
  useRecentLocationsStore.getState().addRecentLocation(downtown)
  useRecentLocationsStore.getState().addRecentLocation(zamalek)

  expect(useRecentLocationsStore.getState().recentLocations).toEqual([zamalek, downtown])
})

it("moves a location that is already saved to the top instead of saving it twice", () => {
  useRecentLocationsStore.setState({ recentLocations: [zamalek, downtown] })

  useRecentLocationsStore.getState().addRecentLocation(downtown)

  expect(useRecentLocationsStore.getState().recentLocations).toEqual([downtown, zamalek])
})

it("removes a location by its id", () => {
  useRecentLocationsStore.setState({ recentLocations: [zamalek, downtown] })

  useRecentLocationsStore.getState().removeRecentLocation(zamalek.locationId)

  expect(useRecentLocationsStore.getState().recentLocations).toEqual([downtown])
})
