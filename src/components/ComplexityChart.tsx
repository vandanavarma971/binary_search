import { TrendingUp } from "lucide-react";
import {
  CartesianGrid,
  Legend,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { buildComplexityCurve } from "../algorithms/complexity";

export function ComplexityChart() {
  const data = buildComplexityCurve([1, 4, 8, 16, 32, 64, 128, 256, 512, 1024]);

  return (
    <div className="rounded-2xl border border-slate-200 dark:border-lab-border bg-white dark:bg-lab-surface shadow-sm overflow-hidden">
      <div className="px-4 py-3 border-b border-slate-200 dark:border-lab-border bg-slate-50/70 dark:bg-lab-card/60 flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-slate-600 dark:text-slate-300">
          <TrendingUp className="w-4 h-4 text-cyan-500" />
          Theoretical Comparison Count vs Input Size (n)
        </div>
        <span className="text-[11px] text-slate-500 dark:text-slate-400">
          Exact theoretical worst & average comparison bounds (not wall-clock timing)
        </span>
      </div>

      <div className="p-4 h-72">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={data} margin={{ top: 10, right: 18, left: 0, bottom: 8 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="rgba(148,163,184,0.2)" />
            <XAxis
              dataKey="n"
              tick={{ fontSize: 11, fill: "#94a3b8" }}
              label={{
                value: "Array Size (n)",
                position: "insideBottom",
                offset: -4,
                fontSize: 11,
                fill: "#94a3b8",
              }}
            />
            <YAxis
              tick={{ fontSize: 11, fill: "#94a3b8" }}
              label={{
                value: "Comparisons",
                angle: -90,
                position: "insideLeft",
                fontSize: 11,
                fill: "#94a3b8",
              }}
            />
            <Tooltip
              contentStyle={{
                backgroundColor: "#0f172a",
                borderColor: "#334155",
                borderRadius: "10px",
                fontSize: "12px",
                color: "#f8fafc",
              }}
            />
            <Legend wrapperStyle={{ fontSize: "12px" }} />
            <Line
              type="monotone"
              dataKey="linearWorst"
              name="Linear Worst: O(n)"
              stroke="#f43f5e"
              strokeWidth={2.5}
              dot={{ r: 3 }}
            />
            <Line
              type="monotone"
              dataKey="linearAverage"
              name="Linear Avg: (n+1)/2"
              stroke="#f59e0b"
              strokeWidth={2}
              strokeDasharray="4 4"
              dot={false}
            />
            <Line
              type="monotone"
              dataKey="binaryWorst"
              name="Binary Worst: floor(log2 n)+1"
              stroke="#22c55e"
              strokeWidth={2.5}
              dot={{ r: 3 }}
            />
            <Line
              type="monotone"
              dataKey="binaryAverage"
              name="Binary Avg: O(log n)"
              stroke="#38bdf8"
              strokeWidth={2}
              strokeDasharray="4 4"
              dot={false}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
