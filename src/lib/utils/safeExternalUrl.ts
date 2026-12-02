// 外部リンクとして表示してよい URL かを判定する（javascript: 等の危険スキームを除外）。
export function isSafeExternalUrl(url: string): boolean {
  try {
    const { protocol } = new URL(url);
    return protocol === "http:" || protocol === "https:";
  } catch {
    return false;
  }
}
