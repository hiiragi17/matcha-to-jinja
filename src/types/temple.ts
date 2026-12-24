import type { SpotEnglishColumns, SpotEnglishInput } from "./english";
import type { Area } from "./area";

export interface TempleInput extends SpotEnglishInput {
  name: string;
  description: string;
  address: string;
  access: string;
  phone_number: string;
  business_hours: string;
  holiday: string;
  homepage: string;
  img: string;
  latitude: number;
  longitude: number;
  area_ids: number[];
}

export interface Temple {
  id: number;
  name: string;
  description: string;
  address: string;
  access: string;
  phone_number: string;
  business_hours: string;
  holiday: string;
  homepage: string;
  img: string;
  latitude: number;
  longitude: number;
  areas: Area[];
  likes_count: number;
  liked_by_current_user?: boolean;
}

// 管理 API の詳細。日本語の列に加えて英語の列を生の値で持つ。
export type AdminTemple = Temple & SpotEnglishColumns;
