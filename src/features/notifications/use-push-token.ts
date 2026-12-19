import { useEffect, useState } from "react"
import { registerForPushNotifications } from "./register-for-push-notifications"

export const usePushToken = () => {
  const [pushToken, setPushToken] = useState<string>()

  useEffect(() => {
    registerForPushNotifications().then(setPushToken, (error) => console.warn("Push registration failed", error))
  }, [])

  return pushToken
}
