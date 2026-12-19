import { useQuery, useQueryClient } from "@tanstack/react-query"
import { useAxios } from "../../../app/api/axios-util"
import { ApiResponse } from "../../../app/api/models/api-response"
import { Restaurant } from "../models/restaurants.model"

type UseGetRestaurantDetailsProps = {
  id: string | undefined
  enabled?: boolean
}

export const useGetRestaurantDetails = ({
  enabled = true,
  id,
}: UseGetRestaurantDetailsProps) => {
  const queryClient = useQueryClient()
  const theRestaurant: Restaurant | undefined = queryClient.getQueryData(["restaurants", id])
  const request = useAxios()

  const isEnabled = enabled && !theRestaurant

  const query = useQuery({
    queryKey: ["restaurants", id],
    queryFn: () => request.get<ApiResponse<Restaurant>>(`restaurants/${id}`),
    enabled: isEnabled,
  })

  return query
}
