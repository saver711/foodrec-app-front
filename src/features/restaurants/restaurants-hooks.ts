import { keepPreviousData, skipToken, useQuery } from "@tanstack/react-query"
import type { LatLng, Region } from "react-native-maps"
import { getMapSearchKey } from "./get-map-search-key"
import {
  fetchLocation,
  fetchMapLocations,
  fetchNearestLocations,
  fetchPopularCategories,
  fetchRestaurant,
  fetchSearchSuggestions,
} from "./restaurants-api"
import type { MapSearch } from "./restaurant-types"

export const useRestaurant = (restaurantId: string) =>
  useQuery({ queryKey: ["restaurants", restaurantId], queryFn: () => fetchRestaurant(restaurantId) })

export const useMapLocations = (region: Region | null) =>
  useQuery({
    queryKey: ["locations", "map", region],
    queryFn: region ? () => fetchMapLocations(region) : skipToken,
    placeholderData: keepPreviousData,
  })

export const useLocation = (locationId: string) =>
  useQuery({ queryKey: ["locations", "detail", locationId], queryFn: () => fetchLocation(locationId) })

export const useNearestLocations = (search: MapSearch | null, origin: LatLng) =>
  useQuery({
    queryKey: ["locations", "nearest", search, origin],
    queryFn: search ? () => fetchNearestLocations(search, origin) : skipToken,
    placeholderData: (previousData, previousQuery) => {
      const previousSearch = previousQuery?.queryKey[2] as MapSearch | null | undefined
      return search && previousSearch && getMapSearchKey(previousSearch) === getMapSearchKey(search)
        ? previousData
        : undefined
    },
  })

export const useSearchSuggestions = (text: string, origin: LatLng) =>
  useQuery({
    queryKey: ["search-suggestions", text, origin],
    queryFn: () => fetchSearchSuggestions(text, origin),
    placeholderData: (previousData, previousQuery) => (previousQuery?.queryKey[1] === text ? previousData : undefined),
  })

export const usePopularCategories = () =>
  useQuery({ queryKey: ["categories", "popular"], queryFn: fetchPopularCategories })
