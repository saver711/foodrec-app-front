export type AppUser = {
  _id: string
  name: string
}

export type AuthTokens = {
  accessToken: string
  refreshToken: string
}

export type AuthResponse = AuthTokens & {
  user: AppUser
}

export type Session = AuthTokens & {
  user: Pick<AppUser, "name">
}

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
