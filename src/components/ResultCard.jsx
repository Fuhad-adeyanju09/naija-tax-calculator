import { useState } from "react";
import { formatNaira, formatPercent } from "../utils/taxEngine";

function Divider() {
  return <hr className="border-[#E5E7EB] my-1" />;
}

function Row({ label, value, variant = "neutral" }) {
  const valueClass =
    variant === "deduction"
      ? "text-[#EF4444]"
      : variant === "net"
      ? "font-bold text-[#008751] text-lg"
      : "text-[#111827]";

  return (
    <div className="flex justify-between items-center py-2">
      <span className="text-sm text-[#6B7280]">{label}</span>
      <span className={`text-sm font-medium ${valueClass}`}>{value}</span>
    </div>
  );
}

function SectionLabel({ children }) {
  return (
    <p className="text-xs font-semibold text-[#9CA3AF] uppercase tracking-wide mt-3 mb-1">
      {children}
    </p>
  );
}

export default function ResultCard({ result }) {
  const [isMonthly, setIsMonthly] = useState(true);

  const gross   = isMonthly ? result.monthlyGross        : result.grossAnnual;
  const taxable = isMonthly ? result.taxableIncome / 12  : result.taxableIncome;
  const pension = isMonthly ? result.monthlyPension      : result.pension;
  const nhf     = isMonthly ? result.monthlyNHF          : result.nhf;
  const tax     = isMonthly ? result.monthlyTax          : result.totalTax;
  const net     = isMonthly ? result.monthlyNet          : result.annualNet;

  return (
    <div className="bg-white rounded-2xl p-5 shadow-sm border border-[#E5E7EB]">
      <div className="flex items-center justify-between mb-3">
        <h2 className="text-sm font-semibold text-[#111827]">Your Tax Breakdown</h2>

        <div className="flex rounded-lg overflow-hidden border border-[#E5E7EB] text-xs font-medium">
          <button
            id="toggle-monthly"
            onClick={() => setIsMonthly(true)}
            className={`px-3 py-1.5 transition-colors ${
              isMonthly
                ? "bg-[#008751] text-white"
                : "bg-[#F3F4F6] text-[#6B7280] hover:text-[#111827]"
            }`}
          >
            Monthly
          </button>
          <button
            id="toggle-annual"
            onClick={() => setIsMonthly(false)}
            className={`px-3 py-1.5 transition-colors ${
              !isMonthly
                ? "bg-[#008751] text-white"
                : "bg-[#F3F4F6] text-[#6B7280] hover:text-[#111827]"
            }`}
          >
            Annual
          </button>
        </div>
      </div>

      <SectionLabel>Income</SectionLabel>
      <Row label="Gross Salary"   value={formatNaira(gross)}   />
      <Row label="Taxable Income" value={formatNaira(taxable)} />

      <Divider />

      <SectionLabel>Deductions</SectionLabel>
      <Row label="🟡 Pension (8%)" value={`− ${formatNaira(pension)}`} variant="deduction" />
      <Row label="🟡 NHF (2.5%)"   value={`− ${formatNaira(nhf)}`}     variant="deduction" />
      <Row label="🔴 PAYE Tax"      value={`− ${formatNaira(tax)}`}     variant="deduction" />

      <Divider />

      <SectionLabel>Take-Home</SectionLabel>
      <div className="flex justify-between items-center py-2">
        <span className="text-sm text-[#6B7280]">✅ Net Salary</span>
        <span className="text-lg font-bold text-[#008751]">{formatNaira(net)}</span>
      </div>

      <div className="flex justify-end mt-1">
        <span className="bg-[#FEF3DC] text-[#B45309] rounded-full px-3 py-1 text-xs font-medium">
          Effective rate: {formatPercent(result.effectiveTaxRate)}
        </span>
      </div>

      <div className="bg-[#E8F5EE] rounded-xl p-3 mt-4 flex items-center justify-between">
        <span className="text-xs text-[#008751] font-medium">⚡ Powered by TaxBridge</span>
        <a
          href="https://tally.so"
          target="_blank"
          rel="noreferrer"
          className="text-xs text-[#008751] font-semibold hover:underline"
        >
          Join Waitlist →
        </a>
      </div>
    </div>
  );
}
