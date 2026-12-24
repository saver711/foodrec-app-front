import AsyncStorage from "@react-native-async-storage/async-storage"
import { create } from "zustand"
import { createJSONStorage, persist } from "zustand/middleware"
import { getMapSearchKey } from "./get-map-search-key"
import type { MapSearch } from "./restaurant-types"

type RecentSearchesStore = {
  recentSearches: MapSearch[]
  addRecentSearch: (search: MapSearch) => void
  removeRecentSearch: (search: MapSearch) => void
}

const MAX_RECENT_SEARCHES = 20

const withoutSearch = (searches: MapSearch[], removed: MapSearch) =>
  searches.filter((search) => getMapSearchKey(search) !== getMapSearchKey(removed))

export const useRecentSearchesStore = create<RecentSearchesStore>()(
  persist(
    (set) => ({
      recentSearches: [],
      addRecentSearch: (search) =>
        set(({ recentSearches }) => ({
          recentSearches: [search, ...withoutSearch(recentSearches, search)].slice(0, MAX_RECENT_SEARCHES),
        })),
      removeRecentSearch: (search) =>
        set(({ recentSearches }) => ({ recentSearches: withoutSearch(recentSearches, search) })),
    }),
    {
      name: "recent-searches",
      storage: createJSONStorage(() => AsyncStorage),
      partialize: ({ recentSearches }) => ({ recentSearches }),
    },
  ),
)
