import { FlatList, type FlatListProps } from "react-native"
import { getErrorMessage } from "@/shared/api/get-error-message"
import { LoadingView, MessageView } from "@/shared/ui/status-views"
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
    if (mealsQuery.isPending) return <LoadingView />
    return <MessageView message="No meals yet." />
  }

  return (
    <FlatList
      data={mealsQuery.data}
      keyExtractor={(meal) => meal._id}
      renderItem={({ item }) => <MealListItem meal={item} />}
      ListHeaderComponent={ListHeaderComponent}
      ListEmptyComponent={renderEmptyState()}
      refreshing={mealsQuery.isRefetching}
      onRefresh={mealsQuery.refetch}
    />
  )
}
