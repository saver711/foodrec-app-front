import { Link } from "expo-router"
import { FlatList } from "react-native"
import { ListRow, ListRowTitle } from "@/shared/ui/list-row"
import { MessageView } from "@/shared/ui/status-views"
import { QueryBoundary } from "@/shared/ui/query-boundary"
import { useBloggers } from "../bloggers-hooks"
import { BloggerAvatar } from "../components/blogger-avatar"

export default function BloggersScreen() {
  const bloggersQuery = useBloggers()

  return (
    <QueryBoundary query={bloggersQuery}>
      {(bloggers) => (
        <FlatList
          data={bloggers}
          keyExtractor={(blogger) => blogger._id}
          ListEmptyComponent={<MessageView message="No bloggers yet." />}
          refreshing={bloggersQuery.isRefetching}
          onRefresh={bloggersQuery.refetch}
          renderItem={({ item: blogger }) => (
            <Link href={{ pathname: "/bloggers/[bloggerId]", params: { bloggerId: blogger._id } }} asChild>
              <ListRow>
                <BloggerAvatar imageUrl={blogger.image} size={48} />
                <ListRowTitle>{blogger.name}</ListRowTitle>
              </ListRow>
            </Link>
          )}
        />
      )}
    </QueryBoundary>
  )
}
