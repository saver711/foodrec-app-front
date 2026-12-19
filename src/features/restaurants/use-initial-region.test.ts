import { beforeEach, expect, it, jest } from "@jest/globals"
import { renderHook, waitFor } from "@testing-library/react-native"
import * as Location from "expo-location"
import { CAIRO_REGION } from "./map-constants"
import { useInitialRegion } from "./use-initial-region"

jest.mock("expo-location", () => ({
  Accuracy: { Balanced: 3 },
  requestForegroundPermissionsAsync: jest.fn(),
  getCurrentPositionAsync: jest.fn(),
}))

const permission = (granted: boolean) => ({ granted }) as Awaited<ReturnType<typeof Location.requestForegroundPermissionsAsync>>

beforeEach(() => {
  jest.mocked(Location.getCurrentPositionAsync).mockResolvedValue({
    coords: { latitude: 31.2, longitude: 29.9 },
  } as Awaited<ReturnType<typeof Location.getCurrentPositionAsync>>)
})

it("starts at the user's position when location is allowed", async () => {
  jest.mocked(Location.requestForegroundPermissionsAsync).mockResolvedValue(permission(true))

  const { result } = await renderHook(() => useInitialRegion())

  await waitFor(() =>
    expect(result.current).toEqual({ latitude: 31.2, longitude: 29.9, latitudeDelta: 0.04, longitudeDelta: 0.05 }),
  )
})

it("starts at Cairo when location permission is denied", async () => {
  jest.mocked(Location.requestForegroundPermissionsAsync).mockResolvedValue(permission(false))

  const { result } = await renderHook(() => useInitialRegion())

  await waitFor(() => expect(result.current).toEqual(CAIRO_REGION))
  expect(Location.getCurrentPositionAsync).not.toHaveBeenCalled()
})

it("starts at Cairo when the position can't be read", async () => {
  jest.mocked(Location.requestForegroundPermissionsAsync).mockResolvedValue(permission(true))
  jest.mocked(Location.getCurrentPositionAsync).mockRejectedValue(new Error("Location services are off"))

  const { result } = await renderHook(() => useInitialRegion())

  await waitFor(() => expect(result.current).toEqual(CAIRO_REGION))
})
