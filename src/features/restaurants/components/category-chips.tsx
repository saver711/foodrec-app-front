import { Pressable, ScrollView, StyleSheet, Text } from "react-native"
import { colors, radius, spacing, typography } from "@/shared/ui/theme"
import { MapSearchType } from "../map-search-type"
import { useMapSearchStore } from "../map-search-store"
import { usePopularCategories } from "../restaurants-hooks"

export const CategoryChips = () => {
  const { data: categories } = usePopularCategories()
  const startSearch = useMapSearchStore((state) => state.startSearch)

  return (
    <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.chips}>
      {categories?.map(({ _id, name }) => (
        <Pressable
          key={_id}
          accessibilityRole="button"
          style={styles.chip}
          onPress={() => startSearch({ type: MapSearchType.MEAL, label: name })}
        >
          <Text style={styles.name}>{name}</Text>
        </Pressable>
      ))}
    </ScrollView>
  )
}

const styles = StyleSheet.create({
  chips: {
    gap: spacing.sm,
    paddingHorizontal: spacing.lg,
    paddingBottom: spacing.sm,
  },
  chip: {
    paddingVertical: spacing.sm,
    paddingHorizontal: spacing.md,
    borderRadius: radius.full,
    backgroundColor: colors.background,
    elevation: 2,
    shadowColor: colors.text,
    shadowOpacity: 0.15,
    shadowRadius: 3,
    shadowOffset: { width: 0, height: 1 },
  },
  name: {
    color: colors.text,
    ...typography.label,
  },
})
