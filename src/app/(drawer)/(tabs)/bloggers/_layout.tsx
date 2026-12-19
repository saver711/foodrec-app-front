import { Stack } from "expo-router"
import { DrawerToggleButton } from "expo-router/drawer"

export default function BloggersLayout() {
  return (
    <Stack>
      <Stack.Screen name="index" options={{ title: "Bloggers", headerLeft: () => <DrawerToggleButton /> }} />
      <Stack.Screen name="[bloggerId]" options={{ title: "" }} />
    </Stack>
  )
}
