export type LegalSection = {
  heading: string;
  paragraphs?: string[];
  list?: string[];
};

export type LegalDocument = {
  title: string;
  description: string;
  eyebrow: string;
  lead: string;
  /** 翻訳版だけに出す注記（日本語版を正とする旨）。 */
  notice?: string;
  sections: LegalSection[];
  dateLine: string;
};
