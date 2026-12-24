import Ionicons from "@expo/vector-icons/Ionicons"
import { Link } from "expo-router"
import { Pressable, StyleSheet, Text, View } from "react-native"
import { colors, radius, spacing, typography } from "@/shared/ui/theme"
import { useMapSearchStore } from "../map-search-store"

export const MapSearchBar = () => {
  const search = useMapSearchStore((state) => state.search)
  const reset = useMapSearchStore((state) => state.reset)

  return (
    <View style={styles.bar}>
      <Link href="/search" asChild>
        <Pressable style={styles.link}>
          <Ionicons name="search" size={20} color={colors.textMuted} />
          <Text numberOfLines={1} style={[styles.text, search && styles.activeText]}>
            {search?.label ?? "Search restaurants or meals"}
          </Text>
        </Pressable>
      </Link>
      {search && (
        <Pressable accessibilityRole="button" accessibilityLabel="Clear search" hitSlop={spacing.md} onPress={reset}>
          <Ionicons name="close" size={20} color={colors.textMuted} />
        </Pressable>
      )}
    </View>
  )
}

const styles = StyleSheet.create({
  bar: {
    flexDirection: "row",
    alignItems: "center",
    marginHorizontal: spacing.lg,
    paddingRight: spacing.md,
    borderRadius: radius.full,
    backgroundColor: colors.background,
    elevation: 4,
    shadowColor: colors.text,
    shadowOpacity: 0.15,
    shadowRadius: 6,
    shadowOffset: { width: 0, height: 2 },
  },
  link: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    gap: spacing.sm,
    padding: spacing.md,
  },
  text: {
    flex: 1,
    color: colors.textMuted,
    ...typography.body,
  },
  activeText: {
    color: colors.text,
  },
})
