import type { Locale } from "@/i18n/routing";
import type messages from "@/messages/ja.json";

declare module "next-intl" {
  interface AppConfig {
    Locale: Locale;
    // ja を翻訳キーの正とし、en は同じ形であることを型で縛る
    Messages: typeof messages;
  }
}
