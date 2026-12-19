import { Image, type ImageProps, StyleSheet } from "react-native"
import { colors, radius } from "@/shared/ui/theme"

type BloggerAvatarProps = Omit<ImageProps, "source"> & {
  imageUrl?: string
  size: number
}

export const BloggerAvatar = ({ imageUrl, size, style, ...imageProps }: BloggerAvatarProps) => (
  <Image source={{ uri: imageUrl }} style={[styles.avatar, { width: size, height: size }, style]} {...imageProps} />
)

const styles = StyleSheet.create({
  avatar: {
    borderRadius: radius.full,
    backgroundColor: colors.surface,
  },
})
