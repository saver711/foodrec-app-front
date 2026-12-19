import type { Region } from "react-native-maps"
import type { ApiResponse } from "@/shared/api/api-types"
import { httpClient } from "@/shared/api/http-client"
import type { Restaurant, RestaurantLocation } from "./restaurant-types"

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

export const searchLocations = async (name: string) => {
  const response = await httpClient.get<ApiResponse<RestaurantLocation[]>>("locations", {
    params: { name, populate: "restaurant", perPage: 25 },
  })
  return response.data.data
}
