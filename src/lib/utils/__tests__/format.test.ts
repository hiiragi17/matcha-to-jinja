import { describe, expect, it } from "vitest";
import { formatDistance, walkingMinutes } from "../format";

describe("formatDistance", () => {
  it("1000m 未満は m 表記", () => {
    expect(formatDistance(0)).toBe("0m");
    expect(formatDistance(480)).toBe("480m");
    expect(formatDistance(999)).toBe("999m");
  });

  it("1000m 以上は km 表記（小数第1位）", () => {
    expect(formatDistance(1000)).toBe("1.0km");
    expect(formatDistance(1500)).toBe("1.5km");
    expect(formatDistance(12340)).toBe("12.3km");
  });
});

describe("walkingMinutes", () => {
  it("80m/分で分数に換算し、端数は切り上げる", () => {
    expect(walkingMinutes(435)).toBe(6);
    expect(walkingMinutes(80)).toBe(1);
    expect(walkingMinutes(160)).toBe(2);
  });

  it("極端に近い距離でも最低1分と表示する", () => {
    expect(walkingMinutes(0)).toBe(1);
    expect(walkingMinutes(10)).toBe(1);
  });
});
