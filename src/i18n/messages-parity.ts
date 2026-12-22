import type en from "@/messages/en.json";
import type ja from "@/messages/ja.json";

type Paths<T, Prefix extends string = ""> = {
  [K in keyof T & string]: T[K] extends string
    ? `leaf:${Prefix}${K}`
    : keyof T[K] extends never
      ? `empty:${Prefix}${K}` // 空の名前空間（文言とは種別を分け、キー名と衝突させない）
      : Paths<T[K], `${Prefix}${K}.`>;
}[keyof T & string];

type Equal<A, B> = [A] extends [B] ? ([B] extends [A] ? true : false) : false;

// ja を正とし、en がキーの過不足なく同じ形であることを tsc で検査する。
// （.d.ts 内の検査は skipLibCheck で飛ばされるため、通常の .ts に置く）
// 食い違うと `true` を代入できず型エラーになる。
export const messagesParity: Equal<Paths<typeof ja>, Paths<typeof en>> = true;
