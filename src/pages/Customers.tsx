import { useState } from "react";
import {
  Search, Star, Heart, AlertTriangle, Crown, Mail, Phone, MapPin, Calendar,
  ShoppingBag, DollarSign, X, ChevronDown, Filter,
} from "lucide-react";
import { Header } from "@/components/Header";
import { CircularProgress } from "@/components/CircularProgress";
import { cn } from "@/utils/cn";

interface CustomerPreference {
  dietaryRestrictions: string[]; favoriteItems: string[]; allergies: string[];
  seatingPreference: string; spiceLevel: string;
}
interface Customer {
  id: string; name: string; email: string; phone: string; address: string; avatar: string;
  tier: "regular" | "silver" | "gold" | "platinum"; visits: number; totalSpent: number;
  avgOrder: number; lastVisit: string; joinDate: string; rating: number;
  preferences: CustomerPreference; notes: string;
}

const customers: Customer[] = [
  { id: "C001", name: "Sarah Johnson", email: "sarah.j@email.com", phone: "+1 555-0101", address: "42 Maple Street", avatar: "SJ", tier: "platinum", visits: 87, totalSpent: 4230, avgOrder: 48.62, lastVisit: "Today", joinDate: "Jan 2022", rating: 5, preferences: { dietaryRestrictions: ["Gluten-free"], favoriteItems: ["Grilled Salmon", "Caesar Salad", "Tiramisu"], allergies: ["Shellfish"], seatingPreference: "Window booth", spiceLevel: "Medium" }, notes: "Celebrates anniversary here every year." },
  { id: "C002", name: "Mike Thompson", email: "mike.t@email.com", phone: "+1 555-0202", address: "158 Oak Avenue", avatar: "MT", tier: "gold", visits: 52, totalSpent: 2890, avgOrder: 55.58, lastVisit: "2 days ago", joinDate: "Mar 2022", rating: 4, preferences: { dietaryRestrictions: [], favoriteItems: ["Ribeye Steak", "Truffle Fries", "House Red Wine"], allergies: [], seatingPreference: "Bar area", spiceLevel: "Hot" }, notes: "Business client. Books for groups of 4-6." },
  { id: "C003", name: "Emily Chen", email: "emily.c@email.com", phone: "+1 555-0303", address: "321 Pine Road", avatar: "EC", tier: "gold", visits: 41, totalSpent: 1975, avgOrder: 48.17, lastVisit: "1 week ago", joinDate: "Jun 2022", rating: 5, preferences: { dietaryRestrictions: ["Vegetarian"], favoriteItems: ["Veggie Burger", "Pasta Primavera", "Mushroom Risotto"], allergies: ["Nuts", "Dairy"], seatingPreference: "Outdoor patio", spiceLevel: "Mild" }, notes: "Appreciates vegan options." },
  { id: "C004", name: "David Park", email: "david.p@email.com", phone: "+1 555-0404", address: "89 Elm Boulevard", avatar: "DP", tier: "silver", visits: 23, totalSpent: 1120, avgOrder: 48.7, lastVisit: "3 days ago", joinDate: "Sep 2023", rating: 4, preferences: { dietaryRestrictions: ["Keto"], favoriteItems: ["Grilled Chicken", "Steak Salad", "Cheese Board"], allergies: [], seatingPreference: "Quiet corner", spiceLevel: "Medium" }, notes: "Prefers low-carb options." },
  { id: "C005", name: "Lisa Wang", email: "lisa.w@email.com", phone: "+1 555-0505", address: "567 Birch Lane", avatar: "LW", tier: "platinum", visits: 94, totalSpent: 5680, avgOrder: 60.43, lastVisit: "Yesterday", joinDate: "Nov 2021", rating: 5, preferences: { dietaryRestrictions: [], favoriteItems: ["Lobster Ravioli", "Seafood Platter", "Crème Brûlée"], allergies: [], seatingPreference: "Private dining", spiceLevel: "Medium" }, notes: "Top spender. Hosts private events quarterly. VIP." },
  { id: "C006", name: "James Miller", email: "james.m@email.com", phone: "+1 555-0606", address: "234 Cedar Court", avatar: "JM", tier: "regular", visits: 8, totalSpent: 320, avgOrder: 40, lastVisit: "2 weeks ago", joinDate: "Jan 2024", rating: 3, preferences: { dietaryRestrictions: [], favoriteItems: ["Margherita Pizza", "Garlic Bread"], allergies: ["Peanuts"], seatingPreference: "No preference", spiceLevel: "Mild" }, notes: "New customer." },
  { id: "C007", name: "Anna Rodriguez", email: "anna.r@email.com", phone: "+1 555-0707", address: "456 Walnut Drive", avatar: "AR", tier: "silver", visits: 31, totalSpent: 1450, avgOrder: 46.77, lastVisit: "5 days ago", joinDate: "May 2023", rating: 4, preferences: { dietaryRestrictions: ["Halal"], favoriteItems: ["Lamb Kofta", "Chicken Shawarma", "Baklava"], allergies: [], seatingPreference: "Family section", spiceLevel: "Hot" }, notes: "Brings family of 5 on weekends." },
  { id: "C008", name: "Tom Baker", email: "tom.b@email.com", phone: "+1 555-0808", address: "78 Spruce Street", avatar: "TB", tier: "regular", visits: 12, totalSpent: 540, avgOrder: 45, lastVisit: "4 days ago", joinDate: "Aug 2023", rating: 4, preferences: { dietaryRestrictions: [], favoriteItems: ["Fish & Chips", "Pasta Carbonara"], allergies: [], seatingPreference: "Bar area", spiceLevel: "Medium" }, notes: "Usually orders takeaway." },
];

