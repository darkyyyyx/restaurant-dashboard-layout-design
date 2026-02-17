import { useState } from "react";
import {
  ShoppingBag, TrendingUp, TrendingDown, DollarSign, ArrowUpRight, ArrowDownRight,
  ChevronDown, Calendar, Package, Utensils, Truck, ShoppingCart, Download, Eye, X,
  Clock, CheckCircle2, XCircle, BarChart3, Filter,
} from "lucide-react";
import {
  BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, LineChart, Line,
  PieChart, Pie, Cell, AreaChart, Area, Legend,
} from "recharts";
import { Header } from "@/components/Header";
import { CircularProgress } from "@/components/CircularProgress";
import { cn } from "@/utils/cn";

interface MonthlyData {
  month: string; shortMonth: string; year: number; totalOrders: number; revenue: number;
  avgOrderValue: number; dineIn: number; takeaway: number; delivery: number;
  completed: number; cancelled: number; newCustomers: number; returningCustomers: number;
  peakDay: string; peakOrders: number; growth: number;
}

const monthlyData: MonthlyData[] = [
  { month: "January", shortMonth: "Jan", year: 2024, totalOrders: 1024, revenue: 22480, avgOrderValue: 21.95, dineIn: 450, takeaway: 310, delivery: 264, completed: 986, cancelled: 38, newCustomers: 120, returningCustomers: 310, peakDay: "Saturday", peakOrders: 62, growth: -2.1 },
  { month: "February", shortMonth: "Feb", year: 2024, totalOrders: 978, revenue: 21560, avgOrderValue: 22.04, dineIn: 420, takeaway: 290, delivery: 268, completed: 942, cancelled: 36, newCustomers: 98, returningCustomers: 295, peakDay: "Friday", peakOrders: 58, growth: -4.5 },
  { month: "March", shortMonth: "Mar", year: 2024, totalOrders: 1156, revenue: 25890, avgOrderValue: 22.4, dineIn: 510, takeaway: 340, delivery: 306, completed: 1118, cancelled: 38, newCustomers: 142, returningCustomers: 360, peakDay: "Saturday", peakOrders: 68, growth: 18.2 },
  { month: "April", shortMonth: "Apr", year: 2024, totalOrders: 1230, revenue: 28290, avgOrderValue: 23.0, dineIn: 540, takeaway: 360, delivery: 330, completed: 1192, cancelled: 38, newCustomers: 155, returningCustomers: 380, peakDay: "Saturday", peakOrders: 72, growth: 6.4 },
  { month: "May", shortMonth: "May", year: 2024, totalOrders: 1345, revenue: 31540, avgOrderValue: 23.45, dineIn: 590, takeaway: 395, delivery: 360, completed: 1304, cancelled: 41, newCustomers: 178, returningCustomers: 412, peakDay: "Saturday", peakOrders: 78, growth: 9.3 },
  { month: "June", shortMonth: "Jun", year: 2024, totalOrders: 1420, revenue: 34080, avgOrderValue: 24.0, dineIn: 625, takeaway: 410, delivery: 385, completed: 1378, cancelled: 42, newCustomers: 192, returningCustomers: 435, peakDay: "Friday", peakOrders: 82, growth: 5.6 },
  { month: "July", shortMonth: "Jul", year: 2024, totalOrders: 1510, revenue: 37750, avgOrderValue: 25.0, dineIn: 660, takeaway: 440, delivery: 410, completed: 1465, cancelled: 45, newCustomers: 210, returningCustomers: 460, peakDay: "Saturday", peakOrders: 88, growth: 6.3 },
  { month: "August", shortMonth: "Aug", year: 2024, totalOrders: 1480, revenue: 36260, avgOrderValue: 24.5, dineIn: 645, takeaway: 430, delivery: 405, completed: 1436, cancelled: 44, newCustomers: 198, returningCustomers: 448, peakDay: "Saturday", peakOrders: 85, growth: -2.0 },
  { month: "September", shortMonth: "Sep", year: 2024, totalOrders: 1380, revenue: 33810, avgOrderValue: 24.5, dineIn: 600, takeaway: 400, delivery: 380, completed: 1339, cancelled: 41, newCustomers: 175, returningCustomers: 420, peakDay: "Friday", peakOrders: 80, growth: -6.8 },
  { month: "October", shortMonth: "Oct", year: 2024, totalOrders: 1455, revenue: 36375, avgOrderValue: 25.0, dineIn: 635, takeaway: 420, delivery: 400, completed: 1412, cancelled: 43, newCustomers: 188, returningCustomers: 440, peakDay: "Saturday", peakOrders: 84, growth: 5.4 },
  { month: "November", shortMonth: "Nov", year: 2024, totalOrders: 1520, revenue: 39520, avgOrderValue: 26.0, dineIn: 670, takeaway: 445, delivery: 405, completed: 1476, cancelled: 44, newCustomers: 205, returningCustomers: 462, peakDay: "Saturday", peakOrders: 90, growth: 4.5 },
  { month: "December", shortMonth: "Dec", year: 2024, totalOrders: 1690, revenue: 45630, avgOrderValue: 27.0, dineIn: 740, takeaway: 490, delivery: 460, completed: 1642, cancelled: 48, newCustomers: 240, returningCustomers: 510, peakDay: "Saturday", peakOrders: 98, growth: 11.2 },
];

