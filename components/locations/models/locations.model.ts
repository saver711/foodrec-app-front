import { Restaurant } from "../../restaurants/models/restaurants.model"

export type Location = {
  _id: string
  name: string
  address: string
  googleMapsUrl: string
  // GeoJSON orders a point as [longitude, latitude], not [latitude, longitude].
  coordinates: { type: "Point"; coordinates: [number, number] }
  restaurant: string
  recommendations: string[]
}

export type LocationWithRestaurant = Omit<Location, "restaurant"> & {
  restaurant: Restaurant | null
}

export type SavedLocation = {
  id: number
  locationId: string
  name: string
  lat: number
  long: number
  address: string
}
