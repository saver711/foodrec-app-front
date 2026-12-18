import { Image, StyleSheet, Text, View } from "react-native"
import { QueryBoundary } from "@/shared/ui/query-boundary"
import { colors, radius, spacing, typography } from "@/shared/ui/theme"
import { useRestaurant } from "../restaurants-hooks"

export const RestaurantSummary = ({ restaurantId }: { restaurantId: string }) => (
  <QueryBoundary query={useRestaurant(restaurantId)}>
    {(restaurant) => (
      <View style={styles.summary}>
        <Image source={{ uri: restaurant.logo }} style={styles.logo} />
        <Text style={styles.name}>{restaurant.name}</Text>
      </View>
    )}
  </QueryBoundary>
)

const styles = StyleSheet.create({
  summary: {
    flexDirection: "row",
    alignItems: "center",
    gap: spacing.md,
    padding: spacing.lg,
  },
  logo: {
    width: 56,
    height: 56,
    borderRadius: radius.md,
    backgroundColor: colors.surface,
  },
  name: {
    flex: 1,
    color: colors.text,
    ...typography.title,
  },
})
