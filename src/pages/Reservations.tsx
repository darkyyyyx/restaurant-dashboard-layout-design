import { useState } from "react";
import { Header } from "@/components/Header";
import { useData, Reservation } from "@/context/DataContext";
import { cn } from "@/utils/cn";
import { Calendar, Users, Clock, Phone, CheckCircle2, XCircle, Search, Plus } from "lucide-react";

export function Reservations() {
    const { reservations, setReservations } = useData();
    const [filter, setFilter] = useState<"all" | "today" | "upcoming">("all");

    const handleStatusUpdate = (id: string, status: Reservation["status"]) => {
        setReservations(prev => prev.map(r => r.id === id ? { ...r, status } : r));
    };

    const statusColors = {
        confirmed: "text-emerald-400 bg-emerald-500/10 border-emerald-500/20",
        seated: "text-blue-400 bg-blue-500/10 border-blue-500/20",
        pending: "text-amber-400 bg-amber-500/10 border-amber-500/20",
        cancelled: "text-red-400 bg-red-500/10 border-red-500/20",
    };

    return (
        <div className="min-h-screen">
            <Header title="Reservations" subtitle="Manage table bookings and availability." />

            <div className="px-8 pb-8">
                <div className="flex justify-between items-center mb-6">
                    <div className="flex gap-2">
                        <button onClick={() => setFilter("all")} className={cn("px-4 py-2 rounded-full text-xs font-semibold transition-all", filter === "all" ? "bg-accent text-white" : "bg-surface text-text-muted hover:text-text-primary")}>All</button>
                        <button onClick={() => setFilter("today")} className={cn("px-4 py-2 rounded-full text-xs font-semibold transition-all", filter === "today" ? "bg-accent text-white" : "bg-surface text-text-muted hover:text-text-primary")}>Today</button>
                        <button onClick={() => setFilter("upcoming")} className={cn("px-4 py-2 rounded-full text-xs font-semibold transition-all", filter === "upcoming" ? "bg-accent text-white" : "bg-surface text-text-muted hover:text-text-primary")}>Upcoming</button>
                    </div>

                    <div className="flex gap-3">
                        <div className="relative">
                            <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-text-muted" />
                            <input type="text" placeholder="Search reservation..." className="pl-9 pr-4 py-2 rounded-full bg-surface border border-border-subtle text-xs text-text-primary focus:outline-none focus:border-accent/50 w-64" />
                        </div>
                        <button className="flex items-center gap-2 px-4 py-2 bg-accent hover:bg-accent-glow text-white text-xs font-bold rounded-full transition-all">
                            <Plus size={14} /> New Reservation
                        </button>
                    </div>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-4">
                    {reservations.map(res => (
                        <div key={res.id} className="panel p-5 hover:scale-[1.01] transition-transform">
                            <div className="flex justify-between items-start mb-4">
                                <div className="flex items-center gap-3">
                                    <div className="dial-ring w-10 h-10 flex items-center justify-center bg-surface text-sm font-bold text-text-secondary">
                                        {res.time}
                                    </div>
                                    <div>
                                        <h3 className="font-bold text-text-primary">{res.name}</h3>
                                        <p className="text-[10px] text-text-muted flex items-center gap-1"><Phone size={10} /> {res.phone}</p>
                                    </div>
                                </div>
                                <span className={cn("px-2.5 py-1 rounded-full text-[10px] font-bold border", statusColors[res.status])}>
                                    {res.status.charAt(0).toUpperCase() + res.status.slice(1)}
                                </span>
                            </div>

                            <div className="grid grid-cols-2 gap-3 mb-4">
                                <div className="p-3 rounded-xl bg-surface border border-border-subtle flex items-center gap-3">
                                    <Users size={16} className="text-text-muted" />
                                    <div>
                                        <p className="text-[10px] text-text-muted">Guests</p>
                                        <p className="text-sm font-bold text-text-primary">{res.guests} People</p>
                                    </div>
                                </div>
                                <div className="p-3 rounded-xl bg-surface border border-border-subtle flex items-center gap-3">
                                    <Clock size={16} className="text-text-muted" />
                                    <div>
                                        <p className="text-[10px] text-text-muted">Table</p>
                                        <p className="text-sm font-bold text-text-primary">{res.table}</p>
                                    </div>
                                </div>
                            </div>

                            <div className="flex gap-2">
                                {res.status === "pending" && (
                                    <>
                                        <button onClick={() => handleStatusUpdate(res.id, "confirmed")} className="flex-1 py-2 rounded-lg bg-emerald-500/10 text-emerald-400 text-xs font-bold hover:bg-emerald-500/20 transition-colors">Confirm</button>
                                        <button onClick={() => handleStatusUpdate(res.id, "cancelled")} className="flex-1 py-2 rounded-lg bg-red-500/10 text-red-400 text-xs font-bold hover:bg-red-500/20 transition-colors">Cancel</button>
                                    </>
                                )}
                                {res.status === "confirmed" && (
                                    <button onClick={() => handleStatusUpdate(res.id, "seated")} className="flex-1 py-2 rounded-lg bg-blue-500/10 text-blue-400 text-xs font-bold hover:bg-blue-500/20 transition-colors">Mark Seated</button>
                                )}
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}
