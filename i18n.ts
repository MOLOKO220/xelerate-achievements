export const locales = ["en", "ru", "uk"] as const;
export const defaultLocale = "uk";

export type Locale = (typeof locales)[number];
