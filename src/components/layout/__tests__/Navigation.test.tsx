import { render, screen } from "@testing-library/react";
import { beforeEach, describe, expect, it, vi } from "vitest";
import Navigation, { NAV_LINKS } from "@/components/layout/Navigation";
import ja from "@/messages/ja.json";

let currentPathname = "/";

vi.mock("@/i18n/navigation", () => ({
  usePathname: () => currentPathname,
  Link: ({ href, children, ...rest }: React.ComponentProps<"a">) => (
    <a href={href} {...rest}>
      {children}
    </a>
  ),
}));

beforeEach(() => {
  currentPathname = "/";
});

describe("Navigation", () => {
  it("全てのナビリンクを表示する", () => {
    render(<Navigation />);

    for (const link of NAV_LINKS) {
      expect(
        screen.getByRole("link", { name: ja.Navigation[link.key] }),
      ).toHaveAttribute("href", link.href);
    }
  });

  it("トップ（/）は完全一致のときだけアクティブ", () => {
    currentPathname = "/";
    render(<Navigation />);

    expect(screen.getByRole("link", { name: "トップ" })).toHaveAttribute(
      "aria-current",
      "page",
    );
    expect(
      screen.getByRole("link", { name: "抹茶スイーツ" }),
    ).not.toHaveAttribute("aria-current");
  });

  it("配下パスは前方一致でアクティブになる", () => {
    currentPathname = "/greenteas/1";
    render(<Navigation />);

    expect(
      screen.getByRole("link", { name: "抹茶スイーツ" }),
    ).toHaveAttribute("aria-current", "page");
    // トップは前方一致の対象外（/ は完全一致のみ）
    expect(screen.getByRole("link", { name: "トップ" })).not.toHaveAttribute(
      "aria-current",
    );
  });

  it("orientation=vertical でも全リンクを表示する", () => {
    render(<Navigation orientation="vertical" />);

    expect(screen.getAllByRole("link")).toHaveLength(NAV_LINKS.length);
    // prop が無視されて横並びになったら落ちるよう、縦並びのクラスも検証する。
    expect(screen.getByRole("list")).toHaveClass("flex-col");
  });
});
