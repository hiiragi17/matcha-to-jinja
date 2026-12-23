"use client";

import { useLocale, useTranslations } from "next-intl";
import { useRouter } from "@/i18n/navigation";
import { useEffect, useMemo, useState } from "react";
import useSWR from "swr";
import { ChawanIcon, ToriiIcon } from "@/components/brand/icons";
import Loader from "../common/Loader";
import {
  ApiError,
  createRoute,
  getApiErrorMessage,
  getGreenteas,
  getTemples,
  isUnauthorized,
  isValidationError,
  updateRoute,
} from "@/lib/api";
import { useAuthToken } from "@/lib/api/useAuthToken";
import { useSessionExpiredHandler } from "@/lib/api/useSessionExpired";
import { routeFormSchema, toRouteInput } from "@/lib/validation/route";
import type {
  GreenteaListResponse,
  RouteDetail,
  SpotType,
  TempleListResponse,
} from "@/types";

type RouteBuilderProps = {
  mode: "create" | "edit";
  initial?: RouteDetail;
};

type SelectedSpot = {
  spot_type: SpotType;
  spot_id: number;
  name: string;
};

function toSelected(initial?: RouteDetail): SelectedSpot[] {
  return (
    initial?.spots.map((s) => ({
      spot_type: s.spot_type,
      spot_id: s.id,
      name: s.name,
    })) ?? []
  );
}

// 並び順・スポットが初期状態と同一かどうか。
// 同一ならタイトル/説明のみ変更とみなし、PATCH で spots を省く（経路再計算を避ける）。
// 移動手段はユーザー入力ではなくバックエンドが自動決定するため比較対象に含めない。
function spotsUnchanged(a: SelectedSpot[], b: SelectedSpot[]): boolean {
  if (a.length !== b.length) return false;
  return a.every(
    (s, i) => s.spot_type === b[i].spot_type && s.spot_id === b[i].spot_id,
  );
}

export default function RouteBuilder({ mode, initial }: RouteBuilderProps) {
  const t = useTranslations("Routes");
  const router = useRouter();
  const authToken = useAuthToken();
  const callbackUrl =
    mode === "edit" && initial
      ? `/routes/${initial.id}/edit`
      : "/routes/new";
  const handleSessionExpired = useSessionExpiredHandler(callbackUrl);

  const [name, setName] = useState(initial?.name ?? "");
  const [description, setDescription] = useState(initial?.description ?? "");
  const [selected, setSelected] = useState<SelectedSpot[]>(() =>
    toSelected(initial),
  );
  const [tab, setTab] = useState<SpotType>("greentea");
  const [search, setSearch] = useState("");
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  const initialSelected = useMemo(() => toSelected(initial), [initial]);

  const addSpot = (spot: SelectedSpot) =>
    setSelected((prev) => [...prev, spot]);

  const removeSpot = (index: number) =>
    setSelected((prev) => prev.filter((_, i) => i !== index));

  const moveSpot = (index: number, dir: -1 | 1) =>
    setSelected((prev) => {
      const next = [...prev];
      const target = index + dir;
      if (target < 0 || target >= next.length) return prev;
      [next[index], next[target]] = [next[target], next[index]];
      return next;
    });

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitError(null);

    const parsed = routeFormSchema.safeParse({
      name,
      description,
      spots: selected.map((s) => ({
        spot_type: s.spot_type,
        spot_id: s.spot_id,
      })),
    });
    if (!parsed.success) {
      // スキーマの文言は ja のため、項目に応じて表示中のロケールの文言を出す
      const field = parsed.error.issues[0]?.path[0];
      setSubmitError(
        field === "name"
          ? t("nameRequired")
          : field === "spots"
            ? t("spotsRequired")
            : t("invalid"),
      );
      return;
    }

    if (!authToken) {
      await handleSessionExpired();
      return;
    }

    setSubmitting(true);
    try {
      if (mode === "create") {
        const res = await createRoute(toRouteInput(parsed.data, true), authToken);
        router.push(`/routes/${res.data.id}`);
        router.refresh();
      } else if (initial) {
        const includeSpots = !spotsUnchanged(initialSelected, selected);
        const res = await updateRoute(
          initial.id,
          toRouteInput(parsed.data, includeSpots),
          authToken,
        );
        router.push(`/routes/${res.data.id}`);
        router.refresh();
      }
    } catch (err) {
      if (isUnauthorized(err)) {
        await handleSessionExpired();
        return;
      }
      if (isValidationError(err)) {
        setSubmitError(getApiErrorMessage(err, t("invalid")));
      } else {
        setSubmitError(t("saveFailed"));
      }
      setSubmitting(false);
    }
  };

  return (
    <form onSubmit={onSubmit} className="flex flex-col gap-8">
      <div className="flex flex-col gap-5">
        <div className="flex flex-col gap-1.5">
          <label
            htmlFor="route-name"
            className="font-sans-jp text-[11px] tracking-[0.2em] text-olive"
          >
            {t("nameLabel")}
          </label>
          <input
            id="route-name"
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder={t("namePlaceholder")}
            className="h-10 border border-line bg-washi px-3 font-serif-jp text-sm text-ink placeholder:text-muted/60 focus:border-olive focus:outline-none"
          />
        </div>
        <div className="flex flex-col gap-1.5">
          <label
            htmlFor="route-description"
            className="font-sans-jp text-[11px] tracking-[0.2em] text-olive"
          >
            {t("descriptionLabel")}
          </label>
          <textarea
            id="route-description"
            rows={2}
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder={t("descriptionPlaceholder")}
            className="resize-y border border-line bg-washi px-3 py-2 font-serif-jp text-sm leading-[1.9] text-ink placeholder:text-muted/60 focus:border-olive focus:outline-none"
          />
        </div>
      </div>

      <SelectedSpots selected={selected} onMove={moveSpot} onRemove={removeSpot} />

      <SpotPicker
        tab={tab}
        onTab={setTab}
        search={search}
        onSearch={setSearch}
        onAdd={addSpot}
      />

      {submitError && (
        <p role="alert" className="font-sans-jp text-xs text-bengara">
          {submitError}
        </p>
      )}

      <div className="flex gap-3">
        <button
          type="submit"
          disabled={submitting}
          className="border border-olive bg-olive px-6 py-2 font-mincho text-[13px] tracking-[0.15em] text-paper transition-colors hover:bg-olive-dark disabled:opacity-60"
        >
          {submitting
            ? t("saving")
            : mode === "create"
              ? t("create")
              : t("save")}
        </button>
        <button
          type="button"
          onClick={() => router.back()}
          disabled={submitting}
          className="border border-line bg-paper px-5 py-2 font-mincho text-[13px] tracking-[0.15em] text-ink transition-colors hover:bg-washi disabled:opacity-60"
        >
          {t("cancel")}
        </button>
      </div>
    </form>
  );
}

