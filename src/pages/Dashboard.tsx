import {
  ShoppingBag,
  DollarSign,
  Users,
  UtensilsCrossed,
  TrendingUp,
  TrendingDown,
  Star,
  ArrowUpRight,
  MessageSquare,
  ThumbsUp,
  ThumbsDown,
} from "lucide-react";
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  BarChart,
  Bar,
} from "recharts";
import { Header } from "@/components/Header";
import { CircularProgress } from "@/components/CircularProgress";

const revenueData = [
  { name: "Mon", revenue: 2400 },
  { name: "Tue", revenue: 3200 },
  { name: "Wed", revenue: 2900 },
  { name: "Thu", revenue: 4100 },
  { name: "Fri", revenue: 5200 },
  { name: "Sat", revenue: 6100 },
  { name: "Sun", revenue: 4800 },
];

const hourlyData = [
  { hour: "10a", orders: 5 },
  { hour: "11a", orders: 12 },
  { hour: "12p", orders: 28 },
  { hour: "1p", orders: 35 },
  { hour: "2p", orders: 22 },
  { hour: "3p", orders: 10 },
  { hour: "4p", orders: 8 },
  { hour: "5p", orders: 14 },
  { hour: "6p", orders: 32 },
  { hour: "7p", orders: 42 },
  { hour: "8p", orders: 38 },
  { hour: "9p", orders: 25 },
];

const popularItems = [
  { name: "Margherita Pizza", orders: 142, revenue: "$2,130" },
  { name: "Grilled Salmon", orders: 98, revenue: "$2,450" },
  { name: "Caesar Salad", orders: 87, revenue: "$870" },
  { name: "Pasta Carbonara", orders: 76, revenue: "$1,140" },
  { name: "Tiramisu", orders: 65, revenue: "$585" },
];

const reviews = [
  { id: 1, name: "Sarah Johnson", avatar: "SJ", rating: 5, comment: "Absolutely amazing food! The pasta was cooked to perfection.", time: "2h ago" },
  { id: 2, name: "Mike Thompson", avatar: "MT", rating: 4, comment: "Great ambiance and service. Food was delicious.", time: "5h ago" },
  { id: 3, name: "Emily Chen", avatar: "EC", rating: 3, comment: "Decent food quality but needs more vegetarian options.", time: "1d ago" },
  { id: 4, name: "David Park", avatar: "DP", rating: 5, comment: "Best Italian restaurant in town! Outstanding service!", time: "1d ago" },
];

const feedbacks = [
  { category: "Food Quality", positive: 89, negative: 3 },
  { category: "Service", positive: 82, negative: 6 },
  { category: "Ambiance", positive: 91, negative: 3 },
  { category: "Value", positive: 75, negative: 10 },
  { category: "Cleanliness", positive: 95, negative: 1 },
];

const tables = [
  { id: "T1", seats: 2, status: "occupied" as const },
  { id: "T2", seats: 4, status: "occupied" as const },
  { id: "T3", seats: 2, status: "available" as const },
  { id: "T4", seats: 6, status: "reserved" as const },
  { id: "T5", seats: 4, status: "occupied" as const },
  { id: "T6", seats: 8, status: "reserved" as const },
  { id: "T7", seats: 2, status: "available" as const },
  { id: "T8", seats: 4, status: "occupied" as const },
  { id: "T9", seats: 6, status: "available" as const },
  { id: "T10", seats: 4, status: "occupied" as const },
  { id: "T11", seats: 2, status: "reserved" as const },
  { id: "T12", seats: 8, status: "available" as const },
];

const statCards = [
  { title: "Total Orders", value: "1,284", change: "+12.5%", trend: "up" as const, icon: <ShoppingBag size={18} />, accent: "#e07a3a", progress: 78 },
  { title: "Revenue", value: "$28,740", change: "+8.2%", trend: "up" as const, icon: <DollarSign size={18} />, accent: "#10b981", progress: 72 },
  { title: "Customers", value: "864", change: "+5.1%", trend: "up" as const, icon: <Users size={18} />, accent: "#6366f1", progress: 65 },
  { title: "Booked Tables", value: "8/12", change: "-2.3%", trend: "down" as const, icon: <UtensilsCrossed size={18} />, accent: "#a855f7", progress: 67 },
];

