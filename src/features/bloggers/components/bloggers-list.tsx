import { Link } from "expo-router"
import { FlatList } from "react-native"
import { listContentStyle } from "@/shared/ui/list-content-style"
import { ListRow, ListRowTitle } from "@/shared/ui/list-row"
import { QueryBoundary } from "@/shared/ui/query-boundary"
import { EmptyState, LoadingView, NoSearchResults } from "@/shared/ui/status-views"
import { useBloggers } from "../bloggers-hooks"
import { BloggerAvatar } from "./blogger-avatar"

export const BloggersList = ({ searchTerm }: { searchTerm: string }) => {
  const bloggersQuery = useBloggers(searchTerm)

  const renderEmptyState = () => {
    if (bloggersQuery.isPlaceholderData) return <LoadingView />
    if (searchTerm) return <NoSearchResults searchTerm={searchTerm} />
    return <EmptyState icon="people-outline" title="No bloggers yet" message="Food bloggers will show up here." />
  }

  return (
    <QueryBoundary query={bloggersQuery}>
      {(bloggers) => (
        <FlatList
          data={bloggers}
          contentContainerStyle={listContentStyle}
          keyExtractor={(blogger) => blogger._id}
          ListEmptyComponent={renderEmptyState()}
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
