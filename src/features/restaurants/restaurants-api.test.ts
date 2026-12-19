import { expect, it } from "@jest/globals"
import { mockApi } from "@/shared/testing/mock-api"
import { fetchMapLocations } from "./restaurants-api"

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
