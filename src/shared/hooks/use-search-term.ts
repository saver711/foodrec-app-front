import { useEffect, useState } from "react"

export const useSearchTerm = () => {
  const [text, setText] = useState("")
  const [searchTerm, setSearchTerm] = useState("")

  useEffect(() => {
    const timeout = setTimeout(() => setSearchTerm(text.trim()), 300)
    return () => clearTimeout(timeout)
  }, [text])

  const onChangeText = ({ nativeEvent }: { nativeEvent: { text: string } }) => setText(nativeEvent.text)

  return { searchTerm, onChangeText }
}
