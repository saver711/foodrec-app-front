import type { LatLng, Region } from "react-native-maps"
import { create } from "zustand"
import { NEIGHBORHOOD_ZOOM } from "./map-constants"

type MapFocusStore = {
  focusedRegion: Region | null
  focusOn: (coordinate: LatLng) => void
}

export const useMapFocusStore = create<MapFocusStore>()((set) => ({
  focusedRegion: null,
  focusOn: (coordinate) => set({ focusedRegion: { ...coordinate, ...NEIGHBORHOOD_ZOOM } }),
}))
