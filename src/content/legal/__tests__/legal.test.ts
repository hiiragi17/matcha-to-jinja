import { describe, expect, it } from "vitest";
import { PRIVACY, TERMS } from "@/content/legal";
import type { LegalDocument } from "@/content/legal/types";

// 条項・項目の抜けを防ぐため、言語間で構成が同じことを確認する。
const shape = (document: LegalDocument) =>
  document.sections.map((section) => ({
    number: section.heading.split(".")[0],
    paragraphs: section.paragraphs?.length ?? 0,
    list: section.list?.length ?? 0,
  }));

describe.each([
  ["利用規約", TERMS],
  ["プライバシーポリシー", PRIVACY],
])("%s の翻訳", (_name, documents) => {
  it("en は ja と同じ条項・段落・項目の数を持つ", () => {
    expect(shape(documents.en)).toEqual(shape(documents.ja));
  });

  it("翻訳版にだけ、日本語版を正とする注記がある", () => {
    expect(documents.ja.notice).toBeUndefined();
    expect(documents.en.notice).toContain("Japanese version prevails");
  });
});
