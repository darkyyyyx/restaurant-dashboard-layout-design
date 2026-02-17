import { Header } from "@/components/Header";
import { Sparkles, TrendingUp, AlertTriangle, ArrowRight } from "lucide-react";
import { cn } from "@/utils/cn";

export function Suggestions() {
    const suggestions = [
        {
            type: "trend",
            title: "Promote 'Spicy  Burger'",
            description: "This item has seen a 20% increase in orders this week but has low visibility on the menu.",
            action: "Move to 'Featured'",
            icon: <TrendingUp size={18} />,
            color: "text-emerald-400",
            bg: "bg-emerald-500/10",
            border: "border-emerald-500/20"
        },
        {
            type: "staff",
            title: "Staff Training Recommended",
            description: "Server 'Sarah Jenkins' has received 3 complaints about slow service during peak hours.",
            action: "Schedule Training",
            icon: <AlertTriangle size={18} />,
            color: "text-amber-400",
            bg: "bg-amber-500/10",
            border: "border-amber-500/20"
        },
        {
            type: "inventory",
            title: "Low Stock Alert",
            description: "Based on current consumption rates, 'Truffle Oil' will run out in 2 days.",
            action: "Reorder Now",
            icon: <Sparkles size={18} />,
            color: "text-blue-400",
            bg: "bg-blue-500/10",
            border: "border-blue-500/20"
        }
    ];

    return (
        <div className="min-h-screen">
            <Header title="Smart Suggestions" subtitle="AI-driven insights for restaurant improvement." />

            <div className="px-8 pb-8">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {suggestions.map((s, i) => (
                        <div key={i} className={cn("panel p-6 border-l-4", s.border.replace("border", "border-l"))}>
                            <div className="flex justify-between items-start mb-4">
                                <div className={cn("w-10 h-10 rounded-full flex items-center justify-center", s.bg, s.color)}>
                                    {s.icon}
                                </div>
                                <span className="text-[10px] font-bold uppercase tracking-wider text-text-muted bg-surface px-2 py-1 rounded border border-border-subtle">{s.type}</span>
                            </div>

                            <h3 className="font-bold text-text-primary text-lg mb-2">{s.title}</h3>
                            <p className="text-sm text-text-secondary leading-relaxed mb-6 h-12 line-clamp-2">
                                {s.description}
                            </p>

                            <button className="w-full py-3 rounded-xl bg-surface border border-border-subtle text-text-primary text-xs font-bold hover:bg-surface-raised hover:border-accent/30 hover:text-accent transition-all flex items-center justify-center gap-2 group">
                                {s.action} <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
                            </button>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}
