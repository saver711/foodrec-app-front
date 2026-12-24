import Ionicons from "@expo/vector-icons/Ionicons"
import { BottomSheetFlatList } from "@gorhom/bottom-sheet"
import type { ReactElement } from "react"
import { Pressable, StyleSheet, Text, View } from "react-native"
import { QueryBoundary } from "@/shared/ui/query-boundary"
import { EmptyState } from "@/shared/ui/status-views"
import { colors, spacing, typography } from "@/shared/ui/theme"
import type { LocationMeal } from "../restaurant-types"
import { useLocation } from "../restaurants-hooks"
import { sheetListStyle } from "./sheet-list-style"

type LocationDetailsProps = {
  locationId: string
  onBack?: () => void
  renderMeal: (meal: LocationMeal) => ReactElement
}

export const LocationDetails = ({ locationId, onBack, renderMeal }: LocationDetailsProps) => (
  <QueryBoundary query={useLocation(locationId)}>
    {({ name, address, restaurant, recommendations }) => (
      <BottomSheetFlatList
        data={recommendations}
        keyExtractor={(meal: LocationMeal) => meal._id}
        renderItem={({ item }: { item: LocationMeal }) => renderMeal(item)}
        contentContainerStyle={sheetListStyle}
        ListHeaderComponent={
          <View style={styles.header}>
            {onBack && (
              <Pressable
                accessibilityRole="button"
                accessibilityLabel="Back to results"
                hitSlop={spacing.md}
                onPress={onBack}
              >
                <Ionicons name="arrow-back" size={24} color={colors.text} />
              </Pressable>
            )}
            <View style={styles.texts}>
              <Text style={styles.title}>{restaurant.name}</Text>
              <Text style={styles.address}>
                {name} · {address}
              </Text>
            </View>
          </View>
        }
        ListEmptyComponent={
          <EmptyState
            icon="restaurant-outline"
            title="No meals yet"
            message="Meals recommended at this branch will show up here."
          />
        }
      />
    )}
  </QueryBoundary>
)

const styles = StyleSheet.create({
  header: {
    flexDirection: "row",
    alignItems: "center",
    gap: spacing.md,
    paddingHorizontal: spacing.lg,
    paddingBottom: spacing.sm,
  },
  texts: {
    flex: 1,
    gap: spacing.xs,
  },
  title: {
    color: colors.text,
    ...typography.title,
  },
  address: {
    color: colors.textMuted,
    ...typography.body,
  },
})
