import { beforeEach, expect, it } from "@jest/globals"
import { MapSearchType } from "./map-search-type"
import { useRecentSearchesStore } from "./recent-searches-store"

const koshary = { type: MapSearchType.MEAL, label: "koshary" }
const zooba = { type: MapSearchType.RESTAURANT, label: "Zooba", restaurantId: "r1" }

beforeEach(() => {
  useRecentSearchesStore.setState({ recentSearches: [] })
})

it("puts the newest search first", () => {
  useRecentSearchesStore.getState().addRecentSearch(koshary)
  useRecentSearchesStore.getState().addRecentSearch(zooba)

  expect(useRecentSearchesStore.getState().recentSearches).toEqual([zooba, koshary])
})

it("moves a repeated search to the top, whatever its letter case", () => {
  useRecentSearchesStore.setState({ recentSearches: [zooba, koshary] })

  useRecentSearchesStore.getState().addRecentSearch({ ...koshary, label: "Koshary" })

  expect(useRecentSearchesStore.getState().recentSearches).toEqual([{ ...koshary, label: "Koshary" }, zooba])
})

it("keeps a dish and a meal search with the same name apart", () => {
  const kosharyDish = { type: MapSearchType.DISH, label: "Koshary", dishId: "d1" }
  useRecentSearchesStore.setState({ recentSearches: [koshary] })

  useRecentSearchesStore.getState().addRecentSearch(kosharyDish)

  expect(useRecentSearchesStore.getState().recentSearches).toEqual([kosharyDish, koshary])
})

it("keeps only the 20 newest searches", () => {
  const searches = Array.from({ length: 20 }, (_, index) => ({ type: MapSearchType.MEAL, label: `meal ${index}` }))
  useRecentSearchesStore.setState({ recentSearches: searches })

  useRecentSearchesStore.getState().addRecentSearch(zooba)

  expect(useRecentSearchesStore.getState().recentSearches).toEqual([zooba, ...searches.slice(0, 19)])
})

it("removes only the given search when a meal and a restaurant share a name", () => {
  const zoobaMeal = { type: MapSearchType.MEAL, label: "Zooba" }
  useRecentSearchesStore.setState({ recentSearches: [zooba, zoobaMeal] })

  useRecentSearchesStore.getState().removeRecentSearch(zoobaMeal)

  expect(useRecentSearchesStore.getState().recentSearches).toEqual([zooba])
})
