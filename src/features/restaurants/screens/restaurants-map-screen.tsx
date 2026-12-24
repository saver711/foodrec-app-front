import BottomSheet from "@gorhom/bottom-sheet"
import { useFocusEffect } from "expo-router"
import { type ComponentProps, useCallback, useEffect, useRef, useState } from "react"
import { BackHandler, StyleSheet, View } from "react-native"
import MapView, { type LatLng, Marker, type Region } from "react-native-maps"
import { QueryBoundary } from "@/shared/ui/query-boundary"
import { LoadingView } from "@/shared/ui/status-views"
import { spacing } from "@/shared/ui/theme"
import { CategoryChips } from "../components/category-chips"
import { LocationDetails } from "../components/location-details"
import { MapSearchBar } from "../components/map-search-bar"
import { NearestLocationsList } from "../components/nearest-locations-list"
import { CAIRO_REGION, NEIGHBORHOOD_ZOOM } from "../map-constants"
import { getCoordinate, getRegionAboveSheet, getSearchRegion } from "../map-region"
import { useMapSearchStore } from "../map-search-store"
import { MapSearchType } from "../map-search-type"
import type { MapSearch, RestaurantLocation } from "../restaurant-types"
import { useMapLocations, useNearestLocations } from "../restaurants-hooks"
import { useUserLocation } from "../use-user-location"

type RestaurantsMapScreenProps = Pick<ComponentProps<typeof LocationDetails>, "renderMeal">

export const RestaurantsMapScreen = ({ renderMeal }: RestaurantsMapScreenProps) => {
  const { data: userLocation, isPending } = useUserLocation()
  if (isPending) return <LoadingView />
  return <RestaurantsMap userLocation={userLocation} renderMeal={renderMeal} />
}

const SNAP_POINTS = ["20%", "50%", "90%"]
const HALF_OPEN = 1

type RestaurantsMapProps = RestaurantsMapScreenProps & {
  userLocation: LatLng | null | undefined
}

const RestaurantsMap = ({ userLocation, renderMeal }: RestaurantsMapProps) => {
  const mapRef = useRef<MapView>(null)
  const sheetRef = useRef<BottomSheet>(null)
  const searchInViewRef = useRef<MapSearch | null>(null)
  const { search, openedLocationId, highlightedLocationId, highlightLocation, openLocation, goBack, reset } =
    useMapSearchStore()
  const [visibleRegion, setVisibleRegion] = useState<Region>(
    userLocation ? { ...userLocation, ...NEIGHBORHOOD_ZOOM } : CAIRO_REGION,
  )
  const { data: visibleLocations } = useMapLocations(search ? null : visibleRegion)
  const nearestLocationsQuery = useNearestLocations(search, userLocation ?? CAIRO_REGION)
  const nearestLocations = nearestLocationsQuery.data?.locations
  const locations = search ? nearestLocations : visibleLocations

  const onlyBranch =
    search?.type === MapSearchType.RESTAURANT && nearestLocations?.length === 1 ? nearestLocations[0] : null
  const shownLocationId = openedLocationId ?? onlyBranch?._id

  useEffect(() => reset, [reset])

  useEffect(() => {
    if (search || openedLocationId) sheetRef.current?.snapToIndex(HALF_OPEN)
    else sheetRef.current?.close()
  }, [search, openedLocationId])

  useEffect(() => {
    if (!search || openedLocationId) {
      searchInViewRef.current = null
      return
    }
    if (!nearestLocations?.length || searchInViewRef.current === search) return
    searchInViewRef.current = search
    mapRef.current?.animateToRegion(getSearchRegion(search, nearestLocations, userLocation))
  }, [search, openedLocationId, nearestLocations, userLocation])

  useFocusEffect(
    useCallback(() => {
      const subscription = BackHandler.addEventListener("hardwareBackPress", () => {
        if (!search && !openedLocationId) return false
        goBack()
        return true
      })
      return () => subscription.remove()
    }, [search, openedLocationId, goBack]),
  )

  const selectPin = (location: RestaurantLocation) => {
    if (location._id === shownLocationId) return
    if (search && !shownLocationId) highlightLocation(location._id)
    else zoomToLocation(location)
  }

  const zoomToLocation = (location: RestaurantLocation) => {
    openLocation(location._id)
    mapRef.current?.animateToRegion(getRegionAboveSheet([getCoordinate(location)]))
  }

  const renderSheetContent = () => {
    if (shownLocationId) {
      return (
        <LocationDetails
          locationId={shownLocationId}
          onBack={search && openedLocationId ? goBack : undefined}
          renderMeal={renderMeal}
        />
      )
    }
    if (!search) return null
    return (
      <QueryBoundary query={nearestLocationsQuery}>
        {({ locations: foundLocations, total }) => (
          <NearestLocationsList
            search={search}
            locations={foundLocations}
            total={total}
            highlightedLocationId={highlightedLocationId}
            isDistanceFromUser={Boolean(userLocation)}
            onSelect={zoomToLocation}
          />
        )}
      </QueryBoundary>
    )
  }

  return (
    <View style={styles.screen}>
      <MapView
        ref={mapRef}
        style={StyleSheet.absoluteFill}
        initialRegion={visibleRegion}
        showsUserLocation
        showsMyLocationButton
        onRegionChangeComplete={(region) => setVisibleRegion(region)}
      >
        {locations?.map((location) => (
          <Marker
            key={location._id}
            coordinate={getCoordinate(location)}
            title={location.restaurant.name}
            description={location.address}
            opacity={highlightedLocationId && highlightedLocationId !== location._id ? 0.5 : 1}
            onPress={() => selectPin(location)}
          />
        ))}
      </MapView>
      <View style={styles.searchArea} pointerEvents="box-none">
        <MapSearchBar />
        {!search && <CategoryChips />}
      </View>
      <BottomSheet
        ref={sheetRef}
        index={-1}
        snapPoints={SNAP_POINTS}
        enableDynamicSizing={false}
        enablePanDownToClose={!search}
        onClose={goBack}
      >
        {renderSheetContent()}
      </BottomSheet>
    </View>
  )
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
  },
  searchArea: {
    position: "absolute",
    top: spacing.lg,
    left: 0,
    right: 0,
    gap: spacing.sm,
  },
})
