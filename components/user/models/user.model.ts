export type AppUser = {
  _id: string
  name: string
  image?: string
  email?: string
  phone?: string
  isVerified: boolean
  following: string[]
  favorites: string[]
  role: string
}

export type AuthTokens = {
  accessToken: string
  refreshToken: string
}

export type RefreshTokenResponse = Pick<AuthTokens, "accessToken">

export type AuthResponse = AuthTokens & {
  user: AppUser
}

export type User = AppUser & AuthTokens

export type LoginPayload = {
  phone: string
  password: string
}

export type RegisterPayload = LoginPayload & {
  name: string
}

export type VerifyOtpPayload = {
  _id: string
  otp: string
}
