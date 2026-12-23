import type { Locale } from "@/i18n/routing";
import { privacyEn } from "./privacy.en";
import { privacyJa } from "./privacy.ja";
import { termsEn } from "./terms.en";
import { termsJa } from "./terms.ja";
import type { LegalDocument } from "./types";

export const TERMS: Record<Locale, LegalDocument> = { ja: termsJa, en: termsEn };
export const PRIVACY: Record<Locale, LegalDocument> = { ja: privacyJa, en: privacyEn };
