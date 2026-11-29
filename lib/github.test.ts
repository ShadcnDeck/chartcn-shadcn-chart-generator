import { describe, expect, it } from "vitest"

import { formatStars, nextStarGoal } from "@/lib/github"

describe("nextStarGoal", () => {
  it("aims for 100 until it is reached", () => {
    expect(nextStarGoal(0)).toBe(100)
    expect(nextStarGoal(70)).toBe(100)
    expect(nextStarGoal(99)).toBe(100)
  })

  it("then moves to the next multiple of 50", () => {
    expect(nextStarGoal(100)).toBe(150)
    expect(nextStarGoal(149)).toBe(150)
    expect(nextStarGoal(150)).toBe(200)
    expect(nextStarGoal(180)).toBe(200)
    expect(nextStarGoal(1000)).toBe(1050)
  })
})

describe("formatStars", () => {
  it("abbreviates thousands", () => {
    expect(formatStars(857)).toBe("857")
    expect(formatStars(1000)).toBe("1k")
    expect(formatStars(1250)).toBe("1.3k")
  })
})
