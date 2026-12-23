"use client";

import { useLocale, useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { useEffect } from "react";
import { useSession } from "next-auth/react";
import useSWR from "swr";
import GreenteaCard from "@/components/greentea/GreenteaCard";
import Loader from "./Loader";
import TempleCard from "@/components/temple/TempleCard";
import {
  ApiError,
  getGreenteaLikes,
  getTempleLikes,
  isUnauthorized,
} from "@/lib/api";
import { useAuthToken } from "@/lib/api/useAuthToken";
import { useSessionExpiredHandler } from "@/lib/api/useSessionExpired";
import type {
  GreenteaLikeListResponse,
  TempleLikeListResponse,
} from "@/types";

type LikedSpotsListProps = {
  kind: "greentea" | "temple";
};

type LikesResponse = GreenteaLikeListResponse | TempleLikeListResponse;
type SwrKey = readonly [string, string, string];

export default function LikedSpotsList({ kind }: LikedSpotsListProps) {
  const t = useTranslations("Likes");
  const tAuth = useTranslations("Auth");
  const { status } = useSession();
  const authToken = useAuthToken();
  const locale = useLocale();
  const callbackUrl =
    kind === "greentea" ? "/mypage/greentea-likes" : "/mypage/temple-likes";
  const handleSessionExpired = useSessionExpiredHandler(callbackUrl);

  // フェッチャーは SWR から渡されるキー（authToken を含む）からトークンを取り出す。
  // クロージャ越しの authToken に依存するとキャッシュ無効化のタイミングがずれる。
  const fetcher = ([, token, lang]: SwrKey): Promise<LikesResponse> =>
    kind === "greentea" ? getGreenteaLikes(token, lang) : getTempleLikes(token, lang);

  const { data, error, isLoading } = useSWR<LikesResponse, ApiError, SwrKey | null>(
    authToken ? ([`/${kind}_likes`, authToken, locale] as const) : null,
    fetcher,
  );

  // 401（セッション切れ）はレンダー中に副作用を起こせないため effect で処理し、
  // 他コンポーネントと同じく signOut → ログイン誘導へ寄せる。
  const sessionExpired = !!error && isUnauthorized(error);
  useEffect(() => {
    if (sessionExpired) {
      void handleSessionExpired();
    }
  }, [sessionExpired, handleSessionExpired]);

  // セッション取得中は authToken も未確定のため、そのまま進むと一瞬「ログインが必要」と出てしまう。
  if (status === "loading") {
    return <Loader />;
  }

  if (!authToken) {
    return (
      <div className="border border-line-soft bg-paper px-5 py-6">
        <p className="font-serif-jp text-sm leading-[1.9] text-muted">
          {t("required")}
        </p>
        <Link
          href={`/auth/login?callbackUrl=${encodeURIComponent(callbackUrl)}`}
          className="mt-3 inline-block border border-olive px-4 py-1.5 font-mincho text-[13px] tracking-[0.12em] text-ink transition-colors hover:bg-olive hover:text-paper"
        >
          {tAuth("toLogin")}
        </Link>
      </div>
    );
  }

  if (isLoading) {
    return <Loader />;
  }

  if (error) {
    const msg = isUnauthorized(error)
      ? t("expired")
      : t("loadFailed");
    return (
      <p role="alert" className="font-sans-jp text-xs text-bengara">
        {msg}
      </p>
    );
  }

  if (!data) return null;

  if (kind === "greentea") {
    const items = "greentea_likes" in data ? data.greentea_likes : [];
    if (items.length === 0) {
      return (
        <p className="border border-line-soft bg-paper px-5 py-6 text-center font-serif-jp text-sm text-muted">
          {t("noGreenteas")}
        </p>
      );
    }
    return (
      <ul className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {items.map((like) => (
          <li key={like.id}>
            <GreenteaCard greentea={like.greentea} />
          </li>
        ))}
      </ul>
    );
  }

  const items = "temple_likes" in data ? data.temple_likes : [];
  if (items.length === 0) {
    return (
      <p className="border border-line-soft bg-paper px-5 py-6 text-center font-serif-jp text-sm text-muted">
        {t("noTemples")}
      </p>
    );
  }
  return (
    <ul className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
      {items.map((like) => (
        <li key={like.id}>
          <TempleCard temple={like.temple} />
        </li>
      ))}
    </ul>
  );
}
