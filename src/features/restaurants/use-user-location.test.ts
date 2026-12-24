import { expect, it, jest } from "@jest/globals"
import { act, renderHook, waitFor } from "@testing-library/react-native"
import * as Location from "expo-location"
import { createQueryWrapper } from "@/shared/testing/create-query-wrapper"
import { useUserLocation } from "./use-user-location"

jest.mock("expo-location")

const allowLocation = (granted: boolean) =>
  jest.mocked(Location.requestForegroundPermissionsAsync).mockResolvedValue({ granted } as Location.LocationPermissionResponse)

it("returns the user's position", async () => {
  allowLocation(true)
  jest
    .mocked(Location.getCurrentPositionAsync)
    .mockResolvedValue({ coords: { latitude: 31.2, longitude: 29.9 } } as Location.LocationObject)

  const { result } = await renderHook(() => useUserLocation(), { wrapper: createQueryWrapper() })

  await waitFor(() => expect(result.current.data).toEqual({ latitude: 31.2, longitude: 29.9 }))
})

it("uses a recent known position without waiting for a new one", async () => {
  allowLocation(true)
  jest
    .mocked(Location.getLastKnownPositionAsync)
    .mockResolvedValueOnce({ coords: { latitude: 30.1, longitude: 31.3 } } as Location.LocationObject)

  const { result } = await renderHook(() => useUserLocation(), { wrapper: createQueryWrapper() })

  await waitFor(() => expect(result.current.data).toEqual({ latitude: 30.1, longitude: 31.3 }))
  expect(Location.getLastKnownPositionAsync).toHaveBeenCalledWith({ maxAge: 5 * 60 * 1000, requiredAccuracy: 100 })
  expect(Location.getCurrentPositionAsync).not.toHaveBeenCalled()
})

it("has no position when it can't be read", async () => {
  allowLocation(true)
  jest.mocked(Location.getCurrentPositionAsync).mockRejectedValue(new Error("Location is off"))

  const { result } = await renderHook(() => useUserLocation(), { wrapper: createQueryWrapper() })

  await waitFor(() => expect(result.current.isPending).toBe(false))
  expect(result.current.data).toBeUndefined()
})

it("keeps the known position when a refresh can't read a new one", async () => {
  allowLocation(true)
  jest
    .mocked(Location.getCurrentPositionAsync)
    .mockResolvedValueOnce({ coords: { latitude: 31.2, longitude: 29.9 } } as Location.LocationObject)
    .mockRejectedValueOnce(new Error("Location is off"))
  const { result } = await renderHook(() => useUserLocation(), { wrapper: createQueryWrapper() })
  await waitFor(() => expect(result.current.data).toBeDefined())

  await act(() => result.current.refetch())

  expect(result.current.data).toEqual({ latitude: 31.2, longitude: 29.9 })
})

it("returns null without asking for a position when permission is denied", async () => {
  allowLocation(false)

  const { result } = await renderHook(() => useUserLocation(), { wrapper: createQueryWrapper() })

  await waitFor(() => expect(result.current.data).toBeNull())
  expect(Location.getCurrentPositionAsync).not.toHaveBeenCalled()
})
