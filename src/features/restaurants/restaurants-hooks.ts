import { keepPreviousData, useQuery } from "@tanstack/react-query"
import type { Region } from "react-native-maps"
import { fetchMapLocations, fetchRestaurant, searchLocations } from "./restaurants-api"

export const useRestaurant = (restaurantId: string) =>
  useQuery({ queryKey: ["restaurants", restaurantId], queryFn: () => fetchRestaurant(restaurantId) })

export const useMapLocations = (region: Region) =>
  useQuery({
    queryKey: ["locations", "map", region],
    queryFn: () => fetchMapLocations(region),
    placeholderData: keepPreviousData,
  })

export const useLocationSearch = (searchTerm: string) =>
  useQuery({ queryKey: ["locations", "search", searchTerm], queryFn: () => searchLocations(searchTerm) })