function SelectedSpots({
  selected,
  onMove,
  onRemove,
}: {
  selected: SelectedSpot[];
  onMove: (index: number, dir: -1 | 1) => void;
  onRemove: (index: number) => void;
}) {
  const t = useTranslations("Routes");
  return (
    <section className="flex flex-col gap-3">
      <h2 className="font-mincho text-base tracking-[0.15em] text-ink">
        {t("selected")}
        <span className="ml-3 font-sans-jp text-xs tracking-[0.1em] text-muted">
          {t("count", { count: selected.length })}
        </span>
      </h2>
      {selected.length === 0 ? (
        <p className="border border-dashed border-line bg-paper px-5 py-6 text-center font-serif-jp text-sm text-muted">
          {t("selectedEmpty")}
        </p>
      ) : (
        <ol className="flex flex-col gap-3">
          {selected.map((spot, index) => {
            const isLast = index === selected.length - 1;
            return (
              <li
                key={`${spot.spot_type}-${spot.spot_id}-${index}`}
                className="flex flex-col gap-3 border border-line bg-paper px-4 py-3 sm:flex-row sm:items-center"
              >
                <div className="flex flex-1 items-center gap-3">
                  <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-olive font-sans-jp text-sm text-olive">
                    {index + 1}
                  </span>
                  {spot.spot_type === "greentea" ? (
                    <ChawanIcon size={20} color="#608060" />
                  ) : (
                    <ToriiIcon size={20} color="#905050" />
                  )}
                  <span className="font-mincho text-base text-ink">
                    {spot.name}
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <IconButton
                    label={t("moveUp")}
                    disabled={index === 0}
                    onClick={() => onMove(index, -1)}
                  >
                    ↑
                  </IconButton>
                  <IconButton
                    label={t("moveDown")}
                    disabled={isLast}
                    onClick={() => onMove(index, 1)}
                  >
                    ↓
                  </IconButton>
                  <IconButton
                    label={t("delete")}
                    onClick={() => onRemove(index)}
                    tone="danger"
                  >
                    ×
                  </IconButton>
                </div>
              </li>
            );
          })}
        </ol>
      )}
    </section>
  );
}

