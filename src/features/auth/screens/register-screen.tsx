import { useState } from "react"
import { Button } from "@/shared/ui/button"
import { TextField } from "@/shared/ui/text-field"
import { TextLink } from "@/shared/ui/text-link"
import { useRegister, useVerifyOtp } from "../auth-hooks"
import { AuthFormLayout } from "../components/auth-form-layout"
import { FormError } from "../components/form-error"

export default function RegisterScreen() {
  const [name, setName] = useState("")
  const [phone, setPhone] = useState("")
  const [password, setPassword] = useState("")
  const [otp, setOtp] = useState("")
  const registerMutation = useRegister()
  const verifyOtpMutation = useVerifyOtp()
  const registeredUser = registerMutation.data?.user

  if (registeredUser) {
    return (
      <AuthFormLayout title="Verify your phone">
        <TextField
          label={`Code sent to ${phone}`}
          keyboardType="number-pad"
          autoComplete="one-time-code"
          value={otp}
          onChangeText={setOtp}
        />
        <FormError error={verifyOtpMutation.error} />
        <Button
          title="Verify"
          isLoading={verifyOtpMutation.isPending}
          onPress={() => verifyOtpMutation.mutate({ _id: registeredUser._id, otp })}
        />
      </AuthFormLayout>
    )
  }

  return (
    <AuthFormLayout title="Create an account">
      <TextField label="Name" autoComplete="name" value={name} onChangeText={setName} />
      <TextField label="Phone" keyboardType="phone-pad" autoComplete="tel" value={phone} onChangeText={setPhone} />
      <TextField
        label="Password"
        secureTextEntry
        autoComplete="new-password"
        value={password}
        onChangeText={setPassword}
      />
      <FormError error={registerMutation.error} />
      <Button
        title="Register"
        isLoading={registerMutation.isPending}
        onPress={() => registerMutation.mutate({ name, phone, password })}
      />
      <TextLink href="/login">I already have an account</TextLink>
    </AuthFormLayout>
  )
}
