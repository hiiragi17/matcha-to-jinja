// 管理 API が扱う英語の列。公開 API には出ず、?locale=en のときに値として返る。
// 空欄の項目は日本語が表示される。
export interface SpotEnglishInput {
  name_en?: string;
  description_en?: string;
  address_en?: string;
  access_en?: string;
  business_hours_en?: string;
  holiday_en?: string;
}

export type SpotEnglishColumns = {
  [K in keyof SpotEnglishInput]?: string | null;
};
