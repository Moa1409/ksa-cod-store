// Morocco mobile phone helpers.
// Morocco mobile = country 212 + 6/7 + 8 digits. Local form: 06XXXXXXXX / 07XXXXXXXX.

function digits(raw: string): string {
  return (raw || "").replace(/\D+/g, "");
}

export function normalizeMaPhone(raw: string): string | null {
  let d = digits(raw);
  if (d.startsWith("00212")) d = d.slice(2);
  if (d.startsWith("212")) d = d.slice(3);
  else if (d.startsWith("0")) d = d.slice(1);
  if (d.length === 9 && (d.startsWith("6") || d.startsWith("7"))) return "212" + d;
  return null;
}

export function normalizeKsaPhone(raw: string): string | null {
  return normalizeMaPhone(raw);
}

export function isValidMaPhone(raw: string): boolean {
  return normalizeMaPhone(raw) !== null;
}

export function isValidKsaPhone(raw: string): boolean {
  return isValidMaPhone(raw);
}

const DEFAULT_TEST_PHONES = ["0600000000"];

function testPhones(): string[] {
  const raw =
    typeof process !== "undefined"
      ? process.env.NEXT_PUBLIC_TEST_ORDER_PHONES || ""
      : "";
  const fromEnv = raw
    .split(",")
    .map((p) => p.trim())
    .filter(Boolean);
  return fromEnv.length ? fromEnv : DEFAULT_TEST_PHONES;
}

/** Test numbers skip fake-number checks (must match backend TEST_ORDER_PHONES). */
export function isTestOrderPhone(raw: string): boolean {
  const normalized = normalizeMaPhone(raw);
  if (!normalized) return false;
  return testPhones().some((p) => normalizeMaPhone(p) === normalized);
}

function isSequential(digits: string): boolean {
  if (digits.length < 4) return false;
  const asc = [...digits].every((d, i, a) => i === 0 || Number(d) - Number(a[i - 1]) === 1);
  const desc = [...digits].every((d, i, a) => i === 0 || Number(a[i - 1]) - Number(d) === 1);
  return asc || desc;
}

/** Reject obvious fake/placeholder numbers; real Moroccan mobiles pass. */
export function isLegitimateOrderPhone(raw: string): boolean {
  if (isTestOrderPhone(raw)) return true;
  const normalized = normalizeMaPhone(raw);
  if (!normalized) return false;

  const local = normalized.slice(3);
  const suffix = local.slice(1);

  if (
    (local.startsWith("60000000") || local.startsWith("70000000")) &&
    local !== "600000000" &&
    local !== "700000000"
  ) {
    return false;
  }
  if (new Set(suffix).size === 1) return false;
  if (isSequential(suffix)) return false;
  if ((suffix.match(/0/g) ?? []).length >= 5) return false;

  return true;
}

export function toE164(raw: string): string | null {
  const n = normalizeMaPhone(raw);
  return n ? "+" + n : null;
}

/** SpaceSeller local form: 06XXXXXXXX / 07XXXXXXXX */
export function toLocalMaPhone(raw: string): string | null {
  const n = normalizeMaPhone(raw);
  return n ? "0" + n.slice(3) : null;
}

// Pretty local display: 06 12 34 56 78
export function formatMaDisplay(raw: string): string {
  const n = normalizeMaPhone(raw);
  if (!n) return raw;
  const local = "0" + n.slice(3);
  return `${local.slice(0, 2)} ${local.slice(2, 4)} ${local.slice(4, 6)} ${local.slice(6, 8)} ${local.slice(8)}`;
}

export function formatKsaDisplay(raw: string): string {
  return formatMaDisplay(raw);
}
