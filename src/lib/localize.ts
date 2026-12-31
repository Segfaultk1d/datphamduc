export type Lang = 'vi' | 'en';

/* Chữ hiển thị: một chuỗi dùng chung cho cả hai ngôn ngữ, hoặc tách riêng vi và en. */
export type Text = string | { vi: string; en: string };

/* Kiểu dữ liệu sau khi đã chọn ngôn ngữ: mọi Text trở thành string. */
export type Localized<T> =
  T extends { vi: string; en: string } ? string
  : T extends readonly (infer U)[] ? Localized<U>[]
  : T extends object ? { [K in keyof T]: Localized<T[K]> }
  : T;

export function localize<T>(value: T, lang: Lang): Localized<T> {
  const pick = (v: unknown): unknown => {
    if (Array.isArray(v)) return v.map(pick);
    if (v === null || typeof v !== 'object') return v;
    if ('vi' in v && 'en' in v) return v[lang];
    return Object.fromEntries(Object.entries(v).map(([k, x]) => [k, pick(x)]));
  };
  return pick(value) as Localized<T>;
}
