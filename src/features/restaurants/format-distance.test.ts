import { expect, it } from "@jest/globals"
import { formatDistance } from "./format-distance"

it.each([
  [289.9, "290 m"],
  [996, "1.0 km"],
  [2544, "2.5 km"],
  [182557, "183 km"],
])("formats %d meters as %s", (meters, label) => {
  expect(formatDistance(meters)).toBe(label)
})
