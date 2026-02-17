import { useState } from "react";
import { Header } from "@/components/Header";
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar, Cell, PieChart, Pie, Legend } from 'recharts';
import { ArrowUpRight, ArrowDownRight, TrendingUp, DollarSign, ShoppingBag, Users, Calendar, Clock, Activity } from "lucide-react";
import { cn } from "@/utils/cn";

const hourlyData = [
    { name: '10 AM', sales: 400, prev: 350 },
    { name: '11 AM', sales: 900, prev: 800 },
    { name: '12 PM', sales: 2400, prev: 2100 },
    { name: '1 PM', sales: 2100, prev: 2300 },
    { name: '2 PM', sales: 1500, prev: 1400 },
    { name: '3 PM', sales: 1200, prev: 1000 },
    { name: '4 PM', sales: 1800, prev: 1600 },
    { name: '5 PM', sales: 3200, prev: 2800 },
    { name: '6 PM', sales: 4500, prev: 4200 },
    { name: '7 PM', sales: 5100, prev: 4800 },
    { name: '8 PM', sales: 4800, prev: 5000 },
];

const categoryData = [
    { name: 'Mains', value: 12500, color: '#8b5cf6' },
    { name: 'Starters', value: 4500, color: '#3b82f6' },
    { name: 'Drinks', value: 3200, color: '#e07a3a' },
    { name: 'Desserts', value: 2800, color: '#10b981' },
];

const pieData = [
    { name: 'Dine-in', value: 450, color: '#8b5cf6' },
    { name: 'Takeaway', value: 280, color: '#3b82f6' },
    { name: 'Delivery', value: 126, color: '#e07a3a' },
];


