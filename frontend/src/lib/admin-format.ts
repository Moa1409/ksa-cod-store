/** Western digits for admin, French Morocco formatting. */

export function formatNumber(value: number, opts?: Intl.NumberFormatOptions): string {
  return Number(value || 0).toLocaleString("fr-MA", {
    maximumFractionDigits: 0,
    ...opts,
  });
}

export function formatMoney(value: number): string {
  return `${Number(value || 0).toLocaleString("fr-MA", {
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  })} DH`;
}

export function formatPct(value: number, digits = 1): string {
  return `${Number(value || 0).toLocaleString("fr-MA", {
    minimumFractionDigits: digits,
    maximumFractionDigits: digits,
  })} %`;
}

export function formatDayLabel(isoDay: string): string {
  const d = new Date(`${isoDay}T12:00:00Z`);
  return d.toLocaleDateString("fr-MA", { month: "short", day: "numeric" });
}
