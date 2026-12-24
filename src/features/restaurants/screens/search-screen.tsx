import { useRouter } from "expo-router"
import { StyleSheet, View } from "react-native"
import { useSearchTerm } from "@/shared/hooks/use-search-term"
import { TextField } from "@/shared/ui/text-field"
import { colors, spacing } from "@/shared/ui/theme"
import { RecentSearchesList } from "../components/recent-searches-list"
import { SearchSuggestionsList } from "../components/search-suggestions-list"
import { useMapSearchStore } from "../map-search-store"
import { useRecentSearchesStore } from "../recent-searches-store"
import type { MapSearch } from "../restaurant-types"

export default function SearchScreen() {
  const router = useRouter()
  const { searchTerm, onChangeText } = useSearchTerm()
  const addRecentSearch = useRecentSearchesStore((state) => state.addRecentSearch)
  const startSearch = useMapSearchStore((state) => state.startSearch)

  const showOnMap = (search: MapSearch) => {
    addRecentSearch(search)
    startSearch(search)
    router.back()
  }

  return (
    <View style={styles.screen}>
      <View style={styles.searchField}>
        <TextField
          label="Search restaurants or meals"
          autoFocus
          maxLength={100}
          returnKeyType="search"
          onChange={onChangeText}
        />
      </View>
      {searchTerm ? (
        <SearchSuggestionsList searchTerm={searchTerm} onSelect={showOnMap} />
      ) : (
        <RecentSearchesList onSelect={showOnMap} />
      )}
    </View>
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
