import type { UseFormRegisterReturn } from "react-hook-form";
import type { SpotEnglishInput } from "@/types";

const FIELDS = [
  { name: "name_en", label: "NAME (EN)" },
  { name: "description_en", label: "DESCRIPTION (EN)", multiline: true },
  { name: "address_en", label: "ADDRESS (EN)" },
  { name: "access_en", label: "ACCESS (EN)" },
  { name: "business_hours_en", label: "HOURS (EN)" },
  { name: "holiday_en", label: "HOLIDAY (EN)" },
] as const satisfies readonly {
  name: keyof SpotEnglishInput;
  label: string;
  multiline?: boolean;
}[];

const INPUT_CLASS =
  "border border-line bg-washi px-3 font-serif-jp text-sm text-ink focus:border-olive focus:outline-none";

// 抹茶店・神社の登録 / 編集フォーム共通の英語欄。すべて任意。
export default function EnglishFields({
  register,
}: {
  register: (name: keyof SpotEnglishInput) => UseFormRegisterReturn;
}) {
  return (
    <fieldset className="flex flex-col gap-4 border-t border-line-soft pt-4">
      <legend className="font-sans-jp text-[11px] tracking-[0.2em] text-olive">
        英語表示 / ENGLISH（任意・空欄の項目は日本語を表示）
      </legend>
      {FIELDS.map((field) => (
        <div key={field.name} className="flex flex-col gap-1.5">
          <label
            htmlFor={field.name}
            className="font-sans-jp text-[11px] tracking-[0.2em] text-olive"
          >
            {field.label}
          </label>
          {"multiline" in field ? (
            <textarea
              id={field.name}
              lang="en"
              rows={3}
              className={`resize-y py-2 leading-[1.9] ${INPUT_CLASS}`}
              {...register(field.name)}
            />
          ) : (
            <input
              id={field.name}
              lang="en"
              type="text"
              className={`h-10 ${INPUT_CLASS}`}
              {...register(field.name)}
            />
          )}
        </div>
      ))}
    </fieldset>
  );
}
