import { format, parseISO } from "date-fns";

const currencyFmt = new Intl.NumberFormat("en-CA", {
  style: "currency",
  currency: "CAD",
});

/**
 * Format a monetary value (stored as cents integer) for display.
 * e.g. 180000 → "$1,800.00"
 */
export function fmtCurrency(value: number | string | null | undefined): string {
  return currencyFmt.format(Number(value ?? 0));
}

/**
 * Format cents to dollar amount for display (cents / 100).
 */
export function centsToDisplay(cents: number | null | undefined): string {
  return currencyFmt.format((cents ?? 0) / 100);
}

/**
 * Convert a dollar amount to cents for storage.
 */
export function dollarsToCents(dollars: number): number {
  return Math.round(dollars * 100);
}

/**
 * Round to 2 decimal places safely.
 */
export function round2(n: number): number {
  return Math.round((n + Number.EPSILON) * 100) / 100;
}

/** Format a date-only string (YYYY-MM-DD) without timezone shifts. */
export function fmtDate(d: string | Date | null | undefined): string {
  if (!d) return "—";
  const str = typeof d === "string" ? d : d.toISOString();
  return format(parseISO(str.slice(0, 10)), "MMM d, yyyy");
}

export function fmtDateTime(d: string | Date | null | undefined): string {
  if (!d) return "—";
  return format(new Date(d), "MMM d, yyyy · h:mm a");
}

/** Format a period month date (first of month) as "August 2026". */
export function fmtMonth(d: string | Date | null | undefined): string {
  if (!d) return "—";
  const str = typeof d === "string" ? d : d.toISOString();
  return format(parseISO(str.slice(0, 10)), "MMMM yyyy");
}

export function todayISO(): string {
  return format(new Date(), "yyyy-MM-dd");
}

/** First day of a month, e.g. monthStart("2026-08") → "2026-08-01". */
export function monthStart(monthInput: string): string {
  return `${monthInput.slice(0, 7)}-01`;
}

export function currentMonthInput(): string {
  return format(new Date(), "yyyy-MM");
}

/**
 * Format a percentage expressed as basis points.
 * e.g. 3000 → "30%"
 */
export function fmtBasisPoints(bp: number | null | undefined): string {
  const n = (bp ?? 0) / 100;
  return `${Number.isInteger(n) ? n : n.toFixed(2)}%`;
}

export function daysUntil(d: string | Date | null | undefined): number | null {
  if (!d) return null;
  const str = typeof d === "string" ? d : d.toISOString();
  const target = parseISO(str.slice(0, 10));
  const now = new Date();
  const diff = target.getTime() - new Date(now.getFullYear(), now.getMonth(), now.getDate()).getTime();
  return Math.round(diff / 86400000);
}
