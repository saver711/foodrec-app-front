import { useLocalSearchParams } from "expo-router"
import { BloggerProfile } from "@/features/bloggers/components/blogger-profile"
import { MealsList } from "@/features/meals/components/meals-list"

export default function BloggerDetailsRoute() {
  const { bloggerId } = useLocalSearchParams<{ bloggerId: string }>()
  return <MealsList filters={{ bloggerId }} ListHeaderComponent={<BloggerProfile bloggerId={bloggerId} />} />
}
