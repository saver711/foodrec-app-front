import { expect, it } from "@jest/globals"
import { getRegionAboveSheet, getSearchRegion } from "./map-region"
import { MapSearchType } from "./map-search-type"

const createLocation = (latitude: number, longitude: number, distance: number) => ({
  _id: `${latitude},${longitude}`,
  name: "Branch",
  address: "Street",
  coordinates: { coordinates: [longitude, latitude] as [number, number] },
  restaurant: { _id: "r1", name: "Zooba" },
  distance,
  recommendations: [],
})

const near = createLocation(30.05, 31.24, 700)
const far = createLocation(31.2, 29.88, 182_000)
const user = { latitude: 30.04, longitude: 31.23 }
const mealSearch = { type: MapSearchType.MEAL, label: "koshary" }

it("puts a single coordinate in the middle of the half the sheet leaves visible", () => {
  const { latitude, latitudeDelta } = getRegionAboveSheet([{ latitude: 30, longitude: 31 }])
  const top = latitude + latitudeDelta / 2

  expect(top - latitudeDelta / 4).toBeCloseTo(30)
})

it("leaves far places out of a meal search that has nearby ones", () => {
  expect(getSearchRegion(mealSearch, [near, far], user)).toEqual(getSearchRegion(mealSearch, [near], user))
})

it("zooms to the nearest place alone, not out to the user, when nothing is nearby", () => {
  expect(getSearchRegion(mealSearch, [far], user)).toEqual(getRegionAboveSheet([{ latitude: 31.2, longitude: 29.88 }]))
})

it("fits every branch of a restaurant, however far", () => {
  const search = { type: MapSearchType.RESTAURANT, label: "Zooba", restaurantId: "r1" }

  expect(getSearchRegion(search, [near, far], user).longitudeDelta).toBeGreaterThan(31.24 - 29.88)
})
