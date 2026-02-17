import { useState } from "react";
import { Header } from "@/components/Header";
import { useData } from "@/context/DataContext";
import { cn } from "@/utils/cn";
import { ArrowUpDown, Star, TrendingUp, DollarSign, Target, HelpCircle, Anchor, Zap } from "lucide-react";
import { Tooltip as ReactTooltip } from 'react-tooltip';

export function Items() {
    const { menuItems } = useData();
    const [sortKey, setSortKey] = useState<"name" | "price" | "ratings" | "sales" | "margin">("sales");

    // Mock performance data using the new costPrice from context or fallback
    const itemsWithStats = menuItems.map(item => {
        const sales = Math.floor(Math.random() * 500) + 50; // Mock sales count
        const cost = item.costPrice || (item.price * 0.3); // Mock cost if missing (30%)
        const margin = item.price - cost;
        const totalRevenue = sales * item.price;
        const totalProfit = sales * margin;

        return {
            ...item,
            sales,
            cost,
            margin,
            totalRevenue,
            totalProfit
        };
    });

    // Calculate averages for Matrix subdivision
    const avgSales = itemsWithStats.reduce((acc, i) => acc + i.sales, 0) / itemsWithStats.length;
    const avgMargin = itemsWithStats.reduce((acc, i) => acc + i.margin, 0) / itemsWithStats.length;

    const getMatrixCategory = (item: typeof itemsWithStats[0]) => {
        if (item.sales >= avgSales && item.margin >= avgMargin) return { label: "Star", icon: <Star size={12} fill="currentColor" />, color: "text-amber-400 bg-amber-500/10 border-amber-500/20", desc: "High Pop, High Margin" };
        if (item.sales >= avgSales && item.margin < avgMargin) return { label: "Plowhorse", icon: <Anchor size={12} />, color: "text-blue-400 bg-blue-500/10 border-blue-500/20", desc: "High Pop, Low Margin" };
        if (item.sales < avgSales && item.margin >= avgMargin) return { label: "Puzzle", icon: <HelpCircle size={12} />, color: "text-violet-400 bg-violet-500/10 border-violet-500/20", desc: "Low Pop, High Margin" };
        return { label: "Dog", icon: <Target size={12} />, color: "text-red-400 bg-red-500/10 border-red-500/20", desc: "Low Pop, Low Margin" };
    };

    const sortedItems = [...itemsWithStats].sort((a, b) => {
        if (sortKey === "name") return a.name.localeCompare(b.name);
        return b[sortKey] - a[sortKey];
    });

    return (
        <div className="min-h-screen">
            <Header title="Items Performance" subtitle="Menu engineering and profitability analysis." />

            <div className="px-8 pb-8 space-y-6">
                {/* Menu Engineering Matrix */}
                <div className="panel p-6">
                    <div className="flex justify-between items-start mb-6">
                        <div>
                            <h3 className="text-lg font-bold text-text-primary">Menu Engineering Matrix</h3>
                            <p className="text-xs text-text-muted">Analyze item performance based on Popularity vs Profitability.</p>
                        </div>
                    </div>

                    <div className="grid grid-cols-2 gap-4 h-[300px] relative">
                        {/* Quadrants */}
                        <div className="bg-surface-raised/50 border border-border-subtle rounded-xl p-4 relative hover:bg-surface-raised transition-colors flex flex-col items-center justify-center text-center">
                            <span className="absolute top-2 left-2 text-[10px] font-bold text-text-muted">High Sales, Low Margin</span>
                            <div className="flex items-center gap-2 mb-2 text-blue-400"><Anchor size={20} /> <span className="font-bold">Plowhorses</span></div>
                            <div className="flex flex-wrap justify-center gap-1">
                                {itemsWithStats.filter(i => getMatrixCategory(i).label === "Plowhorse").map(i => (
                                    <div key={i.id} className="w-6 h-6 rounded-full bg-blue-500 hover:scale-110 transition-transform cursor-pointer overflow-hidden border border-white/20" data-tooltip-id="matrix-tooltip" data-tooltip-content={`${i.name} ($${i.margin.toFixed(2)} mgn)`}>
                                        {i.image && <img src={i.image} className="w-full h-full object-cover" />}
                                    </div>
                                ))}
                            </div>
                        </div>
                        <div className="bg-surface-raised/50 border border-border-subtle rounded-xl p-4 relative hover:bg-surface-raised transition-colors flex flex-col items-center justify-center text-center">
                            <span className="absolute top-2 right-2 text-[10px] font-bold text-text-muted">High Sales, High Margin</span>
                            <div className="flex items-center gap-2 mb-2 text-amber-400"><Star size={20} fill="currentColor" /> <span className="font-bold">Stars</span></div>
                            <div className="flex flex-wrap justify-center gap-1">
                                {itemsWithStats.filter(i => getMatrixCategory(i).label === "Star").map(i => (
                                    <div key={i.id} className="w-6 h-6 rounded-full bg-amber-500 hover:scale-110 transition-transform cursor-pointer overflow-hidden border border-white/20" data-tooltip-id="matrix-tooltip" data-tooltip-content={`${i.name} ($${i.margin.toFixed(2)} mgn)`}>
                                        {i.image && <img src={i.image} className="w-full h-full object-cover" />}
                                    </div>
                                ))}
                            </div>
                        </div>
                        <div className="bg-surface-raised/50 border border-border-subtle rounded-xl p-4 relative hover:bg-surface-raised transition-colors flex flex-col items-center justify-center text-center">
                            <span className="absolute bottom-2 left-2 text-[10px] font-bold text-text-muted">Low Sales, Low Margin</span>
                            <div className="flex items-center gap-2 mb-2 text-red-400"><Target size={20} /> <span className="font-bold">Dogs</span></div>
                            <div className="flex flex-wrap justify-center gap-1">
                                {itemsWithStats.filter(i => getMatrixCategory(i).label === "Dog").map(i => (
                                    <div key={i.id} className="w-6 h-6 rounded-full bg-red-500 hover:scale-110 transition-transform cursor-pointer overflow-hidden border border-white/20" data-tooltip-id="matrix-tooltip" data-tooltip-content={`${i.name} ($${i.margin.toFixed(2)} mgn)`}>
                                        {i.image && <img src={i.image} className="w-full h-full object-cover" />}
                                    </div>
                                ))}
                            </div>
                        </div>
                        <div className="bg-surface-raised/50 border border-border-subtle rounded-xl p-4 relative hover:bg-surface-raised transition-colors flex flex-col items-center justify-center text-center">
                            <span className="absolute bottom-2 right-2 text-[10px] font-bold text-text-muted">Low Sales, High Margin</span>
                            <div className="flex items-center gap-2 mb-2 text-violet-400"><HelpCircle size={20} /> <span className="font-bold">Puzzles</span></div>
                            <div className="flex flex-wrap justify-center gap-1">
                                {itemsWithStats.filter(i => getMatrixCategory(i).label === "Puzzle").map(i => (
                                    <div key={i.id} className="w-6 h-6 rounded-full bg-violet-500 hover:scale-110 transition-transform cursor-pointer overflow-hidden border border-white/20" data-tooltip-id="matrix-tooltip" data-tooltip-content={`${i.name} ($${i.margin.toFixed(2)} mgn)`}>
                                        {i.image && <img src={i.image} className="w-full h-full object-cover" />}
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* Axes Labels */}
                        <div className="absolute inset-0 pointer-events-none flex items-center justify-center">
                            <div className="h-full w-px bg-border-subtle/50" />
                            <div className="h-px w-full bg-border-subtle/50 absolute" />
                        </div>
                    </div>
                    <ReactTooltip id="matrix-tooltip" className="z-50 text-xs font-bold" />
                </div>

                <div className="panel p-0 overflow-hidden">
                    <table className="w-full text-left text-sm text-text-secondary">
                        <thead className="bg-surface-raised text-text-muted text-xs uppercase tracking-wider font-semibold border-b border-border-subtle">
                            <tr>
                                <th className="px-6 py-4 cursor-pointer hover:text-text-primary transition-colors" onClick={() => setSortKey("name")}>Item Details <ArrowUpDown size={10} className="inline ml-1" /></th>
                                <th className="px-6 py-4 text-center">Analyzed Type</th>
                                <th className="px-6 py-4 text-right cursor-pointer hover:text-text-primary transition-colors" onClick={() => setSortKey("price")}>Price</th>
                                <th className="px-6 py-4 text-right cursor-pointer hover:text-text-primary transition-colors" onClick={() => setSortKey("margin")}>Margin</th>
                                <th className="px-6 py-4 text-right cursor-pointer hover:text-text-primary transition-colors" onClick={() => setSortKey("sales")}>Sales Qty <ArrowUpDown size={10} className="inline ml-1" /></th>
                                <th className="px-6 py-4 text-right">Total Profit</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-border-subtle">
                            {sortedItems.map((item, index) => {
                                const cat = getMatrixCategory(item);
                                return (
                                    <tr key={item.id} className="hover:bg-white/5 transition-colors">
                                        <td className="px-6 py-4">
                                            <div className="flex items-center gap-3">
                                                <div className="w-9 h-9 rounded-lg bg-surface-raised overflow-hidden shrink-0">
                                                    {item.image && <img src={item.image} className="w-full h-full object-cover" />}
                                                </div>
                                                <div>
                                                    <p className="font-bold text-text-primary">{item.name}</p>
                                                    <div className="flex items-center gap-1.5 mt-0.5">
                                                        <span className="text-[10px] text-text-muted">{item.category}</span>
                                                        {item.dietaryTags?.map(tag => (
                                                            <span key={tag} className="text-[8px] bg-surface border border-border-subtle px-1 rounded text-text-secondary">{tag}</span>
                                                        ))}
                                                    </div>
                                                </div>
                                            </div>
                                        </td>
                                        <td className="px-6 py-4 text-center">
                                            <span className={cn("px-2.5 py-1 rounded-full text-[10px] font-bold border inline-flex items-center gap-1", cat.color)}>
                                                {cat.icon} {cat.label}
                                            </span>
                                        </td>
                                        <td className="px-6 py-4 text-right font-medium text-text-muted">${item.price}</td>
                                        <td className="px-6 py-4 text-right">
                                            <div className="flex flex-col items-end">
                                                <span className="text-emerald-400 font-bold">${item.margin.toFixed(2)}</span>
                                                <span className="text-[10px] text-text-muted">{((item.margin / item.price) * 100).toFixed(0)}%</span>
                                            </div>
                                        </td>
                                        <td className="px-6 py-4 text-right font-bold text-text-primary">{item.sales}</td>
                                        <td className="px-6 py-4 text-right font-bold text-emerald-400">${item.totalProfit.toLocaleString()}</td>
                                    </tr>
                                )
                            })}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
}
