"use client";

import { useEffect } from "react";
import { useSessionExpiredHandler } from "@/lib/api/useSessionExpired";

// サーバー側で認証切れが分かったときに、セッションを破棄してログインへ送る。
export default function SessionExpired({ callbackUrl }: { callbackUrl: string }) {
  const handleSessionExpired = useSessionExpiredHandler(callbackUrl);
  useEffect(() => {
    void handleSessionExpired();
  }, [handleSessionExpired]);

  return (
    <p role="status" className="font-sans-jp text-xs text-muted">
      ログインの有効期限が切れました。ログイン画面に移動します…
    </p>
  );
}