const tierConfig: Record<string, { label: string; color: string; bg: string; icon: React.ReactNode; gradient: string }> = {
  platinum: { label: "Platinum", color: "text-violet-400", bg: "bg-violet-500/10", icon: <Crown size={10} className="text-violet-400" />, gradient: "from-violet-600 to-purple-700" },
  gold: { label: "Gold", color: "text-amber-400", bg: "bg-amber-500/10", icon: <Crown size={10} className="text-amber-400" />, gradient: "from-amber-600 to-orange-700" },
  silver: { label: "Silver", color: "text-slate-400", bg: "bg-slate-500/10", icon: <Crown size={10} className="text-slate-400" />, gradient: "from-slate-500 to-slate-600" },
  regular: { label: "Regular", color: "text-text-muted", bg: "bg-surface", icon: null, gradient: "from-slate-600 to-slate-700" },
};

export function Customers() {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCustomer, setSelectedCustomer] = useState<Customer | null>(null);
  const [tierFilter, setTierFilter] = useState<string>("all");

  const filtered = customers.filter((c) => {
    const matchesSearch = c.name.toLowerCase().includes(searchTerm.toLowerCase()) || c.email.toLowerCase().includes(searchTerm.toLowerCase()) || c.id.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesTier = tierFilter === "all" || c.tier === tierFilter;
    return matchesSearch && matchesTier;
  });

  return (
    <div className="min-h-screen">
      <Header title="Customers" subtitle="Manage customer profiles, preferences, and loyalty data." />

      <div className="px-8 pb-8">
        {/* Stats */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-6">
          {[
            { label: "Total Customers", value: customers.length.toString(), color: "#e07a3a", progress: 80 },
            { label: "Platinum Members", value: customers.filter((c) => c.tier === "platinum").length.toString(), color: "#a855f7", progress: 25 },
            { label: "Avg. Spend", value: `$${(customers.reduce((s, c) => s + c.avgOrder, 0) / customers.length).toFixed(0)}`, color: "#10b981", progress: 68 },
            { label: "Total Revenue", value: `$${customers.reduce((s, c) => s + c.totalSpent, 0).toLocaleString()}`, color: "#6366f1", progress: 90 },
          ].map((stat) => (
            <div key={stat.label} className="panel p-4 surface-gradient flex items-center gap-3">
              <CircularProgress value={stat.progress} size={48} strokeWidth={3} color={stat.color} />
              <div>
                <p className="text-lg font-bold text-text-primary">{stat.value}</p>
                <p className="text-[10px] text-text-muted">{stat.label}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Search & Filters */}
        <div className="mb-6 flex flex-col sm:flex-row gap-3">
          <div className="relative flex-1">
            <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-text-muted" />
            <input type="text" placeholder="Search by name, email, or ID..." value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)}
              className="h-10 w-full rounded-xl border border-border-subtle bg-surface pl-9 pr-4 text-xs text-text-primary placeholder-text-muted outline-none focus:border-accent/30 focus:ring-1 focus:ring-accent/20 transition-all" />
          </div>
          <div className="relative">
            <Filter size={12} className="absolute left-3 top-1/2 -translate-y-1/2 text-text-muted" />
            <select value={tierFilter} onChange={(e) => setTierFilter(e.target.value)}
              className="h-10 appearance-none rounded-xl border border-border-subtle bg-surface pl-9 pr-9 text-xs text-text-primary outline-none focus:border-accent/30 cursor-pointer">
              <option value="all">All Tiers</option>
              <option value="platinum">Platinum</option>
              <option value="gold">Gold</option>
              <option value="silver">Silver</option>
              <option value="regular">Regular</option>
            </select>
            <ChevronDown size={12} className="absolute right-3 top-1/2 -translate-y-1/2 text-text-muted pointer-events-none" />
          </div>
        </div>

        {/* Table + Detail */}
        <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
          {/* Customer Table */}
          <div className="xl:col-span-2 panel overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-xs">
                <thead>
                  <tr className="border-b border-border-subtle bg-surface/50">
                    <th className="px-5 py-3 text-left text-[10px] font-semibold uppercase tracking-wider text-text-muted">Customer</th>
                    <th className="px-5 py-3 text-left text-[10px] font-semibold uppercase tracking-wider text-text-muted">Tier</th>
                    <th className="px-5 py-3 text-left text-[10px] font-semibold uppercase tracking-wider text-text-muted">Visits</th>
                    <th className="px-5 py-3 text-left text-[10px] font-semibold uppercase tracking-wider text-text-muted">Spent</th>
                    <th className="px-5 py-3 text-left text-[10px] font-semibold uppercase tracking-wider text-text-muted">Last Visit</th>
                    <th className="px-5 py-3 text-left text-[10px] font-semibold uppercase tracking-wider text-text-muted">Rating</th>
                  </tr>
                </thead>
                <tbody>
                  {filtered.map((customer) => {
                    const tc = tierConfig[customer.tier];
                    return (
                      <tr key={customer.id} onClick={() => setSelectedCustomer(customer)}
                        className={cn("cursor-pointer border-b border-border-subtle transition-colors hover:bg-surface-hover", selectedCustomer?.id === customer.id && "bg-accent/5")}>
                        <td className="px-5 py-3.5">
                          <div className="flex items-center gap-3">
                            <div className={cn("dial-ring flex h-8 w-8 items-center justify-center bg-gradient-to-br text-[9px] font-bold text-white", tc.gradient)}>{customer.avatar}</div>
                            <div>
                              <p className="font-semibold text-text-primary">{customer.name}</p>
                              <p className="text-[10px] text-text-muted">{customer.email}</p>
                            </div>
                          </div>
                        </td>
                        <td className="px-5 py-3.5">
                          <span className={cn("inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[9px] font-semibold", tc.bg, tc.color)}>{tc.icon}{tc.label}</span>
                        </td>
                        <td className="px-5 py-3.5 font-medium text-text-secondary">{customer.visits}</td>
                        <td className="px-5 py-3.5 font-semibold text-text-primary">${customer.totalSpent.toLocaleString()}</td>
                        <td className="px-5 py-3.5 text-text-muted">{customer.lastVisit}</td>
                        <td className="px-5 py-3.5">
                          <div className="flex items-center gap-0.5">
                            {[...Array(5)].map((_, i) => (
                              <Star key={i} size={10} className={i < customer.rating ? "text-amber-400 fill-amber-400" : "text-text-muted/20"} />
                            ))}
                          </div>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>

          {/* Customer Detail */}
          <div className="panel p-6 surface-gradient h-fit sticky top-6">
            {selectedCustomer ? (
              <div>
                <div className="flex items-center justify-between mb-4">
                  <span className="text-[10px] font-medium text-text-muted">{selectedCustomer.id}</span>
                  <button onClick={() => setSelectedCustomer(null)} className="h-7 w-7 rounded-full flex items-center justify-center hover:bg-surface text-text-muted transition-colors"><X size={12} /></button>
                </div>
                <div className="flex flex-col items-center text-center mb-6">
                  <div className={cn("dial-ring flex h-14 w-14 items-center justify-center bg-gradient-to-br text-sm font-bold text-white mb-3", tierConfig[selectedCustomer.tier].gradient)}>{selectedCustomer.avatar}</div>
                  <h3 className="text-base font-bold text-text-primary">{selectedCustomer.name}</h3>
                  <span className={cn("inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-[10px] font-semibold mt-1", tierConfig[selectedCustomer.tier].bg, tierConfig[selectedCustomer.tier].color)}>
                    {tierConfig[selectedCustomer.tier].icon}{tierConfig[selectedCustomer.tier].label} Member
                  </span>
                </div>
                <div className="space-y-2 mb-5">
                  <div className="flex items-center gap-2 text-xs text-text-secondary"><Mail size={12} className="text-text-muted" />{selectedCustomer.email}</div>
                  <div className="flex items-center gap-2 text-xs text-text-secondary"><Phone size={12} className="text-text-muted" />{selectedCustomer.phone}</div>
                  <div className="flex items-center gap-2 text-xs text-text-secondary"><MapPin size={12} className="text-text-muted" />{selectedCustomer.address}</div>
                  <div className="flex items-center gap-2 text-xs text-text-secondary"><Calendar size={12} className="text-text-muted" />Since {selectedCustomer.joinDate}</div>
                </div>
                <div className="grid grid-cols-3 gap-2 mb-5">
                  {[
                    { icon: <ShoppingBag size={12} />, value: selectedCustomer.visits.toString(), label: "Visits" },
                    { icon: <DollarSign size={12} />, value: `$${selectedCustomer.totalSpent.toLocaleString()}`, label: "Spent" },
                    { icon: <DollarSign size={12} />, value: `$${selectedCustomer.avgOrder}`, label: "Avg" },
                  ].map((s) => (
                    <div key={s.label} className="rounded-xl bg-surface border border-border-subtle p-3 text-center">
                      <div className="text-text-muted mb-1 flex justify-center">{s.icon}</div>
                      <p className="text-sm font-bold text-text-primary">{s.value}</p>
                      <p className="text-[9px] text-text-muted">{s.label}</p>
                    </div>
                  ))}
                </div>
                <div className="border-t border-border-subtle pt-4 space-y-3">
                  <h4 className="text-xs font-semibold text-text-secondary">Preferences</h4>
                  {selectedCustomer.preferences.favoriteItems.length > 0 && (
                    <div>
                      <p className="text-[10px] font-medium text-text-muted mb-1.5 flex items-center gap-1"><Heart size={9} className="text-red-400" />Favorites</p>
                      <div className="flex flex-wrap gap-1.5">
                        {selectedCustomer.preferences.favoriteItems.map((item) => (
                          <span key={item} className="rounded-full bg-accent/10 px-2 py-0.5 text-[9px] font-medium text-accent">{item}</span>
                        ))}
                      </div>
                    </div>
                  )}
                  {selectedCustomer.preferences.dietaryRestrictions.length > 0 && (
                    <div>
                      <p className="text-[10px] font-medium text-text-muted mb-1.5">Dietary</p>
                      <div className="flex flex-wrap gap-1.5">
                        {selectedCustomer.preferences.dietaryRestrictions.map((d) => (
                          <span key={d} className="rounded-full bg-emerald-500/10 px-2 py-0.5 text-[9px] font-medium text-emerald-400">{d}</span>
                        ))}
                      </div>
                    </div>
                  )}
                  {selectedCustomer.preferences.allergies.length > 0 && (
                    <div>
                      <p className="text-[10px] font-medium text-text-muted mb-1.5 flex items-center gap-1"><AlertTriangle size={9} className="text-red-400" />Allergies</p>
                      <div className="flex flex-wrap gap-1.5">
                        {selectedCustomer.preferences.allergies.map((a) => (
                          <span key={a} className="rounded-full bg-red-500/10 px-2 py-0.5 text-[9px] font-medium text-red-400">{a}</span>
                        ))}
                      </div>
                    </div>
                  )}
                  <div className="grid grid-cols-2 gap-2 text-[10px]">
                    <div className="rounded-xl bg-surface border border-border-subtle p-2">
                      <p className="text-text-muted mb-0.5">Seating</p>
                      <p className="font-medium text-text-secondary">{selectedCustomer.preferences.seatingPreference}</p>
                    </div>
                    <div className="rounded-xl bg-surface border border-border-subtle p-2">
                      <p className="text-text-muted mb-0.5">Spice</p>
                      <p className="font-medium text-text-secondary">{selectedCustomer.preferences.spiceLevel}</p>
                    </div>
                  </div>
                </div>
                {selectedCustomer.notes && (
                  <div className="mt-4 rounded-xl bg-amber-500/8 border border-amber-500/10 p-3">
                    <p className="text-[10px] font-semibold text-amber-400 mb-0.5">Staff Notes</p>
                    <p className="text-[10px] text-text-secondary leading-relaxed">{selectedCustomer.notes}</p>
                  </div>
                )}
              </div>
            ) : (
              <div className="flex flex-col items-center justify-center py-16 text-center">
                <div className="dial-ring flex h-14 w-14 items-center justify-center bg-surface mb-4">
                  <Search size={20} className="text-text-muted" />
                </div>
                <p className="text-sm font-semibold text-text-secondary">Select a customer</p>
                <p className="text-[11px] text-text-muted mt-1">Click any row to view profile</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
