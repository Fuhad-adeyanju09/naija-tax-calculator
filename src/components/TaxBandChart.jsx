import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  Cell,
} from "recharts";
import { formatNaira } from "../utils/taxEngine";

const BAND_COLORS = [
  "#A8D5B5",
  "#6BBF8A",
  "#3DAA6A",
  "#008751",
  "#006B40",
  "#004D2D",
];

function CustomTooltip({ active, payload }) {
  if (!active || !payload?.length) return null;
  const { name, tax, taxable, rate } = payload[0].payload;
  return (
    <div className="bg-white rounded-xl shadow-md p-3 text-xs border border-[#E5E7EB]">
      <p className="font-semibold text-[#111827] mb-1">{name}</p>
      <p className="text-[#6B7280]">Rate: <span className="font-medium text-[#008751]">{rate}</span></p>
      <p className="text-[#6B7280]">Taxable: <span className="font-medium text-[#111827]">{formatNaira(taxable)}</span></p>
      <p className="text-[#6B7280]">Tax: <span className="font-medium text-[#EF4444]">{formatNaira(tax)}</span></p>
    </div>
  );
}

export default function TaxBandChart({ bands }) {
  const data = bands
    .filter((b) => b.taxable > 0)
    .map((b) => ({
      name:    b.label,
      tax:     Math.round(b.tax),
      taxable: Math.round(b.taxable),
      rate:    b.rateLabel,
    }));

  if (!data.length) return null;

  return (
    <div className="bg-white rounded-2xl p-5 shadow-sm border border-[#E5E7EB]">
      <h2 className="text-sm font-semibold text-[#111827] mb-4">
        How Your Income Is Taxed
      </h2>

      <ResponsiveContainer width="100%" height={220}>
        <BarChart
          layout="vertical"
          data={data}
          margin={{ top: 0, right: 16, bottom: 0, left: 0 }}
        >
          <XAxis type="number" hide />
          <YAxis
            type="category"
            dataKey="name"
            width={130}
            tick={{ fontSize: 11, fill: "#6B7280" }}
            axisLine={false}
            tickLine={false}
          />
          <Tooltip content={<CustomTooltip />} cursor={{ fill: "rgba(0,135,81,0.06)" }} />
          <Bar dataKey="tax" radius={[0, 6, 6, 0]} maxBarSize={28}>
            {data.map((_, index) => (
              <Cell
                key={`cell-${index}`}
                fill={BAND_COLORS[index % BAND_COLORS.length]}
              />
            ))}
          </Bar>
        </BarChart>
      </ResponsiveContainer>

      <p className="text-xs text-[#9CA3AF] text-center mt-2">
        Annual tax per income band (progressive rates 7%–24%)
      </p>
    </div>
  );
}
