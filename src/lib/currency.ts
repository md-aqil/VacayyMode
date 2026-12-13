import type { CurrencyCode } from "@/types/storefront";

export interface CurrencyConfig {
  code: CurrencyCode;
  symbol: string;
  label: string;
  factor: number;
}

export const CURRENCIES: Record<CurrencyCode, CurrencyConfig> = {
  THB: { code: "THB", symbol: "THB ", label: "THB ฿", factor: 1 },
  USD: { code: "USD", symbol: "USD $", label: "USD $", factor: 0.029 },
  EUR: { code: "EUR", symbol: "EUR €", label: "EUR €", factor: 0.027 },
  GBP: { code: "GBP", symbol: "GBP £", label: "GBP £", factor: 0.023 },
  CHF: { code: "CHF", symbol: "CHF ", label: "CHF Fr", factor: 0.026 },
  AUD: { code: "AUD", symbol: "AUD A$", label: "AUD A$", factor: 0.044 },
};

export function convertFromThb(amountThb: number, currency: CurrencyCode): number {
  const cfg = CURRENCIES[currency] ?? CURRENCIES.THB;
  return Math.round(amountThb * cfg.factor);
}

export function formatMoney(
  amountThb: number,
  currency: CurrencyCode,
  options?: { compactSymbol?: boolean; decimals?: boolean }
): string {
  const cfg = CURRENCIES[currency] ?? CURRENCIES.THB;
  const converted = options?.decimals
    ? Number((amountThb * cfg.factor).toFixed(2))
    : Math.round(amountThb * cfg.factor);

  const formattedNum = converted.toLocaleString("en-US", {
    minimumFractionDigits: options?.decimals ? 2 : 0,
    maximumFractionDigits: options?.decimals ? 2 : 0,
  });

  if (options?.compactSymbol && currency === "THB") {
    return `฿${formattedNum}`;
  }
  return `${cfg.symbol}${formattedNum}`;
}
