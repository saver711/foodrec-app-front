import { useMutation } from "@tanstack/react-query"
import axios, { AxiosResponse } from "axios"
import { Link, Stack } from "expo-router"
import { Button, StyleSheet } from "react-native"
import { Text } from "../../components/Themed"
import {
  AuthResponse,
  LoginPayload,
  RefreshTokenResponse,
} from "../../components/user/models/user.model"
import { baseURL } from "../api/axios-util"
import { ApiError } from "../api/models/api-error"
import { ApiResponse } from "../api/models/api-response"
import { useUserStore } from "../store/user.store"
export default function LoginScreen() {
  const { afterSuccessAuth, user: currentUser, logout } = useUserStore()
  const { mutate } = useMutation<
    AxiosResponse<ApiResponse<AuthResponse>>,
    ApiError,
    LoginPayload
  >({
    mutationFn: (loginPayload: LoginPayload) =>
      axios.post<ApiResponse<AuthResponse>>(
        `${baseURL}app-users/login/phone`,
        loginPayload,
      ),
    onSuccess: (loginResponse) => {
      const { user, ...tokens } = loginResponse.data.data
      afterSuccessAuth({ ...user, ...tokens })
    },
    onError: (error) => {
      console.log(error.response?.data)
    },
  })

  const { mutate: refresh } = useMutation<
    AxiosResponse<ApiResponse<RefreshTokenResponse>>,
    ApiError
  >({
    mutationFn: () =>
      axios.post<ApiResponse<RefreshTokenResponse>>(
        `${baseURL}auth/refresh-token`,
        { refreshToken: currentUser?.refreshToken },
      ),
    onSuccess: (refreshResponse) => {
      if (currentUser) {
        afterSuccessAuth({
          ...currentUser,
          accessToken: refreshResponse.data.data.accessToken,
        })
      }
    },
    onError: (error) => {
      console.log(error.response?.data)
    },
  })

  const login = () => {
    mutate({
      phone: "01012345678",
      password: "123456",
    })
  }

  return (
    <>
      <Stack.Screen options={{ headerShown: false }} />
      <Button title="login" onPress={login} />
      <Button title="login" onPress={login} />
      <Text>{baseURL}</Text>
      <Button title="login" onPress={login} />
      <Button title="logout" onPress={logout} />
      <Button title="refresh" onPress={() => refresh()} />
      <Link href="/register">Register</Link>
    </>
  )
}

const styles = StyleSheet.create({})
