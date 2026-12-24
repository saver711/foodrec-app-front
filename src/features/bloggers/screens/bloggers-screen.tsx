import { Stack } from "expo-router"
import { useSearchTerm } from "@/shared/hooks/use-search-term"
import { BloggersList } from "../components/bloggers-list"

export default function BloggersScreen() {
  const { searchTerm, onChangeText } = useSearchTerm()

  return (
    <>
      <Stack.Screen options={{ headerSearchBarOptions: { placeholder: "Search bloggers", onChangeText } }} />
      <BloggersList searchTerm={searchTerm} />
    </>
  )
}
