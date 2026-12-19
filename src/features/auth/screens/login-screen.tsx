import { useState } from "react"
import { Button } from "@/shared/ui/button"
import { TextField } from "@/shared/ui/text-field"
import { TextLink } from "@/shared/ui/text-link"
import { useLogin } from "../auth-hooks"
import { AuthFormLayout } from "../components/auth-form-layout"
import { FormError } from "../components/form-error"

export default function LoginScreen() {
  const [phone, setPhone] = useState("")
  const [password, setPassword] = useState("")
  const loginMutation = useLogin()

  return (
    <AuthFormLayout title="Log in">
      <TextField label="Phone" keyboardType="phone-pad" autoComplete="tel" value={phone} onChangeText={setPhone} />
      <TextField
        label="Password"
        secureTextEntry
        autoComplete="current-password"
        value={password}
        onChangeText={setPassword}
      />
      <FormError error={loginMutation.error} />
      <Button
        title="Log in"
        isLoading={loginMutation.isPending}
        onPress={() => loginMutation.mutate({ phone, password })}
      />
      <TextLink href="/register">Create an account</TextLink>
    </AuthFormLayout>
  )
}