type ViewMode = "chart" | "table";
type ChartType = "bar" | "line" | "area";
const pieColors = ["#e07a3a", "#6366f1", "#a855f7"];

const tooltipStyle = {
  contentStyle: { background: "#1a1d2b", border: "1px solid rgba(255,255,255,0.06)", borderRadius: "14px", boxShadow: "0 8px 32px rgba(0,0,0,0.5)", color: "#e8e9ed", fontSize: "12px" },
  labelStyle: { color: "#8b8fa3" },
};

export function TotalOrders() {
  const [selectedYear, setSelectedYear] = useState(2024);
  const [viewMode, setViewMode] = useState<ViewMode>("chart");
  const [chartType, setChartType] = useState<ChartType>("bar");
  const [selectedMonth, setSelectedMonth] = useState<MonthlyData | null>(null);

  const filteredData = monthlyData.filter((d) => d.year === selectedYear);
  const totalYearOrders = filteredData.reduce((s, d) => s + d.totalOrders, 0);
  const totalYearRevenue = filteredData.reduce((s, d) => s + d.revenue, 0);
  const avgMonthlyOrders = Math.round(totalYearOrders / filteredData.length);
  const totalCancelled = filteredData.reduce((s, d) => s + d.cancelled, 0);
  const cancellationRate = ((totalCancelled / totalYearOrders) * 100).toFixed(1);
  const bestMonth = filteredData.reduce((best, d) => d.totalOrders > best.totalOrders ? d : best);
  const avgOrderValue = filteredData.reduce((s, d) => s + d.avgOrderValue, 0) / filteredData.length;

  const yearlyDineIn = filteredData.reduce((s, d) => s + d.dineIn, 0);
  const yearlyTakeaway = filteredData.reduce((s, d) => s + d.takeaway, 0);
  const yearlyDelivery = filteredData.reduce((s, d) => s + d.delivery, 0);
  const orderTypePie = [
    { name: "Dine-in", value: yearlyDineIn },
    { name: "Takeaway", value: yearlyTakeaway },
    { name: "Delivery", value: yearlyDelivery },
  ];

  const chartData = filteredData.map((d) => ({
    name: d.shortMonth, "Total Orders": d.totalOrders, "Dine-in": d.dineIn,
    Takeaway: d.takeaway, Delivery: d.delivery, Revenue: d.revenue,
  }));

  const growthData = filteredData.map((d) => ({ name: d.shortMonth, growth: d.growth }));
  const customerMixData = filteredData.map((d) => ({ name: d.shortMonth, "New": d.newCustomers, "Returning": d.returningCustomers }));

  return (
    <div className="min-h-screen">
      <Header title="Total Orders" subtitle="Complete monthly breakdown of all restaurant orders." />

      <div className="px-8 pb-8 space-y-6">
        {/* Controls */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="relative">
              <Calendar size={12} className="absolute left-3 top-1/2 -translate-y-1/2 text-text-muted" />
              <select value={selectedYear} onChange={(e) => setSelectedYear(Number(e.target.value))}
                className="h-9 appearance-none rounded-full border border-border-subtle bg-surface pl-8 pr-8 text-xs font-medium text-text-primary outline-none cursor-pointer">
                <option value={2024}>2024</option><option value={2023}>2023</option>
              </select>
              <ChevronDown size={12} className="absolute right-3 top-1/2 -translate-y-1/2 text-text-muted pointer-events-none" />
            </div>
            <div className="flex items-center rounded-full bg-surface border border-border-subtle p-0.5">
              <button onClick={() => setViewMode("chart")} className={cn("flex items-center gap-1 px-3 py-1.5 rounded-full text-[11px] font-medium transition-all", viewMode === "chart" ? "bg-accent text-white" : "text-text-muted hover:text-text-secondary")}><BarChart3 size={12} />Charts</button>
              <button onClick={() => setViewMode("table")} className={cn("flex items-center gap-1 px-3 py-1.5 rounded-full text-[11px] font-medium transition-all", viewMode === "table" ? "bg-accent text-white" : "text-text-muted hover:text-text-secondary")}><Filter size={12} />Table</button>
            </div>
          </div>
          <button className="flex items-center gap-1.5 h-9 rounded-full border border-border-subtle bg-surface px-4 text-xs font-medium text-text-muted hover:border-accent/20 hover:text-accent transition-colors"><Download size={12} />Export</button>
        </div>

        {/* Summary Cards with circular dials */}
        <div className="grid grid-cols-2 sm:grid-cols-3 xl:grid-cols-6 gap-4">
          {[
            { icon: <ShoppingBag size={14} />, value: totalYearOrders.toLocaleString(), label: `Total (${selectedYear})`, color: "#e07a3a", pct: 82 },
            { icon: <DollarSign size={14} />, value: `$${totalYearRevenue.toLocaleString()}`, label: "Revenue", color: "#10b981", pct: 75 },
            { icon: <Package size={14} />, value: avgMonthlyOrders.toLocaleString(), label: "Avg Monthly", color: "#6366f1", pct: 60 },
            { icon: <ShoppingCart size={14} />, value: `$${avgOrderValue.toFixed(2)}`, label: "Avg Value", color: "#a855f7", pct: 55 },
            { icon: <TrendingUp size={14} />, value: bestMonth.shortMonth, label: `Best (${bestMonth.totalOrders.toLocaleString()})`, color: "#f59e0b", pct: 95 },
            { icon: <XCircle size={14} />, value: `${cancellationRate}%`, label: "Cancel Rate", color: "#ef4444", pct: parseFloat(cancellationRate) },
          ].map((s) => (
            <div key={s.label} className="panel p-4 surface-gradient text-center">
              <CircularProgress value={s.pct} size={52} strokeWidth={3} color={s.color} />
              <p className="text-sm font-bold text-text-primary mt-2">{s.value}</p>
              <p className="text-[9px] text-text-muted mt-0.5">{s.label}</p>
            </div>
          ))}
        </div>

        {viewMode === "chart" ? (
          <>
            <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
              {/* Main chart */}
              <div className="xl:col-span-2 panel p-6 surface-gradient">
                <div className="flex items-center justify-between mb-6">
                  <div>
                    <h3 className="text-base font-semibold text-text-primary">Monthly Order Trends</h3>
                    <p className="text-xs text-text-muted mt-0.5">Orders by channel breakdown</p>
                  </div>
                  <div className="flex gap-0.5 rounded-full bg-surface border border-border-subtle p-0.5">
                    {(["bar", "line", "area"] as ChartType[]).map((t) => (
                      <button key={t} onClick={() => setChartType(t)} className={cn("px-2.5 py-1 rounded-full text-[10px] font-medium transition-all capitalize", chartType === t ? "bg-accent text-white" : "text-text-muted hover:text-text-secondary")}>{t}</button>
                    ))}
                  </div>
                </div>
                <ResponsiveContainer width="100%" height={300}>
                  {chartType === "bar" ? (
                    <BarChart data={chartData}>
                      <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fontSize: 10, fill: "#555871" }} />
                      <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 10, fill: "#555871" }} />
                      <Tooltip {...tooltipStyle} />
                      <Legend iconType="circle" wrapperStyle={{ fontSize: "10px", color: "#8b8fa3" }} />
                      <Bar dataKey="Dine-in" stackId="o" fill="#e07a3a" radius={[0,0,0,0]} />
                      <Bar dataKey="Takeaway" stackId="o" fill="#6366f1" />
                      <Bar dataKey="Delivery" stackId="o" fill="#a855f7" radius={[3,3,0,0]} />
                    </BarChart>
                  ) : chartType === "line" ? (
                    <LineChart data={chartData}>
                      <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fontSize: 10, fill: "#555871" }} />
                      <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 10, fill: "#555871" }} />
                      <Tooltip {...tooltipStyle} />
                      <Legend iconType="circle" wrapperStyle={{ fontSize: "10px", color: "#8b8fa3" }} />
                      <Line type="monotone" dataKey="Total Orders" stroke="#e07a3a" strokeWidth={2.5} dot={{ fill: "#e07a3a", r: 4 }} />
                      <Line type="monotone" dataKey="Dine-in" stroke="#e07a3a" strokeWidth={1.5} strokeDasharray="5 5" dot={false} />
                      <Line type="monotone" dataKey="Takeaway" stroke="#6366f1" strokeWidth={1.5} strokeDasharray="5 5" dot={false} />
                      <Line type="monotone" dataKey="Delivery" stroke="#a855f7" strokeWidth={1.5} strokeDasharray="5 5" dot={false} />
                    </LineChart>
                  ) : (
                    <AreaChart data={chartData}>
                      <defs>
                        <linearGradient id="dG" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#e07a3a" stopOpacity={0.3} /><stop offset="100%" stopColor="#e07a3a" stopOpacity={0} /></linearGradient>
                        <linearGradient id="tG" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#6366f1" stopOpacity={0.3} /><stop offset="100%" stopColor="#6366f1" stopOpacity={0} /></linearGradient>
                        <linearGradient id="dlG" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#a855f7" stopOpacity={0.3} /><stop offset="100%" stopColor="#a855f7" stopOpacity={0} /></linearGradient>
                      </defs>
                      <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fontSize: 10, fill: "#555871" }} />
                      <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 10, fill: "#555871" }} />
                      <Tooltip {...tooltipStyle} />
                      <Legend iconType="circle" wrapperStyle={{ fontSize: "10px", color: "#8b8fa3" }} />
                      <Area type="monotone" dataKey="Dine-in" stroke="#e07a3a" strokeWidth={1.5} fill="url(#dG)" />
                      <Area type="monotone" dataKey="Takeaway" stroke="#6366f1" strokeWidth={1.5} fill="url(#tG)" />
                      <Area type="monotone" dataKey="Delivery" stroke="#a855f7" strokeWidth={1.5} fill="url(#dlG)" />
                    </AreaChart>
                  )}
                </ResponsiveContainer>
              </div>

              {/* Pie + Growth */}
              <div className="space-y-6">
                <div className="panel p-6 surface-gradient">
                  <h3 className="text-sm font-semibold text-text-primary mb-5">Order Type Split</h3>
                  <ResponsiveContainer width="100%" height={160}>
                    <PieChart>
                      <Pie data={orderTypePie} cx="50%" cy="50%" innerRadius={42} outerRadius={68} dataKey="value" paddingAngle={4} strokeWidth={0}>
                        {orderTypePie.map((_, i) => <Cell key={i} fill={pieColors[i]} />)}
                      </Pie>
                      <Tooltip {...tooltipStyle} />
                    </PieChart>
                  </ResponsiveContainer>
                  <div className="space-y-2 mt-2">
                    {[
                      { name: "Dine-in", val: yearlyDineIn, color: "#e07a3a", icon: <Utensils size={10} /> },
                      { name: "Takeaway", val: yearlyTakeaway, color: "#6366f1", icon: <ShoppingBag size={10} /> },
                      { name: "Delivery", val: yearlyDelivery, color: "#a855f7", icon: <Truck size={10} /> },
                    ].map((item) => (
                      <div key={item.name} className="flex items-center justify-between text-xs">
                        <span className="flex items-center gap-2 text-text-secondary"><span className="h-2 w-2 rounded-full" style={{ background: item.color }} />{item.icon}{item.name}</span>
                        <span className="font-bold text-text-primary">{item.val.toLocaleString()} <span className="text-text-muted font-normal">({((item.val / totalYearOrders) * 100).toFixed(1)}%)</span></span>
                      </div>
                    ))}
                  </div>
                </div>
                <div className="panel p-6 surface-gradient">
                  <h3 className="text-sm font-semibold text-text-primary mb-1">Monthly Growth</h3>
                  <p className="text-[10px] text-text-muted mb-4">MoM % change</p>
                  <ResponsiveContainer width="100%" height={110}>
                    <BarChart data={growthData}>
                      <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fontSize: 9, fill: "#555871" }} />
                      <Tooltip {...tooltipStyle} formatter={(v: number | undefined) => [`${(v ?? 0) > 0 ? "+" : ""}${v ?? 0}%`, "Growth"]} />
                      <Bar dataKey="growth" radius={[3,3,0,0]}>{growthData.map((e, i) => <Cell key={i} fill={e.growth >= 0 ? "#10b981" : "#ef4444"} />)}</Bar>
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </div>
            </div>

            {/* Revenue + Customer Mix */}
            <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
              <div className="panel p-6 surface-gradient">
                <h3 className="text-base font-semibold text-text-primary mb-1">Revenue by Month</h3>
                <p className="text-xs text-text-muted mb-5">Monthly revenue trend</p>
                <ResponsiveContainer width="100%" height={240}>
                  <AreaChart data={chartData}>
                    <defs><linearGradient id="rG2" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#10b981" stopOpacity={0.2} /><stop offset="100%" stopColor="#10b981" stopOpacity={0} /></linearGradient></defs>
                    <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fontSize: 10, fill: "#555871" }} />
                    <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 10, fill: "#555871" }} tickFormatter={(v) => `$${(v / 1000).toFixed(0)}k`} />
                    <Tooltip {...tooltipStyle} formatter={(v: number | undefined) => [`$${(v ?? 0).toLocaleString()}`, "Revenue"]} />
                    <Area type="monotone" dataKey="Revenue" stroke="#10b981" strokeWidth={2.5} fill="url(#rG2)" />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
              <div className="panel p-6 surface-gradient">
                <h3 className="text-base font-semibold text-text-primary mb-1">Customer Mix</h3>
                <p className="text-xs text-text-muted mb-5">New vs returning each month</p>
                <ResponsiveContainer width="100%" height={240}>
                  <BarChart data={customerMixData}>
                    <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fontSize: 10, fill: "#555871" }} />
                    <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 10, fill: "#555871" }} />
                    <Tooltip {...tooltipStyle} />
                    <Legend iconType="circle" wrapperStyle={{ fontSize: "10px", color: "#8b8fa3" }} />
                    <Bar dataKey="New" fill="#6366f1" radius={[3,3,0,0]} />
                    <Bar dataKey="Returning" fill="#e07a3a" radius={[3,3,0,0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>

            {/* Monthly Cards */}
            <div>
              <h3 className="text-base font-semibold text-text-primary mb-4">Monthly Breakdown</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
                {filteredData.map((m) => (
                  <div key={m.month} onClick={() => setSelectedMonth(m)} className={cn("panel p-5 surface-gradient cursor-pointer transition-all", selectedMonth?.month === m.month && "ring-1 ring-accent/40")}>
                    <div className="flex items-center justify-between mb-3">
                      <h4 className="text-sm font-bold text-text-primary">{m.month}</h4>
                      <span className={cn("flex items-center gap-0.5 text-[10px] font-semibold px-2 py-0.5 rounded-full", m.growth >= 0 ? "bg-emerald-500/10 text-emerald-400" : "bg-red-500/10 text-red-400")}>
                        {m.growth >= 0 ? <TrendingUp size={9} /> : <TrendingDown size={9} />}{m.growth > 0 ? "+" : ""}{m.growth}%
                      </span>
                    </div>
                    <p className="text-2xl font-bold text-text-primary">{m.totalOrders.toLocaleString()}</p>
                    <p className="text-[10px] text-text-muted mt-0.5 mb-3">orders</p>
                    <div className="flex h-1.5 rounded-full overflow-hidden bg-surface mb-3">
                      <div className="bg-accent" style={{ width: `${(m.dineIn / m.totalOrders) * 100}%` }} />
                      <div className="bg-indigo-500" style={{ width: `${(m.takeaway / m.totalOrders) * 100}%` }} />
                      <div className="bg-purple-500" style={{ width: `${(m.delivery / m.totalOrders) * 100}%` }} />
                    </div>
                    <div className="flex items-center justify-between text-[10px] text-text-muted">
                      <span>Rev: <span className="font-semibold text-text-secondary">${m.revenue.toLocaleString()}</span></span>
                      <span>Avg: <span className="font-semibold text-text-secondary">${m.avgOrderValue.toFixed(2)}</span></span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </>
        ) : (
          /* TABLE VIEW */
          <div className="panel overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-xs">
                <thead>
                  <tr className="border-b border-border-subtle bg-surface/50">
                    {["Month", "Total", "Dine-in", "Takeaway", "Delivery", "Revenue", "Avg", "Done", "Cancel", "Growth", ""].map((h) => (
                      <th key={h} className="px-4 py-3 text-left text-[9px] font-semibold uppercase tracking-wider text-text-muted">{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {filteredData.map((m) => (
                    <tr key={m.month} className={cn("border-b border-border-subtle transition-colors hover:bg-surface-hover", selectedMonth?.month === m.month && "bg-accent/5")}>
                      <td className="px-4 py-3 font-semibold text-text-primary">{m.month}</td>
                      <td className="px-4 py-3 font-bold text-text-primary">{m.totalOrders.toLocaleString()}</td>
                      <td className="px-4 py-3 text-text-secondary">{m.dineIn.toLocaleString()}</td>
                      <td className="px-4 py-3 text-text-secondary">{m.takeaway.toLocaleString()}</td>
                      <td className="px-4 py-3 text-text-secondary">{m.delivery.toLocaleString()}</td>
                      <td className="px-4 py-3 font-semibold text-emerald-400">${m.revenue.toLocaleString()}</td>
                      <td className="px-4 py-3 text-text-secondary">${m.avgOrderValue.toFixed(2)}</td>
                      <td className="px-4 py-3 text-emerald-400">{m.completed.toLocaleString()}</td>
                      <td className="px-4 py-3 text-red-400">{m.cancelled}</td>
                      <td className="px-4 py-3">
                        <span className={cn("inline-flex items-center gap-0.5 rounded-full px-2 py-0.5 text-[9px] font-semibold", m.growth >= 0 ? "bg-emerald-500/10 text-emerald-400" : "bg-red-500/10 text-red-400")}>
                          {m.growth >= 0 ? <ArrowUpRight size={9} /> : <ArrowDownRight size={9} />}{m.growth > 0 ? "+" : ""}{m.growth}%
                        </span>
                      </td>
                      <td className="px-4 py-3"><button onClick={() => setSelectedMonth(m)} className="flex h-6 w-6 items-center justify-center rounded-full hover:bg-accent/10 text-text-muted hover:text-accent transition-colors"><Eye size={12} /></button></td>
                    </tr>
                  ))}
                  <tr className="bg-surface/50 border-t border-border-glow">
                    <td className="px-4 py-3 font-bold text-text-primary">TOTAL</td>
                    <td className="px-4 py-3 font-bold text-text-primary">{totalYearOrders.toLocaleString()}</td>
                    <td className="px-4 py-3 font-semibold text-text-secondary">{yearlyDineIn.toLocaleString()}</td>
                    <td className="px-4 py-3 font-semibold text-text-secondary">{yearlyTakeaway.toLocaleString()}</td>
                    <td className="px-4 py-3 font-semibold text-text-secondary">{yearlyDelivery.toLocaleString()}</td>
                    <td className="px-4 py-3 font-bold text-emerald-400">${totalYearRevenue.toLocaleString()}</td>
                    <td className="px-4 py-3 font-semibold text-text-secondary">${avgOrderValue.toFixed(2)}</td>
                    <td className="px-4 py-3 font-semibold text-emerald-400">{filteredData.reduce((s, d) => s + d.completed, 0).toLocaleString()}</td>
                    <td className="px-4 py-3 font-semibold text-red-400">{totalCancelled}</td>
                    <td className="px-4 py-3 text-text-muted text-[10px]">—</td>
                    <td className="px-4 py-3 text-text-muted text-[10px]">—</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* Month Detail Modal */}
        {selectedMonth && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4" onClick={() => setSelectedMonth(null)}>
            <div className="relative w-full max-w-2xl rounded-3xl bg-slab-light border border-border-subtle shadow-2xl max-h-[90vh] overflow-y-auto" onClick={(e) => e.stopPropagation()}>
              <div className="sticky top-0 bg-slab-light border-b border-border-subtle px-6 py-4 flex items-center justify-between rounded-t-3xl z-10">
                <div>
                  <h3 className="text-lg font-bold text-text-primary">{selectedMonth.month} {selectedMonth.year}</h3>
                  <p className="text-xs text-text-muted">Detailed monthly report</p>
                </div>
                <button onClick={() => setSelectedMonth(null)} className="h-9 w-9 rounded-full flex items-center justify-center hover:bg-surface text-text-muted transition-colors"><X size={16} /></button>
              </div>
              <div className="p-6 space-y-6">
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                  {[
                    { icon: <ShoppingBag size={16} className="text-accent" />, value: selectedMonth.totalOrders.toLocaleString(), label: "Total Orders", color: "#e07a3a" },
                    { icon: <DollarSign size={16} className="text-emerald-400" />, value: `$${selectedMonth.revenue.toLocaleString()}`, label: "Revenue", color: "#10b981" },
                    { icon: <ShoppingCart size={16} className="text-indigo-400" />, value: `$${selectedMonth.avgOrderValue.toFixed(2)}`, label: "Avg Order", color: "#6366f1" },
                    { icon: selectedMonth.growth >= 0 ? <TrendingUp size={16} className="text-emerald-400" /> : <TrendingDown size={16} className="text-red-400" />, value: `${selectedMonth.growth > 0 ? "+" : ""}${selectedMonth.growth}%`, label: "Growth", color: selectedMonth.growth >= 0 ? "#10b981" : "#ef4444" },
                  ].map((s) => (
                    <div key={s.label} className="panel p-4 surface-gradient text-center">
                      <div className="flex justify-center mb-2">{s.icon}</div>
                      <p className="text-xl font-bold text-text-primary">{s.value}</p>
                      <p className="text-[10px] text-text-muted">{s.label}</p>
                    </div>
                  ))}
                </div>
                <div className="panel p-5 surface-gradient">
                  <h4 className="text-sm font-semibold text-text-primary mb-4">Channel Breakdown</h4>
                  {[
                    { label: "Dine-in", value: selectedMonth.dineIn, color: "bg-accent", pct: ((selectedMonth.dineIn / selectedMonth.totalOrders) * 100).toFixed(1), icon: <Utensils size={12} className="text-accent" /> },
                    { label: "Takeaway", value: selectedMonth.takeaway, color: "bg-indigo-500", pct: ((selectedMonth.takeaway / selectedMonth.totalOrders) * 100).toFixed(1), icon: <ShoppingBag size={12} className="text-indigo-400" /> },
                    { label: "Delivery", value: selectedMonth.delivery, color: "bg-purple-500", pct: ((selectedMonth.delivery / selectedMonth.totalOrders) * 100).toFixed(1), icon: <Truck size={12} className="text-purple-400" /> },
                  ].map((ch) => (
                    <div key={ch.label} className="mb-3">
                      <div className="flex items-center justify-between mb-1.5 text-xs">
                        <span className="flex items-center gap-2 text-text-secondary">{ch.icon}{ch.label}</span>
                        <span className="font-bold text-text-primary">{ch.value.toLocaleString()} <span className="text-text-muted font-normal">({ch.pct}%)</span></span>
                      </div>
                      <div className="h-1.5 rounded-full bg-surface overflow-hidden">
                        <div className={cn("h-full rounded-full", ch.color)} style={{ width: `${ch.pct}%` }} />
                      </div>
                    </div>
                  ))}
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="panel p-5 surface-gradient">
                    <h4 className="text-sm font-semibold text-text-primary mb-3">Order Status</h4>
                    <div className="space-y-2">
                      <div className="flex items-center justify-between text-xs"><span className="flex items-center gap-2 text-text-secondary"><CheckCircle2 size={12} className="text-emerald-400" />Completed</span><span className="font-bold text-emerald-400">{selectedMonth.completed.toLocaleString()}</span></div>
                      <div className="flex items-center justify-between text-xs"><span className="flex items-center gap-2 text-text-secondary"><XCircle size={12} className="text-red-400" />Cancelled</span><span className="font-bold text-red-400">{selectedMonth.cancelled}</span></div>
                      <div className="h-1.5 rounded-full bg-surface overflow-hidden flex mt-2">
                        <div className="bg-emerald-500 rounded-l-full" style={{ width: `${(selectedMonth.completed / selectedMonth.totalOrders) * 100}%` }} />
                        <div className="bg-red-500 rounded-r-full" style={{ width: `${(selectedMonth.cancelled / selectedMonth.totalOrders) * 100}%` }} />
                      </div>
                      <p className="text-[10px] text-text-muted">Completion: <span className="font-semibold text-emerald-400">{((selectedMonth.completed / selectedMonth.totalOrders) * 100).toFixed(1)}%</span></p>
                    </div>
                  </div>
                  <div className="panel p-5 surface-gradient">
                    <h4 className="text-sm font-semibold text-text-primary mb-3">Customer Stats</h4>
                    <div className="space-y-2">
                      <div className="flex items-center justify-between text-xs"><span className="text-text-secondary">New</span><span className="font-bold text-indigo-400">{selectedMonth.newCustomers}</span></div>
                      <div className="flex items-center justify-between text-xs"><span className="text-text-secondary">Returning</span><span className="font-bold text-accent">{selectedMonth.returningCustomers}</span></div>
                      <div className="flex items-center justify-between text-xs mt-2"><span className="text-text-muted flex items-center gap-1"><Clock size={10} />Peak Day</span><span className="font-semibold text-text-secondary">{selectedMonth.peakDay} ({selectedMonth.peakOrders})</span></div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
