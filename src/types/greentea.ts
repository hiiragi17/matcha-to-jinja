import type { SpotEnglishColumns, SpotEnglishInput } from "./english";
import type { Genre } from "./genre";

export interface GreenteaInput extends SpotEnglishInput {
  name: string;
  description: string;
  address: string;
  access: string;
  phone_number: string;
  business_hours: string;
  holiday: string;
  homepage: string;
  closed: boolean;
  img: string;
  latitude: number;
  longitude: number;
  genre_ids: number[];
}

export interface Greentea {
  id: number;
  name: string;
  description: string;
  address: string;
  access: string;
  phone_number: string;
  business_hours: string;
  holiday: string;
  homepage: string;
  closed: boolean;
  img: string;
  latitude: number;
  longitude: number;
  genres: Genre[];
  likes_count: number;
  liked_by_current_user?: boolean;
}

// 管理 API の詳細。日本語の列に加えて英語の列を生の値で持つ。
export type AdminGreentea = Greentea & SpotEnglishColumns;