function IconButton({
  children,
  label,
  onClick,
  disabled,
  tone = "default",
}: {
  children: React.ReactNode;
  label: string;
  onClick: () => void;
  disabled?: boolean;
  tone?: "default" | "danger";
}) {
  const toneClass =
    tone === "danger"
      ? "border-bengara text-bengara hover:bg-bengara hover:text-paper"
      : "border-line text-ink hover:border-olive hover:text-olive";
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      aria-label={label}
      className={`flex h-8 w-8 items-center justify-center border font-sans-jp text-base transition-colors disabled:cursor-not-allowed disabled:opacity-40 ${toneClass}`}
    >
      {children}
    </button>
  );
}

type CandidateResponse = GreenteaListResponse | TempleListResponse;

function SpotPicker({
  tab,
  onTab,
  search,
  onSearch,
  onAdd,
}: {
  tab: SpotType;
  onTab: (t: SpotType) => void;
  search: string;
  onSearch: (v: string) => void;
  onAdd: (spot: SelectedSpot) => void;
}) {
  // 実 API 連携時にキー入力ごとのリクエストを抑えるため、SWR キーに渡す
  // 検索語をデバウンスする（入力自体は即時反映しつつ、フェッチだけ遅らせる）。
  const locale = useLocale();
  const t = useTranslations("Routes");
  const [debouncedSearch, setDebouncedSearch] = useState(search);
  useEffect(() => {
    const timer = setTimeout(() => setDebouncedSearch(search), 250);
    return () => clearTimeout(timer);
  }, [search]);

  const fetcher = ([, kind, term, lang]: readonly [
    string,
    SpotType,
    string,
    string,
  ]): Promise<CandidateResponse> =>
    kind === "greentea"
      ? getGreenteas({ q: { name_cont: term } }, undefined, lang)
      : getTemples({ q: { name_cont: term } }, undefined, lang);

  const { data, error, isLoading } = useSWR<
    CandidateResponse,
    ApiError,
    readonly [string, SpotType, string, string]
  >(["/route-candidates", tab, debouncedSearch, locale] as const, fetcher, {
    keepPreviousData: true,
  });

  const items =
    data && "greenteas" in data
      ? data.greenteas
      : data && "temples" in data
        ? data.temples
        : [];

  return (
    <section className="flex flex-col gap-3 border border-line-soft bg-washi-bg px-4 py-4">
      <h2 className="font-mincho text-base tracking-[0.15em] text-ink">
        {t("addSpot")}
      </h2>
      <div className="flex gap-2">
        <TabButton active={tab === "greentea"} onClick={() => onTab("greentea")}>
          {t("greenteaTab")}
        </TabButton>
        <TabButton active={tab === "temple"} onClick={() => onTab("temple")}>
          {t("templeTab")}
        </TabButton>
      </div>
      <input
        type="search"
        value={search}
        onChange={(e) => onSearch(e.target.value)}
        placeholder={t("filterPlaceholder")}
        aria-label={t("filterLabel")}
        className="h-10 border border-line bg-paper px-3 font-serif-jp text-sm text-ink placeholder:text-muted/60 focus:border-olive focus:outline-none"
      />
      {error ? (
        <p role="alert" className="font-sans-jp text-xs text-bengara">
          {t("candidatesFailed")}
        </p>
      ) : isLoading ? (
        <Loader />
      ) : items.length === 0 ? (
        <p className="font-serif-jp text-sm text-muted">
          {t("candidatesEmpty")}
        </p>
      ) : (
        <ul className="grid max-h-72 grid-cols-1 gap-2 overflow-y-auto sm:grid-cols-2">
          {items.map((item) => (
            <li key={item.id}>
              <button
                type="button"
                onClick={() =>
                  onAdd({ spot_type: tab, spot_id: item.id, name: item.name })
                }
                className="flex w-full items-center gap-2 border border-line bg-paper px-3 py-2 text-left transition-colors hover:border-olive hover:bg-paper/80"
              >
                {tab === "greentea" ? (
                  <ChawanIcon size={18} color="#608060" />
                ) : (
                  <ToriiIcon size={18} color="#905050" />
                )}
                <span className="flex-1 font-mincho text-sm text-ink">
                  {item.name}
                </span>
                <span className="font-sans-jp text-lg text-olive">＋</span>
              </button>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}

function TabButton({
  children,
  active,
  onClick,
}: {
  children: React.ReactNode;
  active: boolean;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={active}
      className={`border px-4 py-1.5 font-sans-jp text-sm tracking-[0.1em] transition-colors ${
        active
          ? "border-olive bg-olive text-paper"
          : "border-line bg-paper text-ink hover:border-olive hover:text-olive"
      }`}
    >
      {children}
    </button>
  );
}
