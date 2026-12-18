import Ionicons from "@expo/vector-icons/Ionicons"
import { DrawerToggleButton } from "expo-router/drawer"
import { Tabs } from "expo-router/js-tabs"
import type { ComponentProps } from "react"
import { colors } from "@/shared/ui/theme"

const renderTabIcon =
  (name: ComponentProps<typeof Ionicons>["name"]) =>
  ({ focused, size }: { focused: boolean; size: number }) => (
    <Ionicons name={name} color={focused ? colors.primary : colors.textMuted} size={size} />
  )

export default function TabsLayout() {
  return (
    <Tabs
      screenOptions={{
        tabBarInactiveTintColor: colors.textMuted,
        headerLeft: () => <DrawerToggleButton />,
      }}
    >
      <Tabs.Screen name="index" options={{ title: "Explore", tabBarIcon: renderTabIcon("map") }} />
      <Tabs.Screen name="meals" options={{ title: "Meals", tabBarIcon: renderTabIcon("restaurant") }} />
      <Tabs.Screen
        name="bloggers"
        options={{ title: "Bloggers", headerShown: false, tabBarIcon: renderTabIcon("people") }}
      />
    </Tabs>
  )
}
