import Ionicons from "@expo/vector-icons/Ionicons"
import { useRouter } from "expo-router"
import { useState } from "react"
import { FlatList, Pressable, StyleSheet, View } from "react-native"
import { MessageView } from "@/shared/ui/status-views"
import { QueryBoundary } from "@/shared/ui/query-boundary"
import { TextField } from "@/shared/ui/text-field"
import { colors, spacing } from "@/shared/ui/theme"
import { LocationRow } from "../components/location-row"
import { useMapFocusStore } from "../map-focus-store"
import { useRecentLocationsStore } from "../recent-locations-store"
import type { RecentLocation } from "../restaurant-types"
import { useLocationSearch } from "../restaurants-hooks"

export default function LocationSearchScreen() {
  const router = useRouter()
  const [searchTerm, setSearchTerm] = useState("")
  const [submittedSearchTerm, setSubmittedSearchTerm] = useState("")
  const addRecentLocation = useRecentLocationsStore((state) => state.addRecentLocation)
  const focusOn = useMapFocusStore((state) => state.focusOn)

  const showOnMap = (location: RecentLocation) => {
    addRecentLocation(location)
    focusOn(location.coordinate)
    router.back()
  }

  return (
    <View style={styles.screen}>
      <View style={styles.searchField}>
        <TextField
          label="Search locations"
          autoFocus
          returnKeyType="search"
          value={searchTerm}
          onChangeText={setSearchTerm}
          onSubmitEditing={() => setSubmittedSearchTerm(searchTerm.trim())}
        />
      </View>
      {submittedSearchTerm ? (
        <SearchResults searchTerm={submittedSearchTerm} onSelect={showOnMap} />
      ) : (
        <RecentLocations onSelect={showOnMap} />
      )}
    </View>
  )
}

type LocationListProps = {
  onSelect: (location: RecentLocation) => void
}

const SearchResults = ({ searchTerm, onSelect }: LocationListProps & { searchTerm: string }) => (
  <QueryBoundary query={useLocationSearch(searchTerm)}>
    {(locations) => (
      <FlatList
        data={locations}
        keyExtractor={(location) => location._id}
        keyboardShouldPersistTaps="handled"
        ListEmptyComponent={<MessageView message="No locations match your search." />}
        renderItem={({ item: location }) => {
          const [longitude, latitude] = location.coordinates.coordinates
          return (
            <LocationRow
              name={location.name}
              address={location.address}
              logoUrl={location.restaurant.logo}
              onPress={() =>
                onSelect({
                  locationId: location._id,
                  name: location.name,
                  address: location.address,
                  coordinate: { latitude, longitude },
                })
              }
            />
          )
        }}
      />
    )}
  </QueryBoundary>
)

const RecentLocations = ({ onSelect }: LocationListProps) => {
  const recentLocations = useRecentLocationsStore((state) => state.recentLocations)
  const removeRecentLocation = useRecentLocationsStore((state) => state.removeRecentLocation)

  return (
    <FlatList
      data={recentLocations}
      keyExtractor={(location) => location.locationId}
      keyboardShouldPersistTaps="handled"
      ListEmptyComponent={<MessageView message="Your recent locations show up here." />}
      renderItem={({ item: location }) => (
        <LocationRow
          name={location.name}
          address={location.address}
          onPress={() => onSelect(location)}
          accessory={
            <Pressable
              accessibilityRole="button"
              accessibilityLabel={`Remove ${location.name}`}
              hitSlop={spacing.md}
              onPress={() => removeRecentLocation(location.locationId)}
            >
              <Ionicons name="close" size={20} color={colors.textMuted} />
            </Pressable>
          }
        />
      )}
    />
  )
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: colors.background,
  },
  searchField: {
    padding: spacing.lg,
  },
})
