import { afterEach, beforeEach, expect, it, jest } from "@jest/globals"
import { act, renderHook } from "@testing-library/react-native"
import { useSearchTerm } from "./use-search-term"

beforeEach(() => {
  jest.useFakeTimers()
})
afterEach(() => {
  jest.useRealTimers()
})

it("updates the search term with the trimmed text once typing pauses", async () => {
  const { result } = await renderHook(() => useSearchTerm())

  await act(() => result.current.onChangeText({ nativeEvent: { text: " kosh" } }))
  await act(() => jest.advanceTimersByTime(299))
  expect(result.current.searchTerm).toBe("")

  await act(() => result.current.onChangeText({ nativeEvent: { text: " koshary " } }))
  await act(() => jest.advanceTimersByTime(300))
  expect(result.current.searchTerm).toBe("koshary")
})
