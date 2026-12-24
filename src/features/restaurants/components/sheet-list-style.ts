import { floatingButtonSize, spacing } from "@/shared/ui/theme"

// The assistant's floating button covers the bottom right corner of the sheet, so the last row has to scroll clear of it.
export const sheetListStyle = {
  paddingBottom: floatingButtonSize + spacing.lg * 2,
} as const
