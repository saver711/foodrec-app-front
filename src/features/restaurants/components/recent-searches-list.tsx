import Ionicons from "@expo/vector-icons/Ionicons"
import { FlatList, Pressable } from "react-native"
import { listContentStyle } from "@/shared/ui/list-content-style"
import { MessageView } from "@/shared/ui/status-views"
import { colors, spacing } from "@/shared/ui/theme"
import { getMapSearchKey } from "../get-map-search-key"
import { MapSearchType } from "../map-search-type"
import { useRecentSearchesStore } from "../recent-searches-store"
import type { MapSearch } from "../restaurant-types"
import { ThumbnailRow } from "./thumbnail-row"

const searchTypeLabels = {
  [MapSearchType.DISH]: "Dish",
  [MapSearchType.MEAL]: "Meals",
  [MapSearchType.RESTAURANT]: "Restaurant or cafe",
}

export const RecentSearchesList = ({ onSelect }: { onSelect: (search: MapSearch) => void }) => {
  const recentSearches = useRecentSearchesStore((state) => state.recentSearches)
  const removeRecentSearch = useRecentSearchesStore((state) => state.removeRecentSearch)

  return (
    <FlatList
      data={recentSearches}
      contentContainerStyle={listContentStyle}
      keyExtractor={getMapSearchKey}
      keyboardShouldPersistTaps="handled"
      ListEmptyComponent={<MessageView message="Your recent searches show up here." />}
      renderItem={({ item: search }) => (
        <ThumbnailRow
          title={search.label}
          subtitle={searchTypeLabels[search.type]}
          onPress={() => onSelect(search)}
          accessory={
            <Pressable
              accessibilityRole="button"
              accessibilityLabel={`Remove ${search.label}`}
              hitSlop={spacing.md}
              onPress={() => removeRecentSearch(search)}
            >
              <Ionicons name="close" size={20} color={colors.textMuted} />
            </Pressable>
          }
        />
      )}
    />
  )
}
