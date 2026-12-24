import type { ReactNode } from "react"
import { Image, type PressableProps, StyleSheet, View } from "react-native"
import { ListRow, ListRowSubtitle, ListRowTitle } from "@/shared/ui/list-row"
import { radius, spacing } from "@/shared/ui/theme"

type ThumbnailRowProps = PressableProps & {
  title: string
  subtitle: string
  imageUrl?: string
  accessory?: ReactNode
}

export const ThumbnailRow = ({ title, subtitle, imageUrl, accessory, ...pressableProps }: ThumbnailRowProps) => (
  <ListRow accessibilityRole="button" {...pressableProps}>
    {imageUrl && <Image source={{ uri: imageUrl }} style={styles.image} />}
    <View style={styles.texts}>
      <ListRowTitle>{title}</ListRowTitle>
      <ListRowSubtitle>{subtitle}</ListRowSubtitle>
    </View>
    {accessory}
  </ListRow>
)

const styles = StyleSheet.create({
  image: {
    width: 40,
    height: 40,
    borderRadius: radius.md,
  },
  texts: {
    flex: 1,
    gap: spacing.xs,
  },
})
