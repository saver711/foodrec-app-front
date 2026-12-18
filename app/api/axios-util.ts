import axios, { HttpStatusCode } from "axios"
import "core-js/stable/atob"
import * as dayjs from "dayjs"
import { router } from "expo-router"
import * as SecureStore from "expo-secure-store"
import { jwtDecode } from "jwt-decode"
import { Platform } from "react-native"
import { useToast } from 'react-native-paper-toast'
import { RefreshTokenResponse, User } from "../../components/user/models/user.model"
import { useUserStore } from "../store/user.store"
import { ApiResponse } from "./models/api-response"
export const baseURL =
  Platform.OS === "android"
    ? process.env.EXPO_PUBLIC_ANDROID_API_URL
    // : process.env.EXPO_PUBLIC_API_URL
    : process.env.EXPO_PUBLIC_ANDROID_API_URL

export const useAxios = () => {
  const { logout, user: currentUser, afterSuccessAuth } = useUserStore()
  const toaster = useToast();
  const axiosInstance = axios.create({
    baseURL,
    headers: {
      Authorization: `Bearer ${currentUser?.accessToken}`,
    },
  })

  axiosInstance.interceptors.request.use(async (req) => {
    const storedUser = await SecureStore.getItemAsync("user")
    if (!storedUser) return req

    const user: User = JSON.parse(storedUser)
    req.headers.Authorization = `Bearer ${user.accessToken}`

    const decodedToken = jwtDecode(user.accessToken)
    if (!decodedToken.exp || dayjs.unix(decodedToken.exp).diff(new Date()) >= 1) return req

    try {
      console.log('Refreshing the token')

      const response = await axios.post<ApiResponse<RefreshTokenResponse>>(
        `${baseURL}auth/refresh-token`,
        { refreshToken: user.refreshToken }
      )
      const { accessToken } = response.data.data
      afterSuccessAuth({ ...user, accessToken })

      req.headers.Authorization = `Bearer ${accessToken}`
    } catch (err) {
      if (axios.isAxiosError(err) && err.response?.status === HttpStatusCode.Forbidden) {
        logout()
        router.replace("/login")
        toaster.show({message: "Session ended, Please login again."})
      }
    }

    return req
  })

  return axiosInstance
}
