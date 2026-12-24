import { ScrollView, StyleSheet, Text } from "react-native"
import { QueryBoundary } from "@/shared/ui/query-boundary"
import { NoSearchResults } from "@/shared/ui/status-views"
import { colors, spacing, typography } from "@/shared/ui/theme"
import { formatCount } from "../format-count"
import { formatDistance } from "../format-distance"
import { CAIRO_REGION } from "../map-constants"
import { MapSearchType } from "../map-search-type"
import type { MapSearch } from "../restaurant-types"
import { useSearchSuggestions } from "../restaurants-hooks"
import { useUserLocation } from "../use-user-location"
import { ThumbnailRow } from "./thumbnail-row"

type SearchSuggestionsListProps = {
  searchTerm: string
  onSelect: (search: MapSearch) => void
}

export const SearchSuggestionsList = ({ searchTerm, onSelect }: SearchSuggestionsListProps) => {
  const { data: userLocation } = useUserLocation()
  const suggestionsQuery = useSearchSuggestions(searchTerm, userLocation ?? CAIRO_REGION)

  const describeReach = (count: string, nearestDistance: number) =>
    userLocation ? `${count} · nearest ${formatDistance(nearestDistance)}` : count

  return (
    <QueryBoundary query={suggestionsQuery}>
      {({ dishes, meals, restaurants }) => {
        if (dishes.length === 0 && !meals && restaurants.length === 0) return <NoSearchResults searchTerm={searchTerm} />
        return (
          <ScrollView keyboardShouldPersistTaps="handled">
            {dishes.length > 0 && <Text style={styles.heading}>Dishes</Text>}
            {dishes.map(({ _id, name, locationsCount, nearestDistance }) => (
              <ThumbnailRow
                key={_id}
                title={name}
                subtitle={describeReach(formatCount(locationsCount, "place", "places"), nearestDistance)}
                onPress={() => onSelect({ type: MapSearchType.DISH, label: name, dishId: _id })}
              />
            ))}
            {meals && (
              <>
                <Text style={styles.heading}>Meals</Text>
                <ThumbnailRow
                  title={`“${searchTerm}”`}
                  subtitle={describeReach(formatCount(meals.locationsCount, "place", "places"), meals.nearestDistance)}
                  onPress={() => onSelect({ type: MapSearchType.MEAL, label: searchTerm })}
                />
              </>
            )}
            {restaurants.length > 0 && <Text style={styles.heading}>Restaurants & cafes</Text>}
            {restaurants.map(({ _id, name, logo, locationsCount, nearestDistance }) => (
              <ThumbnailRow
                key={_id}
                title={name}
                subtitle={describeReach(formatCount(locationsCount, "branch", "branches"), nearestDistance)}
                imageUrl={logo}
                onPress={() => onSelect({ type: MapSearchType.RESTAURANT, label: name, restaurantId: _id })}
              />
            ))}
          </ScrollView>
        )
      }}
    </QueryBoundary>
  )
}

const styles = StyleSheet.create({
  heading: {
    paddingHorizontal: spacing.lg,
    paddingTop: spacing.lg,
    color: colors.textMuted,
    ...typography.fieldLabel,
  },
})
