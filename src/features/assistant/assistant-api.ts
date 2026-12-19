import type { ApiResponse } from "@/shared/api/api-types"
import { httpClient } from "@/shared/api/http-client"
import type { AssistantReply, ChatMessage } from "./assistant-types"

export const sendAssistantMessages = async (messages: ChatMessage[]) => {
  const response = await httpClient.post<ApiResponse<AssistantReply>>("assistant/chat", { messages })
  return response.data.data
}
