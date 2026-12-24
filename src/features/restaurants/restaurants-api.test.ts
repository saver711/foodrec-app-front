import { expect, it } from "@jest/globals"
import { mockApi } from "@/shared/testing/mock-api"
import { MapSearchType } from "./map-search-type"
import { fetchMapLocations, fetchNearestLocations } from "./restaurants-api"

it("asks for the locations inside the visible map region", async () => {
  const adapter = mockApi(() => ({ data: { message: "", data: [] } }))

  await fetchMapLocations({ latitude: 30, longitude: 31, latitudeDelta: 0.04, longitudeDelta: 0.06 })

  expect(adapter.mock.calls[0][0].params).toEqual({
    minLat: 29.98,
    maxLat: 30.02,
    minLng: 30.97,
    maxLng: 31.03,
    perPage: 25,
  })
})

it.each([
  [{ type: MapSearchType.DISH, label: "Taameya", dishId: "d1" }, { dishId: "d1" }],
  [{ type: MapSearchType.MEAL, label: "koshary" }, { meal: "koshary" }],
  [{ type: MapSearchType.RESTAURANT, label: "Zooba", restaurantId: "r1" }, { restaurantId: "r1" }],
])("asks for the locations nearest to the origin for %j", async (search, filter) => {
  const adapter = mockApi(() => ({ data: { message: "", data: [], pagination: { total: 0 } } }))

  await fetchNearestLocations(search, { latitude: 30, longitude: 31 })

  expect(adapter.mock.calls[0][0].params).toEqual({ lat: 30, long: 31, perPage: 25, ...filter })
})
