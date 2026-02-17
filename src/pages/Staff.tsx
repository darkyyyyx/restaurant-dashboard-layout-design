import { useState } from "react";
import { Header } from "@/components/Header";
import { useData, StaffMember } from "@/context/DataContext";
import { cn } from "@/utils/cn";
import { Star, MessageSquare, Clock, ShieldCheck, MoreHorizontal, TrendingUp, AlertCircle } from "lucide-react";

export function Staff() {
    const { staff } = useData();
    const [selectedStaff, setSelectedStaff] = useState<StaffMember | null>(null);

    const statusColors = {
        active: "text-emerald-400 bg-emerald-500/10 border-emerald-500/20",
        break: "text-amber-400 bg-amber-500/10 border-amber-500/20",
        off: "text-text-muted bg-surface border-border-subtle",
    };

    return (
        <div className="min-h-screen">
            <Header title="Staff Management" subtitle="Manage team performance and availability." />

            <div className="px-8 pb-8 flex flex-col xl:flex-row gap-6">
                {/* Staff Grid */}
                <div className="flex-1 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-2 2xl:grid-cols-3 gap-4 h-fit">
                    {staff.map(member => (
                        <div
                            key={member.id}
                            onClick={() => setSelectedStaff(member)}
                            className={cn(
                                "panel p-5 cursor-pointer transition-all hover:scale-[1.01]",
                                selectedStaff?.id === member.id ? "ring-1 ring-accent/50" : ""
                            )}
                        >
                            <div className="flex justify-between items-start mb-4">
                                <div className="flex items-center gap-3">
                                    <div className="w-12 h-12 rounded-full bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center text-sm font-bold text-white shadow-lg shadow-indigo-500/20">
                                        {member.avatar}
                                    </div>
                                    <div>
                                        <h3 className="font-bold text-text-primary">{member.name}</h3>
                                        <p className="text-xs text-text-secondary">{member.role}</p>
                                    </div>
                                </div>
                                <button className="text-text-muted hover:text-text-primary"><MoreHorizontal size={16} /></button>
                            </div>

                            <div className="flex items-center gap-3 mb-4 text-xs text-text-secondary">
                                <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-surface border border-border-subtle">
                                    <Star size={10} className="text-amber-400 fill-amber-400" />
                                    <span className="font-bold text-text-primary">{member.rating}</span>
                                </div>
                                <div className={cn("px-2.5 py-1 rounded-full font-bold border capitalize", statusColors[member.status])}>
                                    {member.status}
                                </div>
                            </div>

                            <div className="grid grid-cols-2 gap-2 text-[10px] text-text-muted border-t border-border-subtle pt-3">
                                <div className="flex items-center gap-1.5"><Clock size={12} /> Shift: 8h 30m</div>
                                <div className="flex items-center gap-1.5"><ShieldCheck size={12} /> Level 3 Access</div>
                            </div>
                        </div>
                    ))}
                </div>

                {/* Staff Detail Panel */}
                <div className="w-full xl:w-[400px] shrink-0">
                    {selectedStaff ? (
                        <div className="panel p-6 sticky top-6">
                            <div className="flex flex-col items-center mb-6">
                                <div className="w-20 h-20 rounded-full bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center text-2xl font-bold text-white shadow-xl shadow-indigo-500/30 mb-4">
                                    {selectedStaff.avatar}
                                </div>
                                <h2 className="text-xl font-bold text-text-primary">{selectedStaff.name}</h2>
                                <p className="text-sm text-text-secondary">{selectedStaff.role} · ID: {selectedStaff.id}</p>
                                <div className={cn("mt-3 px-3 py-1 rounded-full text-xs font-bold border capitalize", statusColors[selectedStaff.status])}>
                                    {selectedStaff.status}
                                </div>
                            </div>

                            <div className="grid grid-cols-3 gap-2 mb-6">
                                <div className="p-3 bg-surface rounded-xl border border-border-subtle text-center">
                                    <div className="text-amber-400 font-bold text-lg">{selectedStaff.rating}</div>
                                    <div className="text-[9px] text-text-muted uppercase tracking-wider">Rating</div>
                                </div>
                                <div className="p-3 bg-surface rounded-xl border border-border-subtle text-center">
                                    <div className="text-text-primary font-bold text-lg">142</div>
                                    <div className="text-[9px] text-text-muted uppercase tracking-wider">Orders</div>
                                </div>
                                <div className="p-3 bg-surface rounded-xl border border-border-subtle text-center">
                                    <div className="text-red-400 font-bold text-lg">{selectedStaff.complaints}</div>
                                    <div className="text-[9px] text-text-muted uppercase tracking-wider">Issues</div>
                                </div>
                            </div>

                            <div className="mb-6">
                                <h3 className="text-xs font-bold text-text-secondary uppercase mb-3 flex items-center gap-2"><TrendingUp size={12} /> Work Report</h3>
                                <div className="space-y-3">
                                    <div>
                                        <div className="flex justify-between text-xs mb-1">
                                            <span className="text-text-muted">Attendance</span>
                                            <span className="text-emerald-400 font-bold">98%</span>
                                        </div>
                                        <div className="h-1.5 bg-surface-raised rounded-full overflow-hidden">
                                            <div className="h-full bg-emerald-500 w-[98%] rounded-full" />
                                        </div>
                                    </div>
                                    <div>
                                        <div className="flex justify-between text-xs mb-1">
                                            <span className="text-text-muted">Order Accuracy</span>
                                            <span className="text-blue-400 font-bold">95%</span>
                                        </div>
                                        <div className="h-1.5 bg-surface-raised rounded-full overflow-hidden">
                                            <div className="h-full bg-blue-500 w-[95%] rounded-full" />
                                        </div>
                                    </div>
                                    <div>
                                        <div className="flex justify-between text-xs mb-1">
                                            <span className="text-text-muted">Speed</span>
                                            <span className="text-amber-400 font-bold">88%</span>
                                        </div>
                                        <div className="h-1.5 bg-surface-raised rounded-full overflow-hidden">
                                            <div className="h-full bg-amber-500 w-[88%] rounded-full" />
                                        </div>
                                    </div>
                                </div>
                            </div>

                            <div>
                                <h3 className="text-xs font-bold text-text-secondary uppercase mb-3 flex items-center gap-2"><MessageSquare size={12} /> Recent Reviews</h3>
                                <div className="space-y-3">
                                    <div className="p-3 rounded-lg bg-surface border border-border-subtle">
                                        <div className="flex justify-between items-start mb-1">
                                            <div className="flex text-amber-400"><Star size={10} fill="currentColor" /><Star size={10} fill="currentColor" /><Star size={10} fill="currentColor" /><Star size={10} fill="currentColor" /><Star size={10} fill="currentColor" /></div>
                                            <span className="text-[9px] text-text-muted">2 days ago</span>
                                        </div>
                                        <p className="text-xs text-text-secondary italic">"Amazing service, very attentive and polite."</p>
                                    </div>
                                    <div className="p-3 rounded-lg bg-surface border border-border-subtle">
                                        <div className="flex justify-between items-start mb-1">
                                            <div className="flex text-amber-400"><Star size={10} fill="currentColor" /><Star size={10} fill="currentColor" /><Star size={10} fill="currentColor" /><Star size={10} fill="currentColor" /></div>
                                            <span className="text-[9px] text-text-muted">5 days ago</span>
                                        </div>
                                        <p className="text-xs text-text-secondary italic">"Good, but forgot the extra napkins."</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    ) : (
                        <div className="panel p-10 flex flex-col items-center justify-center text-center h-full border-dashed border-2 border-border-subtle/50 bg-transparent shadow-none">
                            <AlertCircle size={32} className="text-text-muted mb-4 opacity-50" />
                            <p className="text-text-secondary font-medium">Select a staff member</p>
                            <p className="text-xs text-text-muted max-w-[200px] mt-1">View detailed performance metrics, work reports, and customer reviews.</p>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}
