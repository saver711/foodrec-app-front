import { useSavedLocationsStore } from "../../app/store/recent-locations.store"
import { insertLocation } from "../locations/locations-database"

jest.mock("../locations/locations-database", () => ({
  insertLocation: jest.fn(),
  fetchLocations: jest.fn(),
  removeLocation: jest.fn(),
}))

const location = {
  locationId: "65f1c0ffee0000000000abcd",
  name: "Downtown",
  address: "1 Main St",
  lat: 30.04,
  long: 31.23,
}

beforeEach(() => {
  jest.mocked(insertLocation).mockReset()
  useSavedLocationsStore.setState({ locations: [] })
})

it("adds the location with the row id the database assigned", async () => {
  jest.mocked(insertLocation).mockResolvedValue({ insertId: 7, rowsAffected: 1, rows: { length: 0, item: jest.fn(), _array: [] } })

  await useSavedLocationsStore.getState().addLocation(location)

  expect(insertLocation).toHaveBeenCalledWith(location)
  expect(useSavedLocationsStore.getState().locations).toEqual([{ ...location, id: 7 }])
})

it("skips a location that is already saved", async () => {
  useSavedLocationsStore.setState({ locations: [{ ...location, id: 7 }] })

  await useSavedLocationsStore.getState().addLocation(location)

  expect(insertLocation).not.toHaveBeenCalled()
  expect(useSavedLocationsStore.getState().locations).toEqual([{ ...location, id: 7 }])
})
