"use client";

import { useTranslations } from "next-intl";
import { useEffect, useState } from "react";
import { RiTwitterXLine } from "react-icons/ri";
import { SiLine } from "react-icons/si";

type ShareButtonsProps = {
  title: string;
  emoji?: string;
  hashtags?: string[];
};

export default function ShareButtons({ title, emoji = "🍵", hashtags = [] }: ShareButtonsProps) {
  const t = useTranslations("Share");
  const [url, setUrl] = useState("");

  useEffect(() => {
    // SSR と初回描画を一致させる（ハイドレーション不一致を避ける）ため、マウント後に URL を取る。
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setUrl(window.location.href);
  }, []);

  if (!url) return null;

  const text = t("text", { title, emoji });
  const allHashtags = ["抹茶と神社", ...hashtags];
  const twitterUrl = `https://twitter.com/intent/tweet?text=${encodeURIComponent(text)}&url=${encodeURIComponent(url)}&hashtags=${encodeURIComponent(allHashtags.join(","))}`;
  const lineUrl = `https://social-plugins.line.me/lineit/share?url=${encodeURIComponent(url)}`;

  return (
    <div className="flex items-center gap-3">
      <span className="font-sans-jp text-[10px] tracking-[0.3em] text-muted">
        SHARE
      </span>
      <a
        href={twitterUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={t("x")}
        className="flex h-8 w-8 items-center justify-center border border-line text-ink transition-colors hover:border-ink hover:bg-ink hover:text-paper"
      >
        <RiTwitterXLine className="h-3.5 w-3.5" aria-hidden="true" />
      </a>
      <a
        href={lineUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={t("line")}
        className="flex h-8 w-8 items-center justify-center border border-line text-ink transition-colors hover:border-[#06C755] hover:bg-[#06C755] hover:text-paper"
      >
        <SiLine className="h-3.5 w-3.5" aria-hidden="true" />
      </a>
    </div>
  );
}
