import type { Locale } from "@/lib/i18n";

const arabic = "ar-EG-u-nu-latn";

export function formatDate(
  value: string | Date,
  locale: Locale,
  options: Intl.DateTimeFormatOptions = { day: "numeric", month: "short", year: "numeric" },
) {
  const date =
    typeof value === "string"
      ? new Date(value.length <= 10 ? `${value}T00:00:00` : value)
      : value;
  return new Intl.DateTimeFormat(locale === "ar" ? arabic : "en-GB", options).format(date);
}

export function formatDateTime(value: string | Date, locale: Locale) {
  return formatDate(value, locale, {
    day: "numeric",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
}

export function formatNumber(value: number, locale: Locale) {
  return new Intl.NumberFormat(locale === "ar" ? arabic : "en-US").format(value);
}

export function formatPercent(value: number, locale: Locale) {
  return `${new Intl.NumberFormat(locale === "ar" ? arabic : "en-US", {
    maximumFractionDigits: 1,
  }).format(value)}%`;
}

export function formatCurrency(value: number, locale: Locale) {
  return new Intl.NumberFormat(locale === "ar" ? arabic : "en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0,
  }).format(value);
}
