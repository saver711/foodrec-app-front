import type { MapSearchType } from "./map-search-type"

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

export type MatchingMeal = {
  _id: string
  mealName: string
  mealImages: string[]
  rating: number | null
}

export type LocationMeal = MatchingMeal & {
  blogger: { name: string }
  restaurant: { name: string }
}

export type NearestLocation = RestaurantLocation & {
  distance: number
  recommendations: MatchingMeal[]
}

export type LocationWithMeals = RestaurantLocation & {
  recommendations: LocationMeal[]
}

export type MapSearch =
  | { type: typeof MapSearchType.DISH; label: string; dishId: string }
  | { type: typeof MapSearchType.MEAL; label: string }
  | { type: typeof MapSearchType.RESTAURANT; label: string; restaurantId: string }

type SuggestionReach = {
  locationsCount: number
  nearestDistance: number
}

export type SearchSuggestions = {
  dishes: ({ _id: string; name: string } & SuggestionReach)[]
  meals: SuggestionReach | null
  restaurants: (Restaurant & SuggestionReach)[]
}

export type Category = {
  _id: string
  name: string
  recommendationsCount: number
}
