import Ionicons from "@expo/vector-icons/Ionicons"
import { BottomSheetScrollView, BottomSheetTextInput } from "@gorhom/bottom-sheet"
import { useState } from "react"
import { ActivityIndicator, Pressable, StyleSheet, Text, View } from "react-native"
import { getErrorMessage } from "@/shared/api/get-error-message"
import { inputStyle } from "@/shared/ui/input-style"
import { colors, radius, spacing, typography } from "@/shared/ui/theme"
import { useAssistantReply } from "../assistant-hooks"
import type { AssistantNavigation, ChatMessage } from "../assistant-types"
import { ChatRole } from "../chat-role"

type AssistantChatProps = {
  onNavigate: (navigation: AssistantNavigation) => void
}

export const AssistantChat = ({ onNavigate }: AssistantChatProps) => {
  const [messages, setMessages] = useState<ChatMessage[]>([])
  const [draft, setDraft] = useState("")
  const { mutate, isPending, error } = useAssistantReply()

  const send = () => {
    if (!draft.trim() || isPending) return
    const conversation: ChatMessage[] = [...messages, { role: ChatRole.USER, content: draft.trim() }]
    setMessages(conversation)
    setDraft("")
    mutate(conversation, {
      onSuccess: ({ reply, navigateTo }) => {
        setMessages([...conversation, { role: ChatRole.ASSISTANT, content: reply }])
        if (navigateTo) onNavigate(navigateTo)
      },
    })
  }

  return (
    <View style={styles.chat}>
      <BottomSheetScrollView contentContainerStyle={styles.messages}>
        {messages.length === 0 && (
          <Text style={styles.hint}>Ask me to find meals, restaurants or bloggers, recommend something, or open a screen.</Text>
        )}
        {messages.map((message, index) => (
          <Text key={index} style={[styles.bubble, message.role === ChatRole.USER ? styles.userBubble : styles.assistantBubble]}>
            {message.content}
          </Text>
        ))}
        {isPending && <ActivityIndicator accessibilityLabel="Loading" color={colors.primary} />}
        {error && <Text style={styles.error}>{getErrorMessage(error)}</Text>}
      </BottomSheetScrollView>
      <View style={styles.composer}>
        <BottomSheetTextInput
          accessibilityLabel="Message"
          placeholder="Ask anything…"
          placeholderTextColor={colors.textMuted}
          value={draft}
          onChangeText={setDraft}
          onSubmitEditing={send}
          returnKeyType="send"
          style={styles.input}
        />
        <Pressable accessibilityRole="button" accessibilityLabel="Send" onPress={send} style={styles.send}>
          <Ionicons name="send" size={20} color={colors.onPrimary} />
        </Pressable>
      </View>
    </View>
  )
}

const styles = StyleSheet.create({
  chat: {
    flex: 1,
  },
  messages: {
    gap: spacing.sm,
    padding: spacing.lg,
  },
  hint: {
    color: colors.textMuted,
    ...typography.body,
    textAlign: "center",
  },
  bubble: {
    maxWidth: "85%",
    padding: spacing.md,
    borderRadius: radius.lg,
    overflow: "hidden",
    ...typography.body,
  },
  userBubble: {
    alignSelf: "flex-end",
    backgroundColor: colors.primary,
    color: colors.onPrimary,
  },
  assistantBubble: {
    alignSelf: "flex-start",
    backgroundColor: colors.surface,
    color: colors.text,
  },
  error: {
    color: colors.error,
    ...typography.caption,
  },
  composer: {
    flexDirection: "row",
    alignItems: "center",
    gap: spacing.sm,
    padding: spacing.lg,
    borderTopWidth: 1,
    borderTopColor: colors.border,
  },
  input: {
    ...inputStyle,
    flex: 1,
  },
  send: {
    alignItems: "center",
    justifyContent: "center",
    width: 48,
    height: 48,
    borderRadius: radius.full,
    backgroundColor: colors.primary,
  },
})
