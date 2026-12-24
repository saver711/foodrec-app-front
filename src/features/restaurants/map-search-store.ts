import { create } from "zustand"
import type { MapSearch } from "./restaurant-types"

type MapView = {
  search: MapSearch | null
  openedLocationId: string | null
  highlightedLocationId: string | null
}

type MapSearchStore = MapView & {
  startSearch: (search: MapSearch) => void
  highlightLocation: (locationId: string) => void
  openLocation: (locationId: string) => void
  goBack: () => void
  reset: () => void
}

const browsing: MapView = { search: null, openedLocationId: null, highlightedLocationId: null }

export const useMapSearchStore = create<MapSearchStore>()((set) => ({
  ...browsing,
  startSearch: (search) => set({ ...browsing, search: { ...search } }),
  highlightLocation: (locationId) => set({ highlightedLocationId: locationId }),
  openLocation: (locationId) => set({ openedLocationId: locationId, highlightedLocationId: locationId }),
  goBack: () => set(({ search, openedLocationId }) => (search && openedLocationId ? { openedLocationId: null } : browsing)),
  reset: () => set(browsing),
}))
