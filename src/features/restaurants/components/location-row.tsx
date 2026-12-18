import type { ReactNode } from "react"
import { Image, type PressableProps, StyleSheet, View } from "react-native"
import { ListRow, ListRowSubtitle, ListRowTitle } from "@/shared/ui/list-row"
import { radius, spacing } from "@/shared/ui/theme"

type LocationRowProps = PressableProps & {
  name: string
  address: string
  logoUrl?: string
  accessory?: ReactNode
}

export const LocationRow = ({ name, address, logoUrl, accessory, ...pressableProps }: LocationRowProps) => (
  <ListRow {...pressableProps}>
    {logoUrl && <Image source={{ uri: logoUrl }} style={styles.logo} />}
    <View style={styles.texts}>
      <ListRowTitle>{name}</ListRowTitle>
      <ListRowSubtitle>{address}</ListRowSubtitle>
    </View>
    {accessory}
  </ListRow>
)

const styles = StyleSheet.create({
  logo: {
    width: 40,
    height: 40,
    borderRadius: radius.md,
  },
  texts: {
    flex: 1,
    gap: spacing.xs,
  },
})
