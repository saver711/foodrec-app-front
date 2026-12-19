import Ionicons from "@expo/vector-icons/Ionicons"
import BottomSheet, { BottomSheetView } from "@gorhom/bottom-sheet"
import { Link } from "expo-router"
import { useEffect, useRef, useState } from "react"
import { Pressable, StyleSheet, Text, View } from "react-native"
import MapView, { Marker, type Region } from "react-native-maps"
import { LoadingView } from "@/shared/ui/status-views"
import { TextLink } from "@/shared/ui/text-link"
import { colors, radius, spacing, typography } from "@/shared/ui/theme"
import { RestaurantSummary } from "../components/restaurant-summary"
import { useMapFocusStore } from "../map-focus-store"
import { useMapLocations } from "../restaurants-hooks"
import { useInitialRegion } from "../use-initial-region"

export default function RestaurantsMapScreen() {
  const initialRegion = useInitialRegion()
  if (!initialRegion) return <LoadingView />
  return <RestaurantsMap initialRegion={initialRegion} />
}

const RestaurantsMap = ({ initialRegion }: { initialRegion: Region }) => {
  const mapRef = useRef<MapView>(null)
  const sheetRef = useRef<BottomSheet>(null)
  const focusedRegion = useMapFocusStore((state) => state.focusedRegion)
  const [visibleRegion, setVisibleRegion] = useState(focusedRegion ?? initialRegion)
  const [selectedRestaurantId, setSelectedRestaurantId] = useState<string | null>(null)
  const { data: locations } = useMapLocations(visibleRegion)

  useEffect(() => {
    if (focusedRegion) mapRef.current?.animateToRegion(focusedRegion)
  }, [focusedRegion])

  const selectRestaurant = (restaurantId: string) => {
    setSelectedRestaurantId(restaurantId)
    sheetRef.current?.snapToIndex(0)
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
        {locations?.map(({ _id, address, coordinates, restaurant }) => {
          const [longitude, latitude] = coordinates.coordinates
          return (
            <Marker
              key={_id}
              coordinate={{ latitude, longitude }}
              title={restaurant.name}
              description={address}
              onPress={() => selectRestaurant(restaurant._id)}
            />
          )
        })}
      </MapView>
      <Link href="/search" asChild>
        <Pressable style={styles.searchBar}>
          <Ionicons name="search" size={20} color={colors.textMuted} />
          <Text style={styles.searchPlaceholder}>Search locations</Text>
        </Pressable>
      </Link>
      <BottomSheet ref={sheetRef} index={-1} snapPoints={["30%"]} enablePanDownToClose>
        <BottomSheetView style={styles.sheet}>
          {selectedRestaurantId && (
            <>
              <RestaurantSummary restaurantId={selectedRestaurantId} />
              <TextLink href={{ pathname: "/restaurants/[restaurantId]", params: { restaurantId: selectedRestaurantId } }}>
                View meals
              </TextLink>
            </>
          )}
        </BottomSheetView>
      </BottomSheet>
    </View>
  )
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
  },
  searchBar: {
    position: "absolute",
    top: spacing.lg,
    left: spacing.lg,
    right: spacing.lg,
    flexDirection: "row",
    alignItems: "center",
    gap: spacing.sm,
    padding: spacing.md,
    borderRadius: radius.full,
    backgroundColor: colors.background,
    elevation: 4,
    shadowColor: colors.text,
    shadowOpacity: 0.15,
    shadowRadius: 6,
    shadowOffset: { width: 0, height: 2 },
  },
  searchPlaceholder: {
    color: colors.textMuted,
    ...typography.body,
  },
  sheet: {
    paddingBottom: spacing.xl,
  },
})
