// ─────────────────────────────────────────────
// taxData.js — All Nigerian tax constants
// Source: FIRS, PENCOM, NHF Act
// ─────────────────────────────────────────────

// FIRS Personal Income Tax bands (annual, naira)
export const TAX_BANDS = [
  { limit: 300000,   rate: 0.07,  label: "First ₦300,000"   },
  { limit: 300000,   rate: 0.11,  label: "Next ₦300,000"    },
  { limit: 500000,   rate: 0.15,  label: "Next ₦500,000"    },
  { limit: 500000,   rate: 0.19,  label: "Next ₦500,000"    },
  { limit: 1600000,  rate: 0.21,  label: "Next ₦1,600,000"  },
  { limit: Infinity, rate: 0.24,  label: "Above ₦3,200,000" },
];

// Withholding Tax rates by service type
export const WHT_RATES = [
  { service: "Consulting / Professional Fees", company: "10%", individual: "5%"  },
  { service: "Construction & Building",         company: "5%",  individual: "5%"  },
  { service: "Rent / Lease of Equipment",       company: "10%", individual: "10%" },
  { service: "Dividends",                       company: "10%", individual: "10%" },
  { service: "Interest on Loans",               company: "10%", individual: "10%" },
  { service: "Director Fees",                   company: "10%", individual: "10%" },
  { service: "Technical / Management Fees",     company: "10%", individual: "5%"  },
  { service: "Commission / Brokerage",          company: "10%", individual: "5%"  },
  { service: "Contracts (Supply of Goods)",     company: "5%",  individual: "5%"  },
  { service: "Rent (Land & Buildings)",         company: "10%", individual: "10%" },
];

// VAT — Finance Act 2019
export const VAT_RATE = 0.075;

// Pension — PENCOM (Contributory Pension Scheme)
export const PENSION_EMPLOYEE = 0.08;   // 8% employee
export const PENSION_EMPLOYER = 0.10;   // 10% employer

// NHF — National Housing Fund
export const NHF_RATE = 0.025;          // 2.5%

// CRA — Consolidated Relief Allowance
export const CRA_FLAT    = 200000;       // ₦200,000 flat
export const CRA_PERCENT = 0.20;         // 20% of gross
export const CRA_MIN_PCT = 0.01;         // 1% of gross (minimum base)

// Minimum taxable income (PITA exemption)
export const MIN_TAXABLE = 0;