import { useState } from "react";
import { calculateVAT, formatNaira } from "../utils/taxEngine";

function ToggleSwitch({ checked, onChange }) {
  return (
    <button
      id="vat-inclusive-toggle"
      role="switch"
      aria-checked={checked}
      onClick={() => onChange(!checked)}
      className={[
        "relative inline-flex h-6 w-11 flex-shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out focus:outline-none focus:ring-2 focus:ring-[#008751] focus:ring-offset-2",
        checked ? "bg-[#008751]" : "bg-[#D1D5DB]",
      ].join(" ")}
    >
      <span
        className={[
          "pointer-events-none inline-block h-5 w-5 transform rounded-full bg-white shadow ring-0 transition duration-200 ease-in-out",
          checked ? "translate-x-5" : "translate-x-0",
        ].join(" ")}
      />
    </button>
  );
}

function Divider() {
  return <hr className="border-[#E5E7EB] my-2" />;
}

export default function VATChecker() {
  const [amount, setAmount] = useState("");
  const [isInclusive, setIsInclusive] = useState(false);

  const handleChange = (e) => {
    const raw = e.target.value.replace(/[^0-9]/g, "");
    const formatted = raw ? Number(raw).toLocaleString("en-NG") : "";
    setAmount(formatted);
  };

  const result = amount
    ? calculateVAT(Number(amount.replace(/,/g, "")), isInclusive)
    : null;

  return (
    <div className="space-y-4">
      <div className="bg-white rounded-2xl p-5 shadow-sm border border-[#E5E7EB]">
        <div className="mb-4">
          <h1 className="text-base font-semibold text-[#111827]">VAT Calculator</h1>
          <p className="text-xs text-[#6B7280] mt-0.5">
            Nigeria VAT rate: 7.5% (Finance Act 2019)
          </p>
        </div>

        <label
          htmlFor="vat-amount"
          className="block text-sm font-semibold text-[#111827] mb-2"
        >
          Amount (₦)
        </label>
        <div className="relative">
          <span className="absolute inset-y-0 left-4 flex items-center text-[#6B7280] text-base pointer-events-none select-none">
            ₦
          </span>
          <input
            id="vat-amount"
            type="text"
            inputMode="numeric"
            value={amount}
            onChange={handleChange}
            placeholder="e.g. 50,000"
            className="w-full pl-8 pr-4 py-4 rounded-xl border border-[#E5E7EB] text-base text-[#111827] placeholder-[#9CA3AF] focus:outline-none focus:ring-2 focus:ring-[#008751] focus:ring-offset-1 transition"
          />
        </div>

        <div className="flex items-center justify-between mt-4 py-3 border-t border-[#E5E7EB]">
          <div>
            <p className="text-sm font-medium text-[#111827]">
              Amount already includes VAT?
            </p>
            <p className="text-xs text-[#6B7280] mt-0.5">
              {isInclusive ? "Price includes VAT" : "Price excludes VAT"}
            </p>
          </div>
          <ToggleSwitch checked={isInclusive} onChange={setIsInclusive} />
        </div>
      </div>

      {result && (
        <div className="bg-white rounded-2xl p-5 shadow-sm border border-[#E5E7EB]">
          <h2 className="text-sm font-semibold text-[#111827] mb-3">
            VAT Breakdown
          </h2>

          {!isInclusive ? (
            <>
              <div className="flex justify-between items-center py-2">
                <span className="text-sm text-[#6B7280]">Base Price</span>
                <span className="text-sm font-medium text-[#111827]">
                  {formatNaira(result.base)}
                </span>
              </div>
              <div className="flex justify-between items-center py-2">
                <span className="text-sm text-[#6B7280]">VAT (7.5%)</span>
                <span className="text-sm font-medium text-[#EF4444]">
                  + {formatNaira(result.vatAmount)}
                </span>
              </div>
              <Divider />
              <div className="flex justify-between items-center py-2">
                <span className="text-sm text-[#6B7280]">Total Price</span>
                <span className="text-lg font-bold text-[#008751]">
                  {formatNaira(result.total)}
                </span>
              </div>
            </>
          ) : (
            <>
              <div className="flex justify-between items-center py-2">
                <span className="text-sm text-[#6B7280]">VAT-Inclusive Price</span>
                <span className="text-sm font-medium text-[#111827]">
                  {formatNaira(result.total)}
                </span>
              </div>
              <div className="flex justify-between items-center py-2">
                <span className="text-sm text-[#6B7280]">VAT Portion</span>
                <span className="text-sm font-medium text-[#EF4444]">
                  − {formatNaira(result.vatAmount)}
                </span>
              </div>
              <Divider />
              <div className="flex justify-between items-center py-2">
                <span className="text-sm text-[#6B7280]">Base Price (ex-VAT)</span>
                <span className="text-lg font-bold text-[#008751]">
                  {formatNaira(result.base)}
                </span>
              </div>
            </>
          )}

          <p className="text-xs text-[#9CA3AF] mt-3">
            VAT is collected by the seller and remitted to FIRS quarterly.
          </p>
        </div>
      )}
    </div>
  );
}
