"use client";

import { useTranslations } from "next-intl";
import { useSession } from "next-auth/react";
import { useRouter } from "@/i18n/navigation";
import { useState, useTransition } from "react";
import { HiHeart, HiOutlineHeart } from "react-icons/hi2";
import {
  isUnauthorized,
  likeGreentea,
  likeTemple,
  unlikeGreentea,
  unlikeTemple,
} from "@/lib/api";
import { useAuthToken } from "@/lib/api/useAuthToken";
import { useSessionExpiredHandler } from "@/lib/api/useSessionExpired";

type LikeButtonProps = {
  kind: "greentea" | "temple";
  id: number;
  initialCount: number;
  initialLiked: boolean;
  // ログイン誘導先の callbackUrl（現在のページに戻すため）。
  callbackUrl: string;
};

export default function LikeButton({
  kind,
  id,
  initialCount,
  initialLiked,
  callbackUrl,
}: LikeButtonProps) {
  const t = useTranslations("Likes");
  const router = useRouter();
  const authToken = useAuthToken();
  // セッション取得中は authToken も undefined になるため、未ログインと区別する。
  // 区別しないと、ログイン済みでも表示直後に押すとログイン画面へ遷移してしまう。
  const { status } = useSession();
  const sessionLoading = status === "loading";
  const handleSessionExpired = useSessionExpiredHandler(callbackUrl);
  const [liked, setLiked] = useState(initialLiked);
  const [count, setCount] = useState(initialCount);
  const [pending, startTransition] = useTransition();
  const [error, setError] = useState<string | null>(null);

  const toggle = async () => {
    // useTransition の pending は startTransition 後にしか立たないため、
    // 楽観的更新と startTransition の間に差し込まれる連打を別途ガードする。
    if (pending || sessionLoading) return;
    if (!authToken) {
      router.push(`/auth/login?callbackUrl=${encodeURIComponent(callbackUrl)}`);
      return;
    }

    setError(null);
    const nextLiked = !liked;
    const prevLiked = liked;
    const prevCount = count;
    setLiked(nextLiked);
    setCount(count + (nextLiked ? 1 : -1));

    startTransition(async () => {
      try {
        if (kind === "greentea") {
          if (nextLiked) await likeGreentea(id, authToken);
          else await unlikeGreentea(id, authToken);
        } else {
          if (nextLiked) await likeTemple(id, authToken);
          else await unlikeTemple(id, authToken);
        }
      } catch (e) {
        setLiked(prevLiked);
        setCount(prevCount);
        if (isUnauthorized(e)) {
          await handleSessionExpired();
          return;
        }
        setError(t("failed"));
      }
    });
  };

  return (
    <div className="inline-flex flex-col items-start gap-1">
      <button
        type="button"
        onClick={toggle}
        disabled={pending || sessionLoading}
        aria-pressed={liked}
        aria-label={liked ? t("remove") : t("add")}
        className={`inline-flex items-center gap-1.5 border px-2.5 py-1 font-sans-jp text-[11px] transition-colors disabled:opacity-60 ${
          liked
            ? "border-bengara bg-bengara text-paper hover:bg-bengara-dark"
            : "border-line bg-paper text-muted hover:border-bengara hover:text-bengara"
        }`}
      >
        {liked ? (
          <HiHeart className="h-3.5 w-3.5" aria-hidden="true" />
        ) : (
          <HiOutlineHeart className="h-3.5 w-3.5" aria-hidden="true" />
        )}
        <span>{count}</span>
      </button>
      {error && (
        <p role="alert" className="font-sans-jp text-[10px] text-bengara">
          {error}
        </p>
      )}
    </div>
  );
}
