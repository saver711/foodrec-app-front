export type Blogger = {
  _id: string
  name: string
  bio: string
  image: string
  socialLinks: { platform: string; url: string }[]
  recommendations: string[]
  followers: string[]
}
