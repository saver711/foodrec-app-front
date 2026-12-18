import { useQuery } from "@tanstack/react-query"
import { AxiosResponse } from "axios"
import { Stack, useLocalSearchParams } from "expo-router"
import { Text, View } from "../../../../components/Themed"
import { MealWithBlogger } from "../../../../components/meal/models/meal.model"
import { useAxios } from "../../../api/axios-util"
import { ApiError } from "../../../api/models/api-error"
import { ApiResponse } from "../../../api/models/api-response"

export default function BloggerDetails() {
  const { bloggerId } = useLocalSearchParams<{ bloggerId: string }>()
  const request = useAxios()

  // ONE BLOGGER's meals DETAILS
  const {
    data: bloggerMeals,
    error: fetchingLocationsError,
    isLoading: isLoadingLocations,
  } = useQuery<AxiosResponse<ApiResponse<MealWithBlogger[]>>, ApiError>({
    queryKey: ["blogger-meals", bloggerId],
    queryFn: () =>
      request.get<ApiResponse<MealWithBlogger[]>>("recommendations", {
        params: { bloggersIds: bloggerId!, populate: "blogger", perPage: 25 },
      }),
  })

  const blogger = bloggerMeals?.data.data[0]?.blogger

  return (
    <>
      {blogger && (
        <Stack.Screen
          options={{
            title: blogger.name,
          }}
        />
      )}

      {bloggerMeals &&
        bloggerMeals.data.data.map((meal) => (
          <View key={meal._id}>
            <Text>Meal: {meal.mealName}</Text>
          </View>
        ))}
    </>
  )
}
