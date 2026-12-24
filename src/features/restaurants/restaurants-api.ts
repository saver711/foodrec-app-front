import type { LatLng, Region } from "react-native-maps"
import type { ApiResponse } from "@/shared/api/api-types"
import { httpClient } from "@/shared/api/http-client"
import { MapSearchType } from "./map-search-type"
import type {
  Category,
  LocationWithMeals,
  MapSearch,
  NearestLocation,
  Restaurant,
  RestaurantLocation,
  SearchSuggestions,
} from "./restaurant-types"

export const fetchRestaurant = async (restaurantId: string) => {
  const response = await httpClient.get<ApiResponse<Restaurant>>(`restaurants/${restaurantId}`)
  return response.data.data
}

export const fetchMapLocations = async ({ latitude, longitude, latitudeDelta, longitudeDelta }: Region) => {
  const response = await httpClient.get<ApiResponse<RestaurantLocation[]>>("locations/map", {
    params: {
      minLat: latitude - latitudeDelta / 2,
      maxLat: latitude + latitudeDelta / 2,
      minLng: longitude - longitudeDelta / 2,
      maxLng: longitude + longitudeDelta / 2,
      perPage: 25,
    },
  })
  return response.data.data
}

export const fetchLocation = async (locationId: string) => {
  const response = await httpClient.get<ApiResponse<LocationWithMeals>>(`locations/${locationId}`)
  return response.data.data
}

const getSearchFilter = (search: MapSearch) => {
  switch (search.type) {
    case MapSearchType.DISH:
      return { dishId: search.dishId }
    case MapSearchType.MEAL:
      return { meal: search.label }
    case MapSearchType.RESTAURANT:
      return { restaurantId: search.restaurantId }
  }
}

export const fetchNearestLocations = async (search: MapSearch, { latitude, longitude }: LatLng) => {
  const response = await httpClient.get<ApiResponse<NearestLocation[]> & { pagination: { total: number } }>("locations/nearest", {
    params: {
      lat: latitude,
      long: longitude,
      perPage: 25,
      ...getSearchFilter(search),
    },
  })
  return { locations: response.data.data, total: response.data.pagination.total }
}

export const fetchSearchSuggestions = async (text: string, { latitude, longitude }: LatLng) => {
  const response = await httpClient.get<ApiResponse<SearchSuggestions>>("search/suggestions", {
    params: { text, lat: latitude, long: longitude },
  })
  return response.data.data
}

export const fetchPopularCategories = async () => {
  const response = await httpClient.get<ApiResponse<Category[]>>("categories", {
    params: { sortBy: "recommendations", sortOrder: "desc", perPage: 10 },
  })
  return response.data.data.filter(({ recommendationsCount }) => recommendationsCount > 0)
}
