import { DrawerContentScrollView, type DrawerContentComponentProps } from "expo-router/drawer"
import type { ReactNode } from "react"
import { StyleSheet, Text } from "react-native"
import { Button } from "@/shared/ui/button"
import { colors, spacing, typography } from "@/shared/ui/theme"
import { useSessionStore } from "../session-store"

type AccountDrawerContentProps = DrawerContentComponentProps & {
  children?: ReactNode
}

export const AccountDrawerContent = ({ children, ...drawerProps }: AccountDrawerContentProps) => {
  const userName = useSessionStore((state) => state.session!.user.name)
  const signOut = useSessionStore((state) => state.signOut)

  return (
    <DrawerContentScrollView {...drawerProps} contentContainerStyle={styles.content}>
      <Text style={styles.greeting}>Hi, {userName}</Text>
      {children}
      <Button title="Log out" onPress={signOut} />
    </DrawerContentScrollView>
  )
}

const styles = StyleSheet.create({
  content: {
    gap: spacing.lg,
    padding: spacing.lg,
  },
  greeting: {
    color: colors.text,
    ...typography.title,
  },
})
