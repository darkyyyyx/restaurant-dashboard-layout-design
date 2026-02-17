import { useState } from "react";
import {
  Clock, ChefHat, Truck, CheckCircle2, XCircle, MapPin, Phone, User, Utensils, Eye, Timer, Flame,
  LayoutGrid, List, Users, CookingPot, Package, CircleDot, ArrowRight, Plus, CreditCard,
} from "lucide-react";
import { Header } from "@/components/Header";
import { cn } from "@/utils/cn";
import { useData, Order, OrderStatus, OrderType, MenuItem } from "@/context/DataContext";

type ViewMode = "cards" | "tables" | "list";

interface TableInfo { id: string; seats: number; status: "free" | "occupied" | "reserved"; order?: Order; guest?: string; }

const statusConfig: Record<OrderStatus, { label: string; color: string; bg: string; icon: React.ReactNode }> = {
  new: { label: "New Order", color: "text-blue-400", bg: "bg-blue-500/10", icon: <Flame size={12} className="text-blue-400" /> },
  preparing: { label: "Preparing", color: "text-amber-400", bg: "bg-amber-500/10", icon: <ChefHat size={12} className="text-amber-400" /> },
  ready: { label: "Ready", color: "text-emerald-400", bg: "bg-emerald-500/10", icon: <CheckCircle2 size={12} className="text-emerald-400" /> },
  dining: { label: "Dining", color: "text-violet-400", bg: "bg-violet-500/10", icon: <Utensils size={12} className="text-violet-400" /> },
  completed: { label: "Completed", color: "text-text-muted", bg: "bg-surface", icon: <CheckCircle2 size={12} className="text-text-muted" /> },
  cancelled: { label: "Cancelled", color: "text-red-400", bg: "bg-red-500/10", icon: <XCircle size={12} className="text-red-400" /> },
};

const typeConfig: Record<OrderType, { label: string; color: string; bg: string }> = {
  "dine-in": { label: "Dine-in", color: "text-violet-400", bg: "bg-violet-500/10" },
  takeaway: { label: "Takeaway", color: "text-blue-400", bg: "bg-blue-500/10" },
  delivery: { label: "Delivery", color: "text-accent", bg: "bg-accent/10" },
};

const filterTabs: { id: OrderStatus | "all"; label: string }[] = [
  { id: "all", label: "All" }, { id: "new", label: "New" }, { id: "preparing", label: "Preparing" }, { id: "ready", label: "Ready" }, { id: "dining", label: "Dining" }, { id: "completed", label: "Completed" },
];

const allTables: TableInfo[] = [
  { id: "T1", seats: 2, status: "reserved", guest: "Martinez" }, { id: "T2", seats: 4, status: "occupied" },
  { id: "T3", seats: 2, status: "free" }, { id: "T4", seats: 6, status: "occupied" },
  { id: "T5", seats: 4, status: "occupied" }, { id: "T6", seats: 8, status: "reserved", guest: "Taylor" },
  { id: "T7", seats: 2, status: "free" }, { id: "T8", seats: 4, status: "occupied" },
  { id: "T9", seats: 6, status: "free" }, { id: "T10", seats: 4, status: "occupied" },
  { id: "T11", seats: 2, status: "reserved", guest: "Wilson" }, { id: "T12", seats: 8, status: "free" },
];

