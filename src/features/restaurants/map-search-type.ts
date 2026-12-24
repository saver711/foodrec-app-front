export const MapSearchType = {
  DISH: "DISH",
  MEAL: "MEAL",
  RESTAURANT: "RESTAURANT",
} as const

export type MapSearchType = (typeof MapSearchType)[keyof typeof MapSearchType]
