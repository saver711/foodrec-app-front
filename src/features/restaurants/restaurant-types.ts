import type { LatLng } from "react-native-maps"

export type Restaurant = {
  _id: string
  name: string
  logo?: string
}

export type RestaurantLocation = {
  _id: string
  name: string
  address: string
  coordinates: { coordinates: [longitude: number, latitude: number] }
  restaurant: Restaurant
}

export type RecentLocation = {
  locationId: string
  name: string
  address: string
  coordinate: LatLng
}
