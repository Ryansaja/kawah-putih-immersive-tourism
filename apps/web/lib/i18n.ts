import id from "@/messages/id.json"; import en from "@/messages/en.json"; import zh from "@/messages/zh.json"; import ja from "@/messages/ja.json";
export const locales = ["id", "en", "zh", "ja"] as const; export type Locale = typeof locales[number];
export function getMessages(locale: string){ return locale === "en" ? en : locale === "zh" ? zh : locale === "ja" ? ja : id; }
