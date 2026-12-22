"use client";

import { createNavigation } from "next-intl/navigation";
import { routing } from "./routing";

// ロケール接頭辞を自動で付け外しする Link / usePathname / useRouter。
// 新規・改修するコードでは next/link ではなくこちらを使う。
//
// クライアントモジュールにしているのは、サーバーコンポーネントから使う Link が
// /en 配下でも接頭辞を付けないことがあるため（ロケールは NextIntlClientProvider から取る）。
// サーバー側の redirect や signIn の戻り先には localizePath（./localize-path）を使う。
export const { Link, usePathname, useRouter } = createNavigation(routing);
