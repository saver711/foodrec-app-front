import { BottomSheetFlatList, type BottomSheetFlatListMethods } from "@gorhom/bottom-sheet"
import { useEffect, useRef } from "react"
import { StyleSheet, Text, View } from "react-native"
import { NoSearchResults } from "@/shared/ui/status-views"
import { colors, spacing, typography } from "@/shared/ui/theme"
import { formatDistance } from "../format-distance"
import { NEARBY_METERS } from "../map-constants"
import { MapSearchType } from "../map-search-type"
import type { MapSearch, NearestLocation } from "../restaurant-types"
import { sheetListStyle } from "./sheet-list-style"
import { ThumbnailRow } from "./thumbnail-row"

type NearestLocationsListProps = {
  search: MapSearch
  locations: NearestLocation[]
  total: number
  highlightedLocationId: string | null
  isDistanceFromUser: boolean
  onSelect: (location: NearestLocation) => void
}

export const NearestLocationsList = ({
  search,
  locations,
  total,
  highlightedLocationId,
  isDistanceFromUser,
  onSelect,
}: NearestLocationsListProps) => {
  const listRef = useRef<BottomSheetFlatListMethods>(null)
  const isRestaurantSearch = search.type === MapSearchType.RESTAURANT

  const isHighlighted = ({ _id }: NearestLocation) => _id === highlightedLocationId
  // When the sheet is below its highest snap point, @gorhom/bottom-sheet undoes every scroll of its list, so a highlighted row is moved to the top instead of scrolled to.
  const highlightedFirst = [
    ...locations.filter(isHighlighted),
    ...locations.filter((location) => !isHighlighted(location)),
  ]

  useEffect(() => {
    listRef.current?.scrollToOffset({ offset: 0 })
  }, [highlightedLocationId])

  const renderLocation = (location: NearestLocation) => {
    const { restaurant, name, address, distance, recommendations } = location
    const place = isRestaurantSearch ? address : name
    const placeLine = isDistanceFromUser ? `${place} · ${formatDistance(distance)}` : place
    const mealLines = recommendations.map(({ mealName, rating }) =>
      rating === null ? mealName : `${mealName} · ★ ${rating}`,
    )
    return (
      <ThumbnailRow
        title={isRestaurantSearch ? name : restaurant.name}
        subtitle={isRestaurantSearch ? placeLine : [placeLine, ...mealLines].join("\n")}
        imageUrl={(!isRestaurantSearch && recommendations[0].mealImages[0]) || restaurant.logo}
        style={isHighlighted(location) && styles.highlighted}
        onPress={() => onSelect(location)}
      />
    )
  }

  return (
    <BottomSheetFlatList
      ref={listRef}
      data={highlightedFirst}
      keyExtractor={(location: NearestLocation) => location._id}
      renderItem={({ item }: { item: NearestLocation }) => renderLocation(item)}
      contentContainerStyle={sheetListStyle}
      ListHeaderComponent={
        locations.length > 0 ? (
          <View style={styles.header}>
            <Text style={styles.title}>{search.label}</Text>
            {isDistanceFromUser && locations[0].distance > NEARBY_METERS && (
              <Text style={styles.notice}>
                Nothing within {formatDistance(NEARBY_METERS)}. The nearest is {formatDistance(locations[0].distance)}{" "}
                away.
              </Text>
            )}
            {total > locations.length && (
              <Text style={styles.notice}>
                Showing the nearest {locations.length} of {total}.
              </Text>
            )}
          </View>
        ) : undefined
      }
      ListEmptyComponent={<NoSearchResults searchTerm={search.label} />}
    />
  )
}

const styles = StyleSheet.create({
  header: {
    gap: spacing.xs,
    paddingHorizontal: spacing.lg,
    paddingBottom: spacing.sm,
  },
  title: {
    color: colors.text,
    ...typography.title,
  },
  notice: {
    color: colors.textMuted,
    ...typography.body,
  },
  highlighted: {
    backgroundColor: colors.surface,
  },
})
