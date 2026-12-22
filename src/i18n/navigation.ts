import { createNavigation } from "next-intl/navigation";
import { routing } from "./routing";

// ロケール接頭辞を自動で付け外しする Link / redirect / usePathname / useRouter。
// 新規・改修するコードでは next/link ではなくこちらを使う。
export const { Link, redirect, usePathname, useRouter, getPathname } =
  createNavigation(routing);
