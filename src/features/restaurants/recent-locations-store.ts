import AsyncStorage from "@react-native-async-storage/async-storage"
import { create } from "zustand"
import { createJSONStorage, persist } from "zustand/middleware"
import type { RecentLocation } from "./restaurant-types"

type RecentLocationsStore = {
  recentLocations: RecentLocation[]
  addRecentLocation: (location: RecentLocation) => void
  removeRecentLocation: (locationId: string) => void
}

export const useRecentLocationsStore = create<RecentLocationsStore>()(
  persist(
    (set) => ({
      recentLocations: [],
      addRecentLocation: (location) =>
        set(({ recentLocations }) => ({
          recentLocations: [location, ...recentLocations.filter(({ locationId }) => locationId !== location.locationId)],
        })),
      removeRecentLocation: (locationId) =>
        set(({ recentLocations }) => ({
          recentLocations: recentLocations.filter((location) => location.locationId !== locationId),
        })),
    }),
    {
      name: "recent-locations",
      storage: createJSONStorage(() => AsyncStorage),
      partialize: ({ recentLocations }) => ({ recentLocations }),
    },
  ),
)
