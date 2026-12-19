import { Drawer } from "expo-router/drawer"
import { AccountDrawerContent } from "@/features/auth/components/account-drawer-content"
import { PushTokenText } from "@/features/notifications/push-token-text"

export default function DrawerLayout() {
  return (
    <Drawer
      screenOptions={{ headerShown: false }}
      drawerContent={(drawerProps) => (
        <AccountDrawerContent {...drawerProps}>
          <PushTokenText />
        </AccountDrawerContent>
      )}
    >
      <Drawer.Screen name="(tabs)" />
    </Drawer>
  )
}
