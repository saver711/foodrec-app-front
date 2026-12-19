import { useMutation } from "@tanstack/react-query"
import { sendAssistantMessages } from "./assistant-api"

export const useAssistantReply = () => useMutation({ mutationFn: sendAssistantMessages })
