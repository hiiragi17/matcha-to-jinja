import en from "@/messages/en.json";
import ja from "@/messages/ja.json";

function keyPaths(value: unknown, prefix = ""): string[] {
  if (typeof value !== "object" || value === null) return [prefix];
  return Object.entries(value).flatMap(([key, child]) =>
    keyPaths(child, prefix ? `${prefix}.${key}` : key),
  );
}

describe("messages", () => {
  it("en は ja と同じキーを過不足なく持つ", () => {
    expect(keyPaths(en).sort()).toEqual(keyPaths(ja).sort());
  });

  it("空の文言がない（未翻訳のまま残さない）", () => {
    const empty = (catalog: unknown) =>
      JSON.stringify(catalog).includes('""');
    expect(empty(ja)).toBe(false);
    expect(empty(en)).toBe(false);
  });
});
