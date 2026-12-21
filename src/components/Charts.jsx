import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

const tooltip = {
  borderRadius: 12,
  border: "1px solid #E2E8E4",
  fontSize: 12,
  boxShadow: "0 8px 24px rgba(23,43,36,0.06)",
};

export function EnergyBars({ data, dataKey = "generation", color = "#14532D", unit = "kWh" }) {
  return (
    <div className="h-64 w-full min-w-0">
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={data} barCategoryGap="28%">
          <CartesianGrid vertical={false} stroke="#EEF2F0" />
          <XAxis dataKey="label" tick={{ fill: "#64748B", fontSize: 11 }} axisLine={false} tickLine={false} />
          <YAxis tick={{ fill: "#64748B", fontSize: 11 }} axisLine={false} tickLine={false} width={48} />
          <Tooltip cursor={{ fill: "rgba(20,83,45,0.04)" }} contentStyle={tooltip} formatter={(value) => [`${Number(value).toLocaleString("en-IN")} ${unit}`, ""]} />
          <Bar dataKey={dataKey} fill={color} radius={[8, 8, 0, 0]} />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}

export function EnergyCompare({ data }) {
  return (
    <div className="h-64 w-full min-w-0">
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={data} barGap={2}>
          <CartesianGrid vertical={false} stroke="#EEF2F0" />
          <XAxis dataKey="label" tick={{ fill: "#64748B", fontSize: 11 }} axisLine={false} tickLine={false} />
          <YAxis tick={{ fill: "#64748B", fontSize: 11 }} axisLine={false} tickLine={false} width={48} />
          <Tooltip contentStyle={tooltip} />
          <Bar dataKey="generation" name="Renewable" fill="#14532D" radius={[6, 6, 0, 0]} />
          <Bar dataKey="consumption" name="Consumption" fill="#86EFAC" radius={[6, 6, 0, 0]} />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}

export function EnergyArea({ data, dataKey, color = "#10B981", unit = "" }) {
  return (
    <div className="h-64 w-full min-w-0">
      <ResponsiveContainer width="100%" height="100%">
        <AreaChart data={data}>
          <CartesianGrid vertical={false} stroke="#EEF2F0" />
          <XAxis dataKey="label" tick={{ fill: "#64748B", fontSize: 11 }} axisLine={false} tickLine={false} />
          <YAxis tick={{ fill: "#64748B", fontSize: 11 }} axisLine={false} tickLine={false} width={48} />
          <Tooltip contentStyle={tooltip} formatter={(value) => [`${Number(value).toLocaleString("en-IN")} ${unit}`, ""]} />
          <Area type="monotone" dataKey={dataKey} stroke={color} fill={color} fillOpacity={0.16} strokeWidth={2.4} />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
}