export function LiveOrders() {
  const { orders, updateOrderStatus, menuItems, addOrder } = useData(); // Ignoring addOrder for now, using stub
  const [filter, setFilter] = useState<OrderStatus | "all">("all");
  const [selectedOrder, setSelectedOrder] = useState<Order | null>(null);
  const [viewMode, setViewMode] = useState<ViewMode>("cards");
  const [isAddItemOpen, setIsAddItemOpen] = useState(false);

  const filteredOrders = filter === "all" ? orders : orders.filter((o) => o.status === filter);

  const counts: Record<string, number> = {
    all: orders.length,
    new: orders.filter((o) => o.status === "new").length,
    preparing: orders.filter((o) => o.status === "preparing").length,
    ready: orders.filter((o) => o.status === "ready").length,
    dining: orders.filter((o) => o.status === "dining").length,
    completed: orders.filter((o) => o.status === "completed").length,
    cancelled: orders.filter((o) => o.status === "cancelled").length,
  };

  const tablesWithOrders = allTables.map((table) => {
    const order = orders.find((o) => o.table === table.id && o.status !== "completed" && o.status !== "cancelled");
    if (order) return { ...table, status: "occupied" as const, order, guest: order.customer.split(" ")[0] };
    return table;
  });

  const nonTableOrders = orders.filter((o) => o.type !== "dine-in" && o.status !== "completed" && o.status !== "cancelled");
  const occupiedCount = tablesWithOrders.filter((t) => t.status === "occupied").length;
  const reservedCount = tablesWithOrders.filter((t) => t.status === "reserved").length;
  const freeCount = tablesWithOrders.filter((t) => t.status === "free").length;

  return (
    <div className="min-h-screen">
      <Header title="Live Orders" subtitle="Real-time orders management." />

      <div className="px-8 pb-8">
        {/* Top bar */}
        <div className="mb-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="flex items-center gap-2 bg-red-500/10 border border-red-500/20 px-3 py-1.5 rounded-full">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-red-400 opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-red-500" />
              </span>
              <span className="text-[10px] font-bold text-red-400 tracking-wider">LIVE</span>
            </div>
            <span className="text-xs text-text-muted">
              {counts.new} new · {counts.preparing} prep · {counts.dining} dining
            </span>
          </div>
          <div className="flex items-center gap-2 bg-surface p-1 rounded-full border border-border-subtle">
            {(["cards", "tables", "list"] as ViewMode[]).map((mode) => (
              <button
                key={mode}
                onClick={() => setViewMode(mode)}
                className={cn(
                  "px-3 py-1.5 rounded-full text-[11px] font-semibold capitalize transition-all",
                  viewMode === mode ? "bg-accent text-white shadow-md" : "text-text-muted hover:text-text-primary"
                )}
              >
                {mode}
              </button>
            ))}
          </div>
        </div>

        {/* Filters */}
        {viewMode !== "tables" && (
          <div className="mb-6 flex gap-2 overflow-x-auto pb-1 scrollbar-hide">
            {filterTabs.map((tab) => (
              <button key={tab.id} onClick={() => setFilter(tab.id)} className={cn(
                "flex items-center gap-1.5 whitespace-nowrap rounded-full px-4 py-2 text-xs font-medium transition-all",
                filter === tab.id ? "bg-accent text-white glow-active" : "bg-surface text-text-muted border border-border-subtle hover:border-accent/20 hover:text-accent"
              )}>
                {tab.label}
                <span className={cn("rounded-full px-1.5 py-0.5 text-[9px] font-bold", filter === tab.id ? "bg-white/20 text-white" : "bg-surface-raised text-text-muted")}>{counts[tab.id]}</span>
              </button>
            ))}
          </div>
        )}

        {/* ===== CARDS VIEW ===== */}
        {viewMode === "cards" && (
          <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
            <div className="xl:col-span-2 grid grid-cols-1 gap-4">
              {filteredOrders.length === 0 && <div className="text-text-muted text-sm py-10 text-center">No orders found in this status.</div>}
              {filteredOrders.map(order => (
                <OrderCard key={order.id} order={order} selected={selectedOrder?.id === order.id} onClick={() => setSelectedOrder(order)} />
              ))}
            </div>
            <OrderDetailPanel selectedOrder={selectedOrder} updateStatus={updateOrderStatus} />
          </div>
        )}

        {/* ===== TABLES VIEW ===== */}
        {viewMode === "tables" && (
          <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
            <div className="xl:col-span-2 space-y-6">
              {/* Floor Plan */}
              <div className="panel p-6 surface-gradient">
                <div className="flex justify-between mb-4">
                  <h3 className="font-semibold text-text-primary">Floor Plan</h3>
                  <div className="flex gap-3 text-[10px] text-text-muted">
                    <span className="flex items-center gap-1"><div className="w-2 h-2 rounded-full bg-emerald-400" /> Free</span>
                    <span className="flex items-center gap-1"><div className="w-2 h-2 rounded-full bg-amber-400" /> Reserved</span>
                    <span className="flex items-center gap-1"><div className="w-2 h-2 rounded-full bg-red-400" /> Occupied</span>
                  </div>
                </div>
                <div className="grid grid-cols-4 gap-4">
                  {tablesWithOrders.map(table => (
                    <TableNode key={table.id} table={table} selected={selectedOrder?.table === table.id} onClick={() => table.order && setSelectedOrder(table.order)} />
                  ))}
                </div>
              </div>

              {/* Non-Table Orders */}
              <div className="panel p-5">
                <h3 className="text-sm font-semibold text-text-secondary mb-4">Takeaway & Delivery ({nonTableOrders.length})</h3>
                <div className="grid grid-cols-3 gap-3">
                  {nonTableOrders.map(order => (
                    <OrderCard key={order.id} order={order} compact selected={selectedOrder?.id === order.id} onClick={() => setSelectedOrder(order)} />
                  ))}
                </div>
              </div>
            </div>
            <OrderDetailPanel selectedOrder={selectedOrder} updateStatus={updateOrderStatus} />
          </div>
        )}

        {/* ===== LIST VIEW ===== */}
        {viewMode === "list" && (
          <div className="panel p-0 overflow-hidden">
            <table className="w-full text-left text-sm text-text-secondary">
              <thead className="bg-surface-raised text-text-muted text-xs uppercase tracking-wider font-semibold border-b border-border-subtle">
                <tr>
                  <th className="px-6 py-4">Order ID</th>
                  <th className="px-6 py-4">Customer</th>
                  <th className="px-6 py-4">Type</th>
                  <th className="px-6 py-4">Table</th>
                  <th className="px-6 py-4">Status</th>
                  <th className="px-6 py-4 text-right">Total</th>
                  <th className="px-6 py-4 text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border-subtle">
                {filteredOrders.length === 0 && <tr><td colSpan={7} className="px-6 py-8 text-center text-text-muted">No orders found.</td></tr>}
                {filteredOrders.map(order => (
                  <tr key={order.id} className="hover:bg-white/5 transition-colors cursor-pointer" onClick={() => setSelectedOrder(order)}>
                    <td className="px-6 py-4 font-medium text-text-primary">{order.id}<br /><span className="text-[10px] text-text-muted font-normal">{order.time}</span></td>
                    <td className="px-6 py-4 text-text-primary">{order.customer}<br /><span className="text-[10px] text-text-muted">{order.items.length} items</span></td>
                    <td className="px-6 py-4 capitalize">{order.type}</td>
                    <td className="px-6 py-4">{order.table || "-"}</td>
                    <td className="px-6 py-4">
                      <span className={cn("px-2 py-1 rounded-full text-[10px] font-bold flex w-fit items-center gap-1", statusConfig[order.status].bg, statusConfig[order.status].color)}>
                        {statusConfig[order.status].icon} {statusConfig[order.status].label}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-right font-bold text-text-primary h-px">${order.total}</td>
                    <td className="px-6 py-4 text-right">
                      <button onClick={(e) => { e.stopPropagation(); setSelectedOrder(order); }} className="text-accent hover:text-accent-glow text-xs font-bold">View</button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {selectedOrder && viewMode === "list" && (
        <div className="fixed inset-0 bg-black/50 flex justify-end z-50 transition-all" onClick={() => setSelectedOrder(null)}>
          <div className="w-[400px] bg-slab h-full p-4 overflow-y-auto" onClick={(e) => e.stopPropagation()}>
            <OrderDetailPanel selectedOrder={selectedOrder} updateStatus={updateOrderStatus} />
          </div>
        </div>
      )}
    </div>
  );
}

function OrderCard({ order, selected, onClick, compact }: { order: Order; selected: boolean; onClick: () => void; compact?: boolean }) {
  const sc = statusConfig[order.status];
  return (
    <div onClick={onClick} className={cn(
      "panel cursor-pointer transition-all duration-200",
      selected ? "ring-1 ring-accent/40" : "",
      compact ? "p-3" : "p-5",
      order.status === "new" && "border-l-2 border-l-blue-500"
    )}>
      <div className="flex justify-between items-start mb-2">
        <div className="flex items-center gap-2">
          <div className="dial-ring flex h-8 w-8 items-center justify-center bg-surface text-[10px] font-bold text-text-secondary">
            {order.customer.charAt(0)}
          </div>
          <div>
            <p className={cn("font-bold text-text-primary", compact ? "text-xs" : "text-sm")}>{order.customer}</p>
            {!compact && <p className="text-[10px] text-text-muted">{order.id} · {order.time}</p>}
          </div>
        </div>
        <span className={cn("px-2 py-0.5 rounded-full text-[9px] font-bold", sc.bg, sc.color)}>{sc.label}</span>
      </div>
      {!compact && (
        <div className="mt-2 flex flex-wrap gap-1">
          {order.items.map((item, i) => (
            <span key={i} className="px-2 py-1 rounded bg-surface border border-border-subtle text-[10px] text-text-secondary">{item.qty}x {item.name}</span>
          ))}
        </div>
      )}
    </div>
  );
}

function TableNode({ table, selected, onClick }: { table: TableInfo; selected?: boolean; onClick: () => void }) {
  const orderStatus = table.order?.status;
  let borderColor = "border-border-subtle";
  let bgColor = "bg-surface";

  if (table.status === "occupied" && orderStatus) {
    if (orderStatus === "new") { borderColor = "border-blue-500/30"; bgColor = "bg-blue-500/5"; }
    else if (orderStatus === "dining") { borderColor = "border-violet-500/30"; bgColor = "bg-violet-500/5"; }
    else if (orderStatus === "preparing") { borderColor = "border-amber-500/30"; bgColor = "bg-amber-500/5"; }
    else if (orderStatus === "ready") { borderColor = "border-emerald-500/30"; bgColor = "bg-emerald-500/5"; }
  } else if (table.status === "reserved") {
    borderColor = "border-amber-500/30"; bgColor = "bg-amber-500/5";
  } else {
    borderColor = "border-emerald-500/20"; bgColor = "bg-emerald-500/5";
  }

  return (
    <div onClick={onClick} className={cn(
      "relative rounded-xl border p-4 flex flex-col items-center justify-center min-h-[100px] transition-all",
      borderColor, bgColor,
      selected && "ring-2 ring-accent",
      table.status !== "free" ? "cursor-pointer hover:scale-[1.02]" : "opacity-80"
    )}>
      <span className="text-sm font-bold text-text-primary">{table.id}</span>
      <span className="text-[10px] text-text-muted">{table.seats} Seats</span>
      {table.order && (
        <div className="mt-2 text-center">
          <p className="text-[10px] font-bold text-text-primary truncate max-w-[80px]">{table.order.customer}</p>
          <span className={cn("text-[8px] px-1.5 py-0.5 rounded-full", statusConfig[table.order.status].bg, statusConfig[table.order.status].color)}>
            {statusConfig[table.order.status].label}
          </span>
        </div>
      )}
    </div>
  );
}

function OrderDetailPanel({ selectedOrder, updateStatus }: { selectedOrder: Order | null, updateStatus: (id: string, s: OrderStatus) => void }) {
  // Mock customer preferences based on existing logic or just static for now as requested
  const preferences = ["Likes spicy food", "Allergic to nuts", "Prefer window seat"];

  if (!selectedOrder) {
    return (
      <div className="panel p-6 surface-gradient h-fit sticky top-6 flex flex-col items-center justify-center py-20 text-center">
        <Eye size={24} className="text-text-muted mb-3" />
        <p className="text-text-secondary text-sm">Select an order to view details</p>
      </div>
    );
  }

  return (
    <div className="panel p-6 surface-gradient h-fit sticky top-6">
      <div className="flex justify-between items-start mb-4">
        <div>
          <h2 className="text-lg font-bold text-text-primary">{selectedOrder.id}</h2>
          <p className="text-xs text-text-muted">{selectedOrder.time} · {selectedOrder.minutesAgo}m ago</p>
        </div>
        <span className={cn("px-2 py-1 rounded-full text-[10px] font-bold flex items-center gap-1", statusConfig[selectedOrder.status].bg, statusConfig[selectedOrder.status].color)}>
          {statusConfig[selectedOrder.status].icon} {statusConfig[selectedOrder.status].label}
        </span>
      </div>

      {/* Customer Info */}
      <div className="mb-6 p-3 bg-surface rounded-xl border border-border-subtle">
        <div className="flex items-center gap-3 mb-2">
          <div className="w-8 h-8 rounded-full bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center text-xs font-bold text-white">
            {selectedOrder.customer.charAt(0)}
          </div>
          <div>
            <p className="text-sm font-bold text-text-primary">{selectedOrder.customer}</p>
            <p className="text-[10px] text-text-muted">Total Orders: 12 · New Customer</p>
          </div>
        </div>
        <div className="flex flex-wrap gap-1 mt-2">
          {preferences.map((pref, i) => (
            <span key={i} className="px-2 py-1 bg-surface-raised rounded text-[9px] text-text-secondary border border-border-subtle">{pref}</span>
          ))}
        </div>
      </div>

      {/* Items */}
      <div className="mb-6">
        <div className="flex justify-between items-center mb-2">
          <h4 className="text-xs font-bold text-text-secondary uppercase">Order Items</h4>
          <button className="flex items-center gap-1 text-[10px] text-accent font-bold hover:text-accent-glow"><Plus size={10} /> Add Item</button>
        </div>
        <div className="space-y-2">
          {selectedOrder.items.map((item, i) => (
            <div key={i} className="flex justify-between text-sm">
              <div>
                <span className="font-bold text-text-primary text-xs mr-2">{item.qty}x</span>
                <span className="text-text-secondary text-xs">{item.name}</span>
              </div>
              <span className="text-text-primary text-xs font-medium">${item.price * item.qty}</span>
            </div>
          ))}
        </div>
        <div className="mt-3 pt-3 border-t border-border-subtle flex justify-between items-center">
          <span className="text-sm font-bold text-text-primary">Total</span>
          <span className="text-xl font-bold text-accent">${selectedOrder.total}</span>
        </div>
      </div>

      {/* Actions */}
      <div className="grid gap-2">
        {selectedOrder.status === "new" && (
          <button onClick={() => updateStatus(selectedOrder.id, "preparing")} className="w-full py-3 bg-blue-500 hover:bg-blue-400 rounded-xl text-white font-bold text-xs shadow-lg shadow-blue-500/20 transition-all">Accept Order</button>
        )}
        {selectedOrder.status === "preparing" && (
          <button onClick={() => updateStatus(selectedOrder.id, "ready")} className="w-full py-3 bg-amber-500 hover:bg-amber-400 rounded-xl text-white font-bold text-xs shadow-lg shadow-amber-500/20 transition-all">Mark Ready</button>
        )}
        {selectedOrder.status === "ready" && (
          <button onClick={() => updateStatus(selectedOrder.id, "dining")} className="w-full py-3 bg-emerald-500 hover:bg-emerald-400 rounded-xl text-white font-bold text-xs shadow-lg shadow-emerald-500/20 transition-all flex items-center justify-center gap-2"><Utensils size={14} /> Serve to Table</button>
        )}
        {selectedOrder.status === "dining" && (
          <button onClick={() => updateStatus(selectedOrder.id, "completed")} className="w-full py-3 bg-surface hover:bg-surface-raised border border-emerald-500/30 text-emerald-400 rounded-xl font-bold text-xs transition-all flex items-center justify-center gap-2"><CreditCard size={14} /> Complete Payment</button>
        )}
      </div>
    </div>
  );
}
