export function formatMoney(
  amountCents: number,
  currency: string = "EUR",
  locale: string = "ru-RU"
) {
  return new Intl.NumberFormat(locale, {
    style: "currency",
    currency,
    maximumFractionDigits: 2,
  }).format(amountCents / 100);
}
