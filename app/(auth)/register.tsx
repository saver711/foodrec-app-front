import { useMutation } from "@tanstack/react-query"
import axios, { AxiosResponse } from "axios"
import { Link, Stack } from "expo-router"
import { useState } from "react"
import { Button, StyleSheet, TextInput } from "react-native"
import { ScrollView } from "react-native-gesture-handler"
import {
  AuthResponse,
  RegisterPayload,
  VerifyOtpPayload,
} from "../../components/user/models/user.model"
import { baseURL } from "../api/axios-util"
import { ApiError } from "../api/models/api-error"
import { ApiResponse } from "../api/models/api-response"
import { useUserStore } from "../store/user.store"

export default function RegisterScreen() {
  const { afterSuccessAuth } = useUserStore()
  const [otp, setOtp] = useState("")
  const {
    data: registerResponse,
    mutate: register,
  } = useMutation<
    AxiosResponse<ApiResponse<AuthResponse>>,
    ApiError,
    RegisterPayload
  >({
    mutationFn: (registerPayload: RegisterPayload) =>
      axios.post<ApiResponse<AuthResponse>>(
        `${baseURL}app-users/register/phone`,
        registerPayload,
      ),
    onError: (error) => {
      console.log(error.response?.data)
    },
  })

  const { mutate: verifyOtp } = useMutation<
    AxiosResponse<ApiResponse<AuthResponse>>,
    ApiError,
    VerifyOtpPayload
  >({
    mutationFn: (verifyOtpPayload: VerifyOtpPayload) =>
      axios.post<ApiResponse<AuthResponse>>(
        `${baseURL}app-users/verify-otp`,
        verifyOtpPayload,
      ),
    onSuccess: (verifyResponse) => {
      const { user, ...tokens } = verifyResponse.data.data
      afterSuccessAuth({ ...user, ...tokens })
    },
    onError: (error) => {
      console.log(error.response?.data)
    },
  })

  const registerTestUser = () => {
    register({
      name: "saver3",
      phone: "01012345678",
      password: "123456",
    })
  }

  return (
    <>
      <ScrollView>
        <Stack.Screen options={{ headerShown: false }} />
        <Button title="register" onPress={registerTestUser} />
        <Button title="register" onPress={registerTestUser} />
        <Button title="register" onPress={registerTestUser} />
        {registerResponse && (
          <>
            <TextInput
              className="bg-white"
              placeholder="OTP"
              keyboardType="number-pad"
              value={otp}
              onChangeText={setOtp}
            />
            <Button
              title="verify"
              onPress={() =>
                verifyOtp({ _id: registerResponse.data.data.user._id, otp })
              }
            />
          </>
        )}
        <Link href="/login">Login</Link>
      </ScrollView>
    </>
  )
}

const styles = StyleSheet.create({})
