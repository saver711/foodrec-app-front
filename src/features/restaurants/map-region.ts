import type { LatLng, Region } from "react-native-maps"
import { NEARBY_METERS, NEIGHBORHOOD_ZOOM } from "./map-constants"
import { MapSearchType } from "./map-search-type"
import type { MapSearch, NearestLocation, RestaurantLocation } from "./restaurant-types"

const PADDING_FACTOR = 1.5

export const getCoordinate = ({ coordinates }: Pick<RestaurantLocation, "coordinates">): LatLng => {
  const [longitude, latitude] = coordinates.coordinates
  return { latitude, longitude }
}

// The bottom sheet covers the lower half of the map, so the region is twice as tall as the coordinates need and they sit in its upper half.
export const getRegionAboveSheet = (coordinates: LatLng[]): Region => {
  const latitudes = coordinates.map(({ latitude }) => latitude)
  const longitudes = coordinates.map(({ longitude }) => longitude)
  const [south, north] = [Math.min(...latitudes), Math.max(...latitudes)]
  const [west, east] = [Math.min(...longitudes), Math.max(...longitudes)]
  const visibleLatitudeDelta = Math.max((north - south) * PADDING_FACTOR, NEIGHBORHOOD_ZOOM.latitudeDelta)
  return {
    latitude: (south + north) / 2 - visibleLatitudeDelta / 2,
    longitude: (west + east) / 2,
    latitudeDelta: visibleLatitudeDelta * 2,
    longitudeDelta: Math.max((east - west) * PADDING_FACTOR, NEIGHBORHOOD_ZOOM.longitudeDelta),
  }
}

export const getSearchRegion = (
  search: MapSearch,
  nearestLocations: NearestLocation[],
  userLocation: LatLng | null | undefined,
) => {
  if (search.type === MapSearchType.RESTAURANT) return getRegionAboveSheet(nearestLocations.map(getCoordinate))
  const nearbyLocations = nearestLocations.filter(({ distance }) => distance <= NEARBY_METERS)
  if (nearbyLocations.length === 0) return getRegionAboveSheet([getCoordinate(nearestLocations[0])])
  return getRegionAboveSheet([...nearbyLocations.map(getCoordinate), ...(userLocation ? [userLocation] : [])])
}
