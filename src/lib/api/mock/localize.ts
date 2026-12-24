import type { SpotEnglishColumns } from "@/types/english";

// Rails の `Localizable` と同じ挙動: 公開 API は `*_en` キーを出さず、?locale=en のとき
// だけ値を英語に差し替える。英語が空の項目は日本語のまま。
const SPOT_ATTRIBUTES = [
  "name",
  "description",
  "address",
  "access",
  "business_hours",
  "holiday",
] as const;

export type MockNamed = { id: number; name: string; name_en?: string | null };

// Rails の `presence` と同じく、空白だけの訳は未入力として扱う。
function isPresent(value: unknown): value is string {
  return typeof value === "string" && value.trim() !== "";
}

export function localizeNamed<T extends MockNamed>(
  record: T,
  locale: string | null,
): { id: number; name: string } {
  const { name_en, ...rest } = record;
  return { ...rest, name: locale === "en" && isPresent(name_en) ? name_en : record.name };
}

export function localizeSpot<T extends object>(
  spot: T,
  locale: string | null,
): T {
  const result = { ...spot } as Record<string, unknown>;
  for (const attribute of SPOT_ATTRIBUTES) {
    const key = `${attribute}_en` satisfies keyof SpotEnglishColumns;
    const english = result[key];
    delete result[key];
    if (locale === "en" && isPresent(english)) result[attribute] = english;
  }
  for (const association of ["genres", "areas"] as const) {
    const records = result[association] as MockNamed[] | undefined;
    if (records) {
      result[association] = records.map((r) => localizeNamed(r, locale));
    }
  }
  return result as T;
}
