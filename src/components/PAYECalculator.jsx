import { useState } from "react";
import { Calculator } from "lucide-react";
import { calculatePAYE, formatNaira } from "../utils/taxEngine";
import ResultCard from "./ResultCard";
import TaxBandChart from "./TaxBandChart";

export default function PAYECalculator() {
  const [input, setInput] = useState("");

  const handleChange = (e) => {
    const raw = e.target.value.replace(/[^0-9]/g, "");
    const formatted = raw ? Number(raw).toLocaleString("en-NG") : "";
    setInput(formatted);
  };

  const result = input
    ? calculatePAYE(Number(input.replace(/,/g, "")))
    : null;

  return (
    <div className="space-y-4">
      <div className="bg-white rounded-2xl p-5 shadow-sm border border-[#E5E7EB]">
        <label
          htmlFor="annual-salary"
          className="block text-sm font-semibold text-[#111827] mb-2"
        >
          Annual Gross Salary
        </label>

        <div className="relative">
          <span className="absolute inset-y-0 left-4 flex items-center text-[#6B7280] text-base pointer-events-none select-none">
            ₦
          </span>
          <input
            id="annual-salary"
            type="text"
            inputMode="numeric"
            value={input}
            onChange={handleChange}
            placeholder="e.g. 3,600,000"
            className="w-full pl-8 pr-4 py-4 rounded-xl border border-[#E5E7EB] text-base text-[#111827] placeholder-[#9CA3AF] focus:outline-none focus:ring-2 focus:ring-[#008751] focus:ring-offset-1 transition"
          />
        </div>

        <p className="text-xs text-[#9CA3AF] mt-1">
          Enter your annual gross salary to see your full tax breakdown
        </p>
      </div>

      {!result && (
        <div className="mt-10 text-center">
          <Calculator size={48} className="text-[#E5E7EB] mx-auto mb-3" />
          <p className="text-sm font-medium text-[#9CA3AF]">Enter your salary above</p>
          <p className="text-xs text-[#9CA3AF] mt-1">
            Your full PAYE breakdown will appear here
          </p>
        </div>
      )}

      {result && (
        <>
          <ResultCard result={result} />
          <TaxBandChart bands={result.bandBreakdown} />
        </>
      )}
    </div>
  );
}
