import { describe, expect, it } from "vitest";
import { nextStreak, liveStreak } from "@/fitpro/streak";
const now = new Date(2026, 11, 10, 12);
const ago = (n: number) => new Date(2026, 11, 10 - n).toDateString();
describe("racha", () => {
  it("con 2 días sin entrenar la racha sigue", () => { expect(nextStreak(ago(3), 5, now)).toBe(6); });
  it("con 3 días sin entrenar la racha se pierde", () => { expect(nextStreak(ago(4), 5, now)).toBe(1); expect(liveStreak(ago(4), 5, now)).toBe(0); });
  it("ayer entrenó: suma 1", () => { expect(nextStreak(ago(1), 5, now)).toBe(6); });
});