export function Analytics() {
    const [dateRange, setDateRange] = useState<"day" | "week" | "month">("day");

    return (
        <div className="min-h-screen">
            <Header title="Analytics" subtitle="Deep dive into financial and operational performance." />

            <div className="px-8 pb-8">
                {/* Controls */}
                <div className="flex justify-between items-center mb-6">
                    <div className="flex bg-surface p-1 rounded-lg border border-border-subtle">
                        {(["day", "week", "month"] as const).map((r) => (
                            <button
                                key={r}
                                onClick={() => setDateRange(r)}
                                className={cn(
                                    "px-4 py-1.5 rounded-md text-xs font-bold capitalize transition-all",
                                    dateRange === r ? "bg-accent text-white shadow-md" : "text-text-muted hover:text-text-primary"
                                )}
                            >
                                {r}
                            </button>
                        ))}
                    </div>
                    <div className="flex items-center gap-2 text-xs text-text-muted bg-surface px-3 py-1.5 rounded-lg border border-border-subtle">
                        <Calendar size={14} /> <span>Oct 24, 2023</span>
                    </div>
                </div>

                {/* Detailed Stats Cards */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
                    {[
                        { label: "Total Revenue", value: "$12,450", change: "+12.5%", trend: "up", icon: <DollarSign size={16} />, color: "text-emerald-400" },
                        { label: "Net Profit", value: "$4,230", change: "+8.2%", trend: "up", icon: <Activity size={16} />, color: "text-blue-400" },
                        { label: "RevPASH", value: "$18.50", change: "-2.1%", trend: "down", icon: <TrendingUp size={16} />, color: "text-amber-400", sub: "Rev per Avail Seat Hour" },
                        { label: "Table Turn. Time", value: "48m", change: "-5m", trend: "up", icon: <Clock size={16} />, color: "text-violet-400", sub: "Faster than avg" },
                    ].map((stat, i) => (
                        <div key={i} className="panel p-4 hover:border-accent/30 transition-colors">
                            <div className="flex justify-between items-start mb-2">
                                <div className="p-2 rounded-lg bg-surface-raised border border-border-subtle text-text-primary">
                                    {stat.icon}
                                </div>
                                <span className={cn("text-xs font-bold px-1.5 py-0.5 rounded flex items-center gap-0.5 bg-surface", stat.trend === 'up' ? 'text-emerald-400' : 'text-red-400')}>
                                    {stat.change} {stat.trend === 'up' ? <ArrowUpRight size={10} /> : <ArrowDownRight size={10} />}
                                </span>
                            </div>
                            <h3 className="text-2xl font-bold text-text-primary mb-0.5">{stat.value}</h3>
                            <p className="text-xs text-text-muted font-medium">{stat.label}</p>
                            {stat.sub && <p className="text-[10px] text-text-secondary mt-1 opacity-70">{stat.sub}</p>}
                        </div>
                    ))}
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">
                    {/* Sales Trends Chart */}
                    <div className="lg:col-span-2 panel p-6">
                        <div className="flex justify-between items-center mb-6">
                            <h3 className="text-base font-bold text-text-primary">Sales Trends (vs Previous)</h3>
                            <div className="flex items-center gap-4 text-xs">
                                <span className="flex items-center gap-1.5 text-text-muted"><div className="w-2 h-2 rounded-full bg-accent" /> Current</span>
                                <span className="flex items-center gap-1.5 text-text-muted"><div className="w-2 h-2 rounded-full bg-slate-600" /> Previous</span>
                            </div>
                        </div>
                        <div className="h-[300px] w-full">
                            <ResponsiveContainer width="100%" height="100%">
                                <AreaChart data={hourlyData}>
                                    <defs>
                                        <linearGradient id="colorSales" x1="0" y1="0" x2="0" y2="1">
                                            <stop offset="5%" stopColor="#e07a3a" stopOpacity={0.3} />
                                            <stop offset="95%" stopColor="#e07a3a" stopOpacity={0} />
                                        </linearGradient>
                                    </defs>
                                    <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" vertical={false} />
                                    <XAxis dataKey="name" stroke="#555871" fontSize={10} tickLine={false} axisLine={false} />
                                    <YAxis stroke="#555871" fontSize={10} tickLine={false} axisLine={false} tickFormatter={(value) => `$${value}`} />
                                    <Tooltip contentStyle={{ backgroundColor: '#1a1d2b', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '12px' }} />
                                    <Area type="monotone" dataKey="sales" stroke="#e07a3a" strokeWidth={3} fillOpacity={1} fill="url(#colorSales)" />
                                    <Area type="monotone" dataKey="prev" stroke="#475569" strokeWidth={2} strokeDasharray="5 5" fillOpacity={0} fill="transparent" />
                                </AreaChart>
                            </ResponsiveContainer>
                        </div>
                    </div>

                    {/* Category Performance */}
                    <div className="panel p-6 flex flex-col">
                        <h3 className="text-base font-bold text-text-primary mb-6">Revenue by Category</h3>
                        <div className="h-[200px] w-full mb-4">
                            <ResponsiveContainer width="100%" height="100%">
                                <BarChart data={categoryData} layout="vertical">
                                    <XAxis type="number" hide />
                                    <YAxis dataKey="name" type="category" width={60} tick={{ fontSize: 10, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
                                    <Tooltip cursor={{ fill: 'rgba(255,255,255,0.05)' }} contentStyle={{ backgroundColor: '#1a1d2b', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '8px' }} />
                                    <Bar dataKey="value" radius={[0, 4, 4, 0]} barSize={20}>
                                        {categoryData.map((entry, index) => (
                                            <Cell key={`cell-${index}`} fill={entry.color} />
                                        ))}
                                    </Bar>
                                </BarChart>
                            </ResponsiveContainer>
                        </div>
                        <div className="flex flex-col gap-2 mt-auto">
                            {categoryData.map(cat => (
                                <div key={cat.name} className="flex justify-between text-xs items-center">
                                    <span className="flex items-center gap-2 text-text-secondary"><div className="w-2 h-2 rounded-sm" style={{ backgroundColor: cat.color }} /> {cat.name}</span>
                                    <span className="font-bold text-text-primary">${cat.value.toLocaleString()}</span>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>

                {/* Bottom Row */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                    <div className="panel p-6">
                        <div className="flex justify-between items-center mb-4">
                            <h3 className="text-base font-bold text-text-primary">Order Distribution</h3>
                            <span className="text-xs text-text-muted">Total: 856 Orders</span>
                        </div>
                        <div className="flex items-center justify-center h-[200px]">
                            <ResponsiveContainer width="100%" height="100%">
                                <PieChart>
                                    <Pie
                                        data={pieData}
                                        cx="50%"
                                        cy="50%"
                                        innerRadius={60}
                                        outerRadius={80}
                                        paddingAngle={5}
                                        dataKey="value"
                                    >
                                        {pieData.map((entry, index) => (
                                            <Cell key={`cell-${index}`} fill={entry.color} stroke="rgba(0,0,0,0)" />
                                        ))}
                                    </Pie>
                                    <Tooltip contentStyle={{ backgroundColor: '#1a1d2b', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '8px' }} />
                                    <Legend verticalAlign="middle" align="right" layout="vertical" iconSize={8} wrapperStyle={{ fontSize: '12px' }} />
                                </PieChart>
                            </ResponsiveContainer>
                        </div>
                    </div>

                    {/* Operational Health */}
                    <div className="panel p-6">
                        <h3 className="text-base font-bold text-text-primary mb-4">Operational Health</h3>
                        <div className="space-y-4">
                            <div>
                                <div className="flex justify-between text-xs mb-1">
                                    <span className="text-text-secondary">Kitchen Efficiency</span>
                                    <span className="text-emerald-400 font-bold">92%</span>
                                </div>
                                <div className="h-2 bg-surface-raised rounded-full overflow-hidden">
                                    <div className="h-full bg-emerald-500 w-[92%] rounded-full" />
                                </div>
                                <p className="text-[10px] text-text-muted mt-1">Avg prep time is 12m (target 15m).</p>
                            </div>
                            <div>
                                <div className="flex justify-between text-xs mb-1">
                                    <span className="text-text-secondary">Order Accuracy</span>
                                    <span className="text-blue-400 font-bold">98.5%</span>
                                </div>
                                <div className="h-2 bg-surface-raised rounded-full overflow-hidden">
                                    <div className="h-full bg-blue-500 w-[98.5%] rounded-full" />
                                </div>
                            </div>
                            <div>
                                <div className="flex justify-between text-xs mb-1">
                                    <span className="text-text-secondary">Staff Utilization</span>
                                    <span className="text-amber-400 font-bold">85%</span>
                                </div>
                                <div className="h-2 bg-surface-raised rounded-full overflow-hidden">
                                    <div className="h-full bg-amber-500 w-[85%] rounded-full" />
                                </div>
                                <p className="text-[10px] text-text-muted mt-1">Slightly understaffed during peak hours (7-9 PM).</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
