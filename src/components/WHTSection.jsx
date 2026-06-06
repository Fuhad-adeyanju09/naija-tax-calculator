import { useState } from "react";
import { WHT_RATES } from "../constants/taxData";
import { calculateWHT, formatNaira } from "../utils/taxEngine";

function Divider() {
  return <hr className="border-[#E5E7EB] my-2" />;
}

function WHTCalculator() {
  const [invoice, setInvoice] = useState("");
  const [whtRate, setWhtRate] = useState(0.05);

  const handleChange = (e) => {
    const raw = e.target.value.replace(/[^0-9]/g, "");
    const formatted = raw ? Number(raw).toLocaleString("en-NG") : "";
    setInvoice(formatted);
  };

  const result = invoice
    ? calculateWHT(Number(invoice.replace(/,/g, "")), whtRate)
    : null;

  return (
    <div className="bg-white rounded-2xl p-5 shadow-sm border border-[#E5E7EB]">
      <div className="mb-4">
        <h1 className="text-base font-semibold text-[#111827]">WHT Calculator</h1>
        <p className="text-xs text-[#6B7280] mt-0.5">
          Calculate deductions on your invoice
        </p>
      </div>

      <label
        htmlFor="wht-invoice"
        className="block text-sm font-semibold text-[#111827] mb-2"
      >
        Invoice Amount (₦)
      </label>
      <div className="relative mb-4">
        <span className="absolute inset-y-0 left-4 flex items-center text-[#6B7280] text-base pointer-events-none select-none">
          ₦
        </span>
        <input
          id="wht-invoice"
          type="text"
          inputMode="numeric"
          value={invoice}
          onChange={handleChange}
          placeholder="e.g. 500,000"
          className="w-full pl-8 pr-4 py-4 rounded-xl border border-[#E5E7EB] text-base text-[#111827] placeholder-[#9CA3AF] focus:outline-none focus:ring-2 focus:ring-[#008751] focus:ring-offset-1 transition"
        />
      </div>

      <label
        htmlFor="wht-rate"
        className="block text-sm font-semibold text-[#111827] mb-2"
      >
        WHT Rate
      </label>
      <select
        id="wht-rate"
        value={whtRate}
        onChange={(e) => setWhtRate(Number(e.target.value))}
        className="w-full px-4 py-3.5 rounded-xl border border-[#E5E7EB] text-sm text-[#111827] bg-white focus:outline-none focus:ring-2 focus:ring-[#008751] focus:ring-offset-1 transition appearance-none cursor-pointer"
        style={{
          backgroundImage: "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='16' height='16' viewBox='0 0 24 24' fill='none' stroke='%236B7280' stroke-width='2'%3E%3Cpolyline points='6 9 12 15 18 9'/%3E%3C/svg%3E\")",
          backgroundRepeat: "no-repeat",
          backgroundPosition: "right 1rem center",
        }}
      >
        <option value={0.05}>5% — Standard rate</option>
        <option value={0.10}>10% — Higher rate</option>
      </select>

      {result && (
        <div className="mt-4">
          <div className="bg-[#F9FAFB] rounded-xl p-4">
            <div className="flex justify-between items-center py-2">
              <span className="text-sm text-[#6B7280]">Invoice Amount</span>
              <span className="text-sm font-medium text-[#111827]">
                {formatNaira(result.invoiceAmount)}
              </span>
            </div>
            <div className="flex justify-between items-center py-2">
              <span className="text-sm text-[#6B7280]">
                WHT Deducted ({Math.round(whtRate * 100)}%)
              </span>
              <span className="text-sm font-medium text-[#EF4444]">
                − {formatNaira(result.whtDeducted)}
              </span>
            </div>
            <Divider />
            <div className="flex justify-between items-center py-2">
              <span className="text-sm text-[#6B7280]">You Receive</span>
              <span className="text-lg font-bold text-[#008751]">
                {formatNaira(result.amountPaid)}
              </span>
            </div>
          </div>

          <div className="bg-[#E8F5EE] rounded-xl p-3 mt-3">
            <p className="text-xs text-[#008751] leading-relaxed">
              💡 To receive exactly{" "}
              <span className="font-semibold">{formatNaira(result.invoiceAmount)}</span>,
              quote{" "}
              <span className="font-semibold">
                {formatNaira(Math.round(result.quoteToReceive(result.invoiceAmount)))}
              </span>{" "}
              on your invoice.
            </p>
          </div>
        </div>
      )}
    </div>
  );
}

function WHTRateTable() {
  return (
    <div className="bg-white rounded-2xl shadow-sm border border-[#E5E7EB] overflow-hidden">
      <div className="p-5 pb-3">
        <h2 className="text-sm font-semibold text-[#111827]">WHT Rate Reference</h2>
        <p className="text-xs text-[#6B7280] mt-0.5">Rates set by FIRS</p>
      </div>

      <div className="mx-5 mb-3 bg-[#FEF3DC] rounded-xl p-3">
        <p className="text-xs text-[#92400E] leading-relaxed">
          WHT is deducted at source by the paying party and remitted to FIRS on
          your behalf. You can use it as a tax credit.
        </p>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-sm divide-y divide-[#E5E7EB]">
          <thead>
            <tr className="bg-[#008751] text-white">
              <th className="py-3 px-4 text-left font-semibold text-xs">Service</th>
              <th className="py-3 px-4 text-center font-semibold text-xs">Company</th>
              <th className="py-3 px-4 text-center font-semibold text-xs">Individual</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#E5E7EB]">
            {WHT_RATES.map((row, i) => (
              <tr key={row.service} className={i % 2 === 0 ? "bg-white" : "bg-[#F9FAFB]"}>
                <td className="py-3 px-4 text-[#111827] font-medium text-xs leading-snug">
                  {row.service}
                </td>
                <td className="py-3 px-4 text-center font-mono text-[#008751] text-xs font-semibold">
                  {row.company}
                </td>
                <td className="py-3 px-4 text-center font-mono text-[#008751] text-xs font-semibold">
                  {row.individual}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default function WHTSection() {
  return (
    <div className="space-y-4">
      <WHTCalculator />
      <WHTRateTable />
    </div>
  );
}
