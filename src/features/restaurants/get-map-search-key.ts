import { MapSearchType } from "./map-search-type"
import type { MapSearch } from "./restaurant-types"

export const getMapSearchKey = (search: MapSearch) => {
  switch (search.type) {
    case MapSearchType.DISH:
      return `${search.type}:${search.dishId}`
    case MapSearchType.MEAL:
      return `${search.type}:${search.label.toLowerCase()}`
    case MapSearchType.RESTAURANT:
      return `${search.type}:${search.restaurantId}`
  }
}
