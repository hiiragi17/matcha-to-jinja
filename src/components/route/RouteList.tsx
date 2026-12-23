"use client";

import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { useEffect, useState } from "react";
import useSWR from "swr";
import Loader from "../common/Loader";
import Pagination from "@/components/common/Pagination";
import {
  ApiError,
  deleteRoute,
  getRoutes,
  isUnauthorized,
} from "@/lib/api";
import { useAuthToken } from "@/lib/api/useAuthToken";
import { useSessionExpiredHandler } from "@/lib/api/useSessionExpired";
import type { RouteListResponse } from "@/types";

type RouteListProps = {
  page?: number;
};

type SwrKey = readonly [string, string, number];

export default function RouteList({ page = 1 }: RouteListProps) {
  const t = useTranslations("Routes");
  const authToken = useAuthToken();
  const handleSessionExpired = useSessionExpiredHandler("/routes");
  const [deletingId, setDeletingId] = useState<number | null>(null);

  const fetcher = ([, token, p]: SwrKey): Promise<RouteListResponse> =>
    getRoutes(token, p);

  const { data, error, isLoading, mutate } = useSWR<
    RouteListResponse,
    ApiError,
    SwrKey | null
  >(authToken ? (["/routes", authToken, page] as const) : null, fetcher);

  const sessionExpired = !!error && isUnauthorized(error);
  useEffect(() => {
    if (sessionExpired) void handleSessionExpired();
  }, [sessionExpired, handleSessionExpired]);

  const onDelete = async (id: number) => {
    if (!authToken) {
      await handleSessionExpired();
      return;
    }
    if (!window.confirm(t("confirmDelete"))) return;
    setDeletingId(id);
    try {
      await deleteRoute(id, authToken);
      await mutate(
        (current) =>
          current
            ? {
                ...current,
                data: current.data.filter((r) => r.id !== id),
                // 件数表示・Pagination が参照する meta も併せて減算し、
                // 再検証までの間に古い件数を見せないようにする。
                meta: {
                  ...current.meta,
                  total_count: Math.max(0, current.meta.total_count - 1),
                },
              }
            : current,
        { revalidate: false },
      );
    } catch (err) {
      if (isUnauthorized(err)) {
        await handleSessionExpired();
        return;
      }
      window.alert(t("deleteFailed"));
    } finally {
      setDeletingId(null);
    }
  };

  if (!authToken) {
    return (
      <div className="border border-line-soft bg-paper px-5 py-6">
        <p className="font-serif-jp text-sm leading-[1.9] text-muted">
          {t("requiredList")}
        </p>
        <Link
          href="/auth/login?callbackUrl=%2Froutes"
          className="mt-3 inline-block border border-olive px-4 py-1.5 font-mincho text-[13px] tracking-[0.12em] text-ink transition-colors hover:bg-olive hover:text-paper"
        >
          {t("login")}
        </Link>
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-6">
      <div className="flex items-center justify-between">
        <p className="font-sans-jp text-[11px] tracking-[0.2em] text-muted">
          {data ? t("total", { count: data.meta.total_count }) : ""}
        </p>
        <Link
          href="/routes/new"
          className="border border-olive bg-olive px-5 py-2 font-mincho text-[13px] tracking-[0.15em] text-paper transition-colors hover:bg-olive-dark"
        >
          {t("new")}
        </Link>
      </div>

      {isLoading ? (
        <Loader />
      ) : error ? (
        <p role="alert" className="font-sans-jp text-xs text-bengara">
          {isUnauthorized(error)
            ? t("expired")
            : t("loadFailed")}
        </p>
      ) : !data || data.data.length === 0 ? (
        <p className="border border-line-soft bg-paper px-5 py-8 text-center font-serif-jp text-sm text-muted">
          {t("none")}
        </p>
      ) : (
        <ul className="flex flex-col gap-4">
          {data.data.map((route) => (
            <li
              key={route.id}
              className="flex flex-col gap-3 border border-line bg-paper px-5 py-4 sm:flex-row sm:items-center sm:justify-between"
            >
              <div className="flex flex-1 flex-col gap-1">
                <Link
                  href={`/routes/${route.id}`}
                  className="font-mincho text-lg text-ink transition-colors hover:text-olive"
                >
                  {route.name}
                </Link>
                {route.description && (
                  <p className="font-serif-jp text-sm leading-[1.8] text-muted">
                    {route.description}
                  </p>
                )}
                <p className="font-sans-jp text-[11px] tracking-[0.15em] text-olive">
                  {t("spotCount", { count: route.spot_count })}
                </p>
              </div>
              <div className="flex items-center gap-2">
                <Link
                  href={`/routes/${route.id}`}
                  className="border border-line px-4 py-1.5 font-mincho text-[13px] tracking-[0.12em] text-ink transition-colors hover:border-olive hover:text-olive"
                >
                  {t("view")}
                </Link>
                <button
                  type="button"
                  onClick={() => onDelete(route.id)}
                  disabled={deletingId === route.id}
                  className="border border-bengara px-4 py-1.5 font-mincho text-[13px] tracking-[0.12em] text-bengara transition-colors hover:bg-bengara hover:text-paper disabled:opacity-50"
                >
                  {deletingId === route.id ? t("deleting") : t("delete")}
                </button>
              </div>
            </li>
          ))}
        </ul>
      )}

      {data && data.meta.total_pages > 1 && (
        <Pagination
          basePath="/routes"
          currentPage={data.meta.current_page}
          totalPages={data.meta.total_pages}
        />
      )}
    </div>
  );
}
