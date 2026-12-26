// Indicative gold value: weight (g) x 24K rate per gram x (karat / 24).
export const PURITIES = [
  { karat: 24, label: "24K", note: "99.9% pure" },
  { karat: 22, label: "22K", note: "91.6% pure" },
  { karat: 18, label: "18K", note: "75% pure" },
  { karat: 14, label: "14K", note: "58.3% pure" },
] as const;

export function estimateGoldValue(weightGrams: number, karat: number, ratePerGram24k: number): number {
  if (!Number.isFinite(weightGrams) || !Number.isFinite(ratePerGram24k) || !Number.isFinite(karat)) return 0;
  if (weightGrams <= 0 || ratePerGram24k <= 0 || karat <= 0 || karat > 24) return 0;
  return Math.round(weightGrams * ratePerGram24k * (karat / 24));
}

export function formatINR(value: number): string {
  return new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR", maximumFractionDigits: 0 }).format(value);
}

/** Service fee charged on the indicative gold value (owner's rule: 1%). */
export const SERVICE_FEE_RATE = 0.01;

export function applyServiceFee(goldValue: number): { fee: number; net: number } {
  if (!Number.isFinite(goldValue) || goldValue <= 0) return { fee: 0, net: 0 };
  const fee = Math.round(goldValue * SERVICE_FEE_RATE);
  return { fee, net: goldValue - fee };
}
