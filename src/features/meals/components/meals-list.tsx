import { FlatList, type FlatListProps } from "react-native"
import { getErrorMessage } from "@/shared/api/get-error-message"
import { listContentStyle } from "@/shared/ui/list-content-style"
import { EmptyState, LoadingView, MessageView, NoSearchResults } from "@/shared/ui/status-views"
import type { Meal, MealFilters } from "../meal-types"
import { useMeals } from "../meals-hooks"
import { MealListItem } from "./meal-list-item"

type MealsListProps = Pick<FlatListProps<Meal>, "ListHeaderComponent"> & {
  filters: MealFilters
}

export const MealsList = ({ filters, ListHeaderComponent }: MealsListProps) => {
  const mealsQuery = useMeals(filters)

  const renderEmptyState = () => {
    if (mealsQuery.error) return <MessageView message={getErrorMessage(mealsQuery.error)} />
    if (mealsQuery.isPending || mealsQuery.isPlaceholderData) return <LoadingView />
    if (filters.mealName) return <NoSearchResults searchTerm={filters.mealName} />
    return <EmptyState icon="restaurant-outline" title="No meals yet" message="Recommended meals will show up here." />
  }

  return (
    <FlatList
      data={mealsQuery.data}
      contentContainerStyle={listContentStyle}
      keyExtractor={(meal) => meal._id}
      renderItem={({ item }) => <MealListItem meal={item} />}
      ListHeaderComponent={ListHeaderComponent}
      ListEmptyComponent={renderEmptyState()}
      refreshing={mealsQuery.isRefetching}
      onRefresh={mealsQuery.refetch}
    />
  )
}
