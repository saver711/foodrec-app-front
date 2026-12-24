export const NEIGHBORHOOD_ZOOM = { latitudeDelta: 0.04, longitudeDelta: 0.05 } as const

export const CAIRO_REGION = { latitude: 30.0444, longitude: 31.2357, ...NEIGHBORHOOD_ZOOM } as const

export const NEARBY_METERS = 10_000
