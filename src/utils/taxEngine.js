// ─────────────────────────────────────────────
// taxEngine.js — Pure calculation functions
// NO side effects. NO imports from React.
// Every function returns null for invalid input.
// ─────────────────────────────────────────────

import {
  TAX_BANDS,
  PENSION_EMPLOYEE,
  NHF_RATE,
  VAT_RATE,
  CRA_FLAT,
  CRA_PERCENT,
  CRA_MIN_PCT,
} from "../constants/taxData";

// ── Utility ──────────────────────────────────

/**
 * Format a number as Nigerian Naira
 * e.g. 1234567 → "₦1,234,567"
 */
export function formatNaira(amount) {
  return new Intl.NumberFormat("en-NG", {
    style:                 "currency",
    currency:              "NGN",
    maximumFractionDigits: 0,
  }).format(amount);
}

/**
 * Format a decimal as a percentage string
 * e.g. 0.1423 → "14.23%"
 */
export function formatPercent(rate) {
  return (rate * 100).toFixed(2) + "%";
}

// ── PAYE Calculator ───────────────────────────

/**
 * Calculate full PAYE breakdown from annual gross salary
 *
 * @param {number} grossAnnual — Annual gross salary in Naira
 * @returns {object|null} — Full breakdown, or null if input invalid
 *
 * Formula order (PITA):
 *  1. Gross Annual Salary
 *  2. Deduct: Employee Pension (8%), NHF (2.5%)
 *  3. Compute CRA: max(₦200k, 1% of gross) + 20% of gross
 *  4. Taxable Income = Gross - Pension - NHF - CRA
 *  5. Apply progressive bands to taxable income
 *  6. Net = Gross - Tax - Pension - NHF
 */
export function calculatePAYE(grossAnnual) {
  if (!grossAnnual || grossAnnual <= 0) return null;

  // Step 1 — Statutory deductions
  const pension = grossAnnual * PENSION_EMPLOYEE;  // 8%
  const nhf     = grossAnnual * NHF_RATE;           // 2.5%

  // Step 2 — Consolidated Relief Allowance (CRA)
  const craBase    = Math.max(CRA_FLAT, grossAnnual * CRA_MIN_PCT);
  const craPercent = grossAnnual * CRA_PERCENT;
  const cra        = craBase + craPercent;

  // Step 3 — Taxable income
  const taxableIncome = Math.max(
    0,
    grossAnnual - pension - nhf - cra
  );

  // Step 4 — Apply FIRS progressive bands
  let remainingIncome = taxableIncome;
  let totalTax        = 0;
  const bandBreakdown = [];

  for (const band of TAX_BANDS) {
    if (remainingIncome <= 0) break;

    const taxableInBand = Math.min(remainingIncome, band.limit);
    const taxInBand     = taxableInBand * band.rate;

    if (taxableInBand > 0) {
      bandBreakdown.push({
        label:      band.label,
        rate:       band.rate,
        rateLabel:  formatPercent(band.rate),
        taxable:    taxableInBand,
        tax:        taxInBand,
      });
    }

    totalTax        += taxInBand;
    remainingIncome -= taxableInBand;
  }

  // Step 5 — Final figures
  const annualNet        = grossAnnual - totalTax - pension - nhf;
  const effectiveTaxRate = totalTax / grossAnnual;

  return {
    // Annual figures
    grossAnnual,
    taxableIncome,
    cra,
    pension,
    nhf,
    totalTax,
    annualNet,
    effectiveTaxRate,

    // Monthly figures (divide by 12)
    monthlyGross:   grossAnnual   / 12,
    monthlyTax:     totalTax      / 12,
    monthlyPension: pension       / 12,
    monthlyNHF:     nhf           / 12,
    monthlyCRA:     cra           / 12,
    monthlyNet:     annualNet     / 12,

    // Band breakdown for chart
    bandBreakdown,
  };
}

// ── VAT Calculator ────────────────────────────

/**
 * Calculate VAT (Finance Act 2019 — 7.5%)
 *
 * @param {number}  amount      — Price in Naira
 * @param {boolean} isInclusive — true if amount already includes VAT
 * @returns {object|null}
 */
export function calculateVAT(amount, isInclusive = false) {
  if (!amount || amount <= 0) return null;

  if (isInclusive) {
    // Back-calculate: base = amount ÷ 1.075
    const base      = amount / (1 + VAT_RATE);
    const vatAmount = amount - base;
    return { base, vatAmount, total: amount, isInclusive };
  }

  // Forward-calculate: total = amount × 1.075
  const vatAmount = amount * VAT_RATE;
  return {
    base:       amount,
    vatAmount,
    total:      amount + vatAmount,
    isInclusive,
  };
}

// ── Freelancer WHT Helper ─────────────────────

/**
 * How much will a client withhold from your invoice?
 *
 * @param {number}  invoiceAmount — Your invoice total
 * @param {number}  whtRate       — WHT rate as decimal (e.g. 0.05)
 * @returns {object}
 */
export function calculateWHT(invoiceAmount, whtRate) {
  if (!invoiceAmount || invoiceAmount <= 0) return null;
  if (whtRate == null || whtRate < 0)       return null;

  const whtDeducted = invoiceAmount * whtRate;
  const amountPaid  = invoiceAmount - whtDeducted;

  return {
    invoiceAmount,
    whtRate,
    whtDeducted,
    amountPaid,
    // What to quote to still receive a target net amount
    quoteToReceive(targetNet) {
      return targetNet / (1 - whtRate);
    },
  };
}