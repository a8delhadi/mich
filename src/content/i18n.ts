export const locales = ["en", "es"] as const;

export type Locale = (typeof locales)[number];

/** A sentence in every language of the site. */
export type Text = Record<Locale, string>;

export const isLocale = (value: string): value is Locale => (locales as readonly string[]).includes(value);

export const toLocale = (value: string): Locale => (isLocale(value) ? value : "en");