const tooltipStyle = {
  contentStyle: {
    background: "#1a1d2b",
    border: "1px solid rgba(255,255,255,0.06)",
    borderRadius: "14px",
    boxShadow: "0 8px 32px rgba(0,0,0,0.5)",
    color: "#e8e9ed",
    fontSize: "12px",
  },
  labelStyle: { color: "#8b8fa3" },
};

export function Dashboard() {
  return (
    <div className="min-h-screen">
      <Header title="Dashboard" subtitle="Your restaurant command center — today's overview." />

      <div className="px-8 pb-8 space-y-6">
        {/* ======= STAT CARDS WITH CIRCULAR DIALS ======= */}
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5">
          {statCards.map((card) => (
            <div key={card.title} className="panel p-5 surface-gradient">
              <div className="flex items-center justify-between">
                <div className="space-y-1.5">
                  <p className="text-xs font-medium text-text-muted uppercase tracking-wider">{card.title}</p>
                  <p className="text-2xl font-bold text-text-primary">{card.value}</p>
                  <div className="flex items-center gap-1.5">
                    {card.trend === "up" ? (
                      <span className="flex items-center gap-0.5 text-[11px] font-semibold text-emerald-400">
                        <TrendingUp size={11} /> {card.change}
                      </span>
                    ) : (
                      <span className="flex items-center gap-0.5 text-[11px] font-semibold text-red-400">
                        <TrendingDown size={11} /> {card.change}
                      </span>
                    )}
                    <span className="text-[10px] text-text-muted">vs last week</span>
                  </div>
                </div>
                {/* Circular dial */}
                <CircularProgress
                  value={card.progress}
                  size={64}
                  strokeWidth={4}
                  color={card.accent}
                  label={`${card.progress}%`}
                />
              </div>
            </div>
          ))}
        </div>

        {/* ======= MAIN CONTENT: LEFT CENTER + RIGHT CONTEXT ======= */}
        <div className="grid grid-cols-1 xl:grid-cols-12 gap-6">

          {/* ── CENTER BODY (8 cols) ── */}
          <div className="xl:col-span-8 space-y-6">

            {/* Revenue Chart */}
            <div className="panel p-6 surface-gradient">
              <div className="flex items-center justify-between mb-6">
                <div>
                  <h3 className="text-base font-semibold text-text-primary">Revenue Overview</h3>
                  <p className="text-xs text-text-muted mt-0.5">Weekly revenue performance</p>
                </div>
                <div className="flex gap-1 rounded-full bg-surface p-1">
                  <button className="rounded-full bg-accent/15 px-3 py-1 text-[11px] font-semibold text-accent">Week</button>
                  <button className="rounded-full px-3 py-1 text-[11px] font-medium text-text-muted hover:text-text-secondary transition-colors">Month</button>
                  <button className="rounded-full px-3 py-1 text-[11px] font-medium text-text-muted hover:text-text-secondary transition-colors">Year</button>
                </div>
              </div>
              <ResponsiveContainer width="100%" height={260}>
                <AreaChart data={revenueData}>
                  <defs>
                    <linearGradient id="revGradDark" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#e07a3a" stopOpacity={0.2} />
                      <stop offset="100%" stopColor="#e07a3a" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fontSize: 11, fill: "#555871" }} />
                  <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 11, fill: "#555871" }} tickFormatter={(v) => `$${v}`} />
                  <Tooltip {...tooltipStyle} formatter={(value: number | undefined) => [`$${value ?? 0}`, "Revenue"]} />
                  <Area type="monotone" dataKey="revenue" stroke="#e07a3a" strokeWidth={2.5} fill="url(#revGradDark)" />
                </AreaChart>
              </ResponsiveContainer>
            </div>

            {/* Hourly Orders + Popular Items */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Hourly Orders */}
              <div className="panel p-6 surface-gradient">
                <h3 className="text-base font-semibold text-text-primary mb-1">Hourly Orders</h3>
                <p className="text-xs text-text-muted mb-5">Order volume through the day</p>
                <ResponsiveContainer width="100%" height={200}>
                  <BarChart data={hourlyData}>
                    <XAxis dataKey="hour" axisLine={false} tickLine={false} tick={{ fontSize: 10, fill: "#555871" }} />
                    <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 10, fill: "#555871" }} />
                    <Tooltip {...tooltipStyle} />
                    <Bar dataKey="orders" fill="#e07a3a" radius={[4, 4, 0, 0]} opacity={0.8} />
                  </BarChart>
                </ResponsiveContainer>
              </div>

              {/* Popular Items */}
              <div className="panel p-6 surface-gradient">
                <div className="flex items-center justify-between mb-5">
                  <div>
                    <h3 className="text-base font-semibold text-text-primary">Popular Items</h3>
                    <p className="text-xs text-text-muted mt-0.5">Top sellers this week</p>
                  </div>
                  <button className="text-xs font-medium text-accent hover:text-accent/80 flex items-center gap-1 transition-colors">
                    View All <ArrowUpRight size={12} />
                  </button>
                </div>
                <div className="space-y-3.5">
                  {popularItems.map((item, i) => (
                    <div key={item.name} className="flex items-center gap-3.5">
                      <div className="flex h-8 w-8 items-center justify-center rounded-full bg-surface text-xs font-bold text-text-muted border border-border-subtle">
                        {i + 1}
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-medium text-text-primary truncate">{item.name}</p>
                        <p className="text-[11px] text-text-muted">{item.orders} orders</p>
                      </div>
                      <span className="text-sm font-bold text-text-primary">{item.revenue}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Feedback Summary */}
            <div className="panel p-6 surface-gradient">
              <div className="flex items-center justify-between mb-5">
                <div>
                  <h3 className="text-base font-semibold text-text-primary">Feedback Summary</h3>
                  <p className="text-xs text-text-muted mt-0.5">Category-wise sentiment</p>
                </div>
                <div className="flex items-center gap-4 text-[11px] text-text-muted">
                  <div className="flex items-center gap-1.5"><div className="h-2 w-2 rounded-full bg-emerald-400" /> Positive</div>
                  <div className="flex items-center gap-1.5"><div className="h-2 w-2 rounded-full bg-red-400" /> Negative</div>
                </div>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-5 gap-5">
                {feedbacks.map((fb) => (
                  <div key={fb.category} className="flex flex-col items-center">
                    <CircularProgress
                      value={fb.positive}
                      size={72}
                      strokeWidth={5}
                      color="#10b981"
                      label={`${fb.positive}%`}
                    />
                    <span className="text-xs font-medium text-text-secondary mt-2">{fb.category}</span>
                    <div className="flex items-center gap-2 mt-1">
                      <span className="flex items-center gap-0.5 text-[10px] text-emerald-400"><ThumbsUp size={9} />{fb.positive}%</span>
                      <span className="flex items-center gap-0.5 text-[10px] text-red-400"><ThumbsDown size={9} />{fb.negative}%</span>
                    </div>
                  </div>
                ))}
              </div>
              {/* AI Insight */}
              <div className="mt-6 rounded-2xl bg-accent/8 border border-accent/10 p-4 flex items-start gap-3">
                <div className="flex h-8 w-8 items-center justify-center rounded-full bg-accent/15 flex-shrink-0">
                  <MessageSquare size={14} className="text-accent" />
                </div>
                <div>
                  <p className="text-[11px] font-semibold text-accent">AI Insight</p>
                  <p className="text-[11px] text-text-secondary mt-0.5 leading-relaxed">
                    Value perception dipped 3% this week. Consider running a weekday lunch promo to boost satisfaction.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* ── RIGHT CONTEXT COLUMN (4 cols) ── */}
          <div className="xl:col-span-4 space-y-6">

            {/* Order Type Dials — Circular Motif */}
            <div className="panel p-6 surface-gradient">
              <h3 className="text-base font-semibold text-text-primary mb-1">Order Channels</h3>
              <p className="text-xs text-text-muted mb-6">Distribution by type</p>
              <div className="flex justify-around">
                {[
                  { label: "Dine-in", value: 45, color: "#e07a3a" },
                  { label: "Takeaway", value: 30, color: "#6366f1" },
                  { label: "Delivery", value: 25, color: "#a855f7" },
                ].map((ch) => (
                  <div key={ch.label} className="flex flex-col items-center">
                    <CircularProgress
                      value={ch.value}
                      size={80}
                      strokeWidth={5}
                      color={ch.color}
                      label={`${ch.value}%`}
                    />
                    <span className="text-[11px] font-medium text-text-secondary mt-2">{ch.label}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Table Status — Floor plan grid */}
            <div className="panel p-6 surface-gradient">
              <div className="flex items-center justify-between mb-5">
                <div>
                  <h3 className="text-base font-semibold text-text-primary">Table Status</h3>
                  <p className="text-xs text-text-muted mt-0.5">Live floor plan</p>
                </div>
                <div className="dial-ring flex h-10 w-10 items-center justify-center bg-accent/10">
                  <span className="text-xs font-bold text-accent">8/12</span>
                </div>
              </div>
              <div className="grid grid-cols-4 gap-2.5">
                {tables.map((table) => (
                  <div
                    key={table.id}
                    className={`flex flex-col items-center justify-center rounded-xl p-2.5 cursor-pointer transition-all duration-200 hover:scale-105 border ${
                      table.status === "occupied"
                        ? "bg-red-500/8 border-red-500/20"
                        : table.status === "reserved"
                        ? "bg-amber-500/8 border-amber-500/20"
                        : "bg-emerald-500/8 border-emerald-500/20"
                    }`}
                  >
                    <span className="text-[11px] font-bold text-text-primary">{table.id}</span>
                    <span className="text-[8px] text-text-muted">{table.seats}s</span>
                  </div>
                ))}
              </div>
              <div className="flex items-center justify-center gap-5 mt-4 text-[10px] text-text-muted">
                <div className="flex items-center gap-1.5"><div className="h-2 w-2 rounded-full bg-red-400" />Occupied</div>
                <div className="flex items-center gap-1.5"><div className="h-2 w-2 rounded-full bg-amber-400" />Reserved</div>
                <div className="flex items-center gap-1.5"><div className="h-2 w-2 rounded-full bg-emerald-400" />Free</div>
              </div>
            </div>

            {/* Reviews */}
            <div className="panel p-6 surface-gradient">
              <div className="flex items-center justify-between mb-5">
                <div>
                  <h3 className="text-base font-semibold text-text-primary">Recent Reviews</h3>
                  <p className="text-xs text-text-muted mt-0.5">Customer feedback</p>
                </div>
                <div className="flex items-center gap-1 bg-amber-500/10 px-2.5 py-1 rounded-full">
                  <Star size={12} className="text-amber-400 fill-amber-400" />
                  <span className="text-xs font-bold text-amber-400">4.6</span>
                </div>
              </div>
              <div className="space-y-3 max-h-72 overflow-y-auto pr-1">
                {reviews.map((review) => (
                  <div key={review.id} className="rounded-xl bg-surface p-3.5 border border-border-subtle hover:border-border-glow transition-colors">
                    <div className="flex items-center gap-2.5 mb-2">
                      <div className="flex h-7 w-7 items-center justify-center rounded-full bg-gradient-to-br from-indigo-600 to-violet-700 text-[9px] font-bold text-white">
                        {review.avatar}
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-xs font-semibold text-text-primary">{review.name}</p>
                        <div className="flex items-center gap-2">
                          <div className="flex">
                            {[...Array(5)].map((_, i) => (
                              <Star key={i} size={9} className={i < review.rating ? "text-amber-400 fill-amber-400" : "text-text-muted/30"} />
                            ))}
                          </div>
                          <span className="text-[9px] text-text-muted">{review.time}</span>
                        </div>
                      </div>
                    </div>
                    <p className="text-[11px] text-text-secondary leading-relaxed">{review.comment}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
