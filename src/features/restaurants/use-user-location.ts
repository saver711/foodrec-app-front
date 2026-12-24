import { useQuery } from "@tanstack/react-query"
import * as Location from "expo-location"
import type { LatLng } from "react-native-maps"

const FIVE_MINUTES = 5 * 60 * 1000

const getUserLocation = async (): Promise<LatLng | null> => {
  const { granted } = await Location.requestForegroundPermissionsAsync()
  if (!granted) return null
  const { coords } =
    (await Location.getLastKnownPositionAsync({ maxAge: FIVE_MINUTES, requiredAccuracy: 100 })) ??
    (await Location.getCurrentPositionAsync())
  return { latitude: coords.latitude, longitude: coords.longitude }
}

export const useUserLocation = () =>
  useQuery({ queryKey: ["user-location"], queryFn: getUserLocation, staleTime: FIVE_MINUTES })
