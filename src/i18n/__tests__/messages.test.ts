import en from "@/messages/en.json";
import ja from "@/messages/ja.json";

function keyPaths(value: unknown, prefix = ""): string[] {
  if (typeof value !== "object" || value === null) return [`leaf:${prefix}`];
  const entries = Object.entries(value);
  // 空の名前空間も食い違いとして拾う。文言とは種別を分け、キー名と衝突させない。
  if (entries.length === 0) return prefix ? [`empty:${prefix}`] : [];
  return entries.flatMap(([key, child]) =>
    keyPaths(child, prefix ? `${prefix}.${key}` : key),
  );
}

// 空文字・空白だけの文言のキーパスを返す。
function blankPaths(value: unknown, prefix = ""): string[] {
  if (typeof value === "string") return value.trim() === "" ? [prefix] : [];
  if (typeof value !== "object" || value === null) return [];
  return Object.entries(value).flatMap(([key, child]) =>
    blankPaths(child, prefix ? `${prefix}.${key}` : key),
  );
}

describe("messages", () => {
  it("en は ja と同じキーを過不足なく持つ", () => {
    expect(keyPaths(en).sort()).toEqual(keyPaths(ja).sort());
  });

  it("空や空白だけの文言がない（未翻訳のまま残さない）", () => {
    expect(blankPaths(ja)).toEqual([]);
    expect(blankPaths(en)).toEqual([]);
  });
});
