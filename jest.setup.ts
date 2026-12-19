import { jest } from "@jest/globals"
import { setUpTests } from "react-native-reanimated"

setUpTests()

// When @gorhom/bottom-sheet/mock is used as-is, its missing __esModule flag makes `import BottomSheet from` return the whole module object.
jest.mock("@gorhom/bottom-sheet", () => ({ __esModule: true, ...require("@gorhom/bottom-sheet/mock") }))

jest.mock("@react-native-async-storage/async-storage", () =>
  require("@react-native-async-storage/async-storage/jest/async-storage-mock"),
)
