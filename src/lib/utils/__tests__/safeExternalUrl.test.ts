import { describe, expect, it } from "vitest";
import { isSafeExternalUrl } from "@/lib/utils/safeExternalUrl";

describe("isSafeExternalUrl", () => {
  it("http: / https: の URL は true", () => {
    expect(isSafeExternalUrl("http://example.com")).toBe(true);
    expect(isSafeExternalUrl("https://example.com/path?q=1")).toBe(true);
    expect(isSafeExternalUrl("HTTPS://EXAMPLE.COM")).toBe(true);
  });

  it("javascript: スキームは false", () => {
    expect(isSafeExternalUrl("javascript:alert(1)")).toBe(false);
    expect(isSafeExternalUrl("JavaScript:alert(1)")).toBe(false);
    expect(isSafeExternalUrl(" javascript:alert(1)")).toBe(false);
  });

  it("data: スキームは false", () => {
    expect(
      isSafeExternalUrl("data:text/html,<script>alert(1)</script>"),
    ).toBe(false);
  });

  it("その他のスキームは false", () => {
    expect(isSafeExternalUrl("ftp://example.com")).toBe(false);
    expect(isSafeExternalUrl("mailto:foo@example.com")).toBe(false);
  });

  it("URL として解釈できない文字列は false", () => {
    expect(isSafeExternalUrl("")).toBe(false);
    expect(isSafeExternalUrl("example.com")).toBe(false);
    expect(isSafeExternalUrl("/greenteas/1")).toBe(false);
    expect(isSafeExternalUrl("not a url")).toBe(false);
  });
});
