import * as SecureStore from "expo-secure-store"
import { create } from "zustand"
import { createJSONStorage, persist } from "zustand/middleware"
import type { Session } from "./auth-types"

type SessionStore = {
  session: Session | null
  signIn: (session: Session) => void
  updateAccessToken: (accessToken: string) => void
  signOut: () => void
}

export const useSessionStore = create<SessionStore>()(
  persist(
    (set) => ({
      session: null,
      signIn: (session) => set({ session }),
      updateAccessToken: (accessToken) =>
        set(({ session }) => ({ session: session && { ...session, accessToken } })),
      signOut: () => set({ session: null }),
    }),
    {
      name: "session",
      storage: createJSONStorage(() => ({
        getItem: SecureStore.getItem,
        setItem: SecureStore.setItem,
        removeItem: SecureStore.deleteItemAsync,
      })),
      partialize: ({ session }) => ({ session }),
    },
  ),
)
