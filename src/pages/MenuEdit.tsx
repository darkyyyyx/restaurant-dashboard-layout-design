import { useState, useRef } from "react";
import { Header } from "@/components/Header";
import { useData, MenuItem } from "@/context/DataContext";
import { cn } from "@/utils/cn";
import { Search, Plus, Edit3, Image as ImageIcon, Star, X, Tag, DollarSign, Clock, ChefHat, Globe, Smartphone, Monitor } from "lucide-react";

export function MenuEdit() {
    const { menuItems, setMenuItems } = useData();
    const [editingItem, setEditingItem] = useState<MenuItem | null>(null);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const scrollContainerRef = useRef<HTMLDivElement>(null);

    const categories = ["Mains", "Starters", "Desserts", "Drinks", "Sides"]; // Fixed order or derived
    const groupedItems = categories.map(cat => ({
        name: cat,
        items: menuItems.filter(i => i.category === cat)
    })).filter(g => g.items.length > 0);

    const handleEdit = (item: MenuItem) => {
        setEditingItem(item);
        setIsModalOpen(true);
    };

    const handleAddNew = (category?: string) => {
        setEditingItem({
            id: `M${Date.now()}`,
            name: "",
            description: "",
            price: 0,
            category: category || "Mains",
            available: true,
            ratings: 0,
            reviews: 0,
            costPrice: 0,
            prepTime: 15,
            ingredients: [],
            dietaryTags: []
        });
        setIsModalOpen(true);
    };

    const handleSave = () => {
        if (!editingItem) return;
        setMenuItems(prev => {
            const titleExists = prev.find(i => i.id === editingItem.id);
            if (titleExists) return prev.map(i => i.id === editingItem.id ? editingItem : i);
            return [...prev, editingItem];
        });
        setIsModalOpen(false);
    };

    const scrollToCategory = (catName: string) => {
        const element = document.getElementById(`cat-${catName}`);
        if (element && scrollContainerRef.current) {
            scrollContainerRef.current.scrollTo({
                top: element.offsetTop - 20,
                behavior: "smooth"
            });
        }
    };

    return (
        <div className="min-h-screen relative flex flex-col">
            <Header title="Menu Editor" subtitle="Live website editor. Click any item to modify." />

            <div className="flex-1 px-8 pb-8 flex flex-col lg:flex-row gap-8 overflow-hidden h-[calc(100vh-140px)]">

                {/* Sidebar Navigation */}
                <div className="hidden lg:block w-64 shrink-0 space-y-4">
                    <button onClick={() => handleAddNew()} className="w-full flex items-center justify-center gap-2 py-3 bg-accent text-white rounded-xl text-xs font-bold shadow-lg shadow-accent/20 hover:bg-accent-glow transition-all">
                        <Plus size={14} /> Add New Item
                    </button>

                    <div className="panel p-4">
                        <h3 className="text-xs font-bold text-text-muted uppercase mb-3 px-2">Sections</h3>
                        <div className="space-y-1">
                            {groupedItems.map(group => (
                                <button
                                    key={group.name}
                                    onClick={() => scrollToCategory(group.name)}
                                    className="w-full text-left px-4 py-2.5 rounded-lg text-sm font-medium text-text-secondary hover:bg-surface hover:text-text-primary transition-colors flex justify-between items-center group"
                                >
                                    {group.name}
                                    <span className="text-[10px] bg-surface-raised px-1.5 py-0.5 rounded text-text-muted group-hover:text-text-primary">{group.items.length}</span>
                                </button>
                            ))}
                        </div>
                    </div>

                    <div className="panel p-4">
                        <h3 className="text-xs font-bold text-text-muted uppercase mb-3 px-2">Preview Mode</h3>
                        <div className="flex gap-2">
                            <button className="flex-1 py-2 bg-accent/10 border border-accent/50 text-accent rounded-lg flex items-center justify-center"><Monitor size={16} /></button>
                            <button className="flex-1 py-2 bg-surface text-text-muted border border-border-subtle rounded-lg flex items-center justify-center hover:text-text-primary"><Smartphone size={16} /></button>
                        </div>
                    </div>
                </div>

                {/* Categories Mobile */}
                <div className="lg:hidden flex overflow-x-auto gap-2 pb-2 shrink-0">
                    {groupedItems.map(group => (
                        <button
                            key={group.name}
                            onClick={() => scrollToCategory(group.name)}
                            className="px-4 py-2 rounded-full bg-surface text-text-secondary border border-border-subtle text-xs font-bold whitespace-nowrap"
                        >
                            {group.name}
                        </button>
                    ))}
                </div>

                {/* Live Website Preview Container */}
                <div className="flex-1 bg-slab-light rounded-2xl border border-border-subtle shadow-2xl overflow-hidden flex flex-col relative">
                    {/* Mock Browser Header */}
                    <div className="bg-surface border-b border-border-subtle p-3 flex items-center gap-4 shrink-0">
                        <div className="flex gap-1.5">
                            <div className="w-2.5 h-2.5 rounded-full bg-red-500/50" />
                            <div className="w-2.5 h-2.5 rounded-full bg-amber-500/50" />
                            <div className="w-2.5 h-2.5 rounded-full bg-emerald-500/50" />
                        </div>
                        <div className="flex-1 bg-slab-light rounded-md py-1 px-3 text-[10px] text-text-muted flex items-center gap-2 justify-center font-mono">
                            <Globe size={10} /> www.lumina-restaurant.com/menu
                        </div>
                    </div>

                    {/* Scrollable Content Area */}
                    <div className="flex-1 overflow-y-auto scrollbar-hide p-8 relative" ref={scrollContainerRef}>
                        {/* Hero Section Mock */}
                        <div className="w-full h-48 rounded-xl bg-gradient-to-r from-orange-900/40 to-slate-900/40 border border-white/5 mb-10 flex flex-col items-center justify-center text-center p-6 relative overflow-hidden group">
                            <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&q=80')] bg-cover bg-center opacity-20" />
                            <div className="relative z-10">
                                <h1 className="text-3xl font-bold text-white mb-2 font-serif italic">Our Menu</h1>
                                <p className="text-white/60 text-sm max-w-md mx-auto">Hand-crafted dishes made with locally sourced ingredients and passion.</p>
                            </div>
                            <button className="absolute top-2 right-2 p-2 bg-black/50 backdrop-blur-sm rounded-full text-white/50 opacity-0 group-hover:opacity-100 transition-opacity hover:text-white">
                                <Edit3 size={14} />
                            </button>
                        </div>

                        {/* Menu Sections */}
                        <div className="max-w-3xl mx-auto space-y-16 pb-20">
                            {groupedItems.map(group => (
                                <div key={group.name} id={`cat-${group.name}`} className="relative">
                                    <h2 className="text-2xl font-bold text-text-primary mb-6 border-b border-white/5 pb-2 sticky top-0 bg-slab-light/95 backdrop-blur-sm z-10 max-w-fit pr-8">
                                        {group.name}
                                        <button onClick={() => handleAddNew(group.name)} className="absolute right-0 top-1/2 -translate-y-1/2 p-1.5 rounded-full bg-surface border border-border-subtle text-text-muted opacity-0 hover:opacity-100 transition-opacity hover:text-accent">
                                            <Plus size={12} />
                                        </button>
                                    </h2>

                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-10">
                                        {group.items.map(item => (
                                            <div
                                                key={item.id}
                                                onClick={() => handleEdit(item)}
                                                className="group relative flex gap-4 p-3 -m-3 rounded-xl hover:bg-white/5 transition-colors cursor-pointer border border-transparent hover:border-white/5"
                                            >
                                                {/* Image */}
                                                <div className="w-24 h-24 rounded-lg bg-surface-raised shrink-0 overflow-hidden relative">
                                                    {item.image ? (
                                                        <img src={item.image} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                                                    ) : (
                                                        <div className="w-full h-full flex items-center justify-center text-text-muted"><ImageIcon size={20} /></div>
                                                    )}
                                                    {!item.available && (
                                                        <div className="absolute inset-0 bg-black/70 flex items-center justify-center text-[10px] uppercase font-bold text-white tracking-widest">
                                                            Sold Out
                                                        </div>
                                                    )}
                                                </div>

                                                {/* Content */}
                                                <div className="flex-1 flex flex-col">
                                                    <div className="flex justify-between items-start">
                                                        <h3 className="font-bold text-text-primary text-base group-hover:text-accent transition-colors">{item.name}</h3>
                                                        <span className="font-bold text-text-primary">${item.price}</span>
                                                    </div>
                                                    <p className="text-sm text-text-secondary mt-1 line-clamp-2 leading-relaxed">{item.description}</p>

                                                    <div className="mt-auto pt-2 flex items-center gap-3">
                                                        {item.dietaryTags?.map(tag => (
                                                            <span key={tag} className="text-[9px] font-bold uppercase tracking-wider text-text-muted border border-border-subtle px-1.5 py-0.5 rounded">{tag}</span>
                                                        ))}
                                                        {item.prepTime && <span className="text-[10px] text-text-muted flex items-center gap-1"><Clock size={10} /> {item.prepTime}m</span>}
                                                    </div>
                                                </div>

                                                {/* Hover Edit Icon */}
                                                <div className="absolute top-2 right-2 w-6 h-6 rounded-full bg-accent text-white flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all scale-90 group-hover:scale-100 shadow-lg">
                                                    <Edit3 size={10} />
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>

            </div>

            {/* Shared Edit Modal (Reused) */}
            {isModalOpen && editingItem && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4 animate-in fade-in duration-200">
                    <div className="bg-slab-light border border-border-subtle rounded-2xl w-full max-w-2xl max-h-[90vh] overflow-y-auto shadow-2xl">
                        <div className="p-6 border-b border-border-subtle flex justify-between items-center sticky top-0 bg-slab-light z-10">
                            <h2 className="text-xl font-bold text-text-primary">{editingItem.id.startsWith("M") && editingItem.name ? "Edit Item" : "New Item"}</h2>
                            <button onClick={() => setIsModalOpen(false)} className="text-text-muted hover:text-text-primary"><X size={20} /></button>
                        </div>

                        <div className="p-6 space-y-6">
                            <div className="flex gap-6">
                                <div className="w-32 h-32 rounded-xl bg-surface-raised border border-border-subtle flex items-center justify-center shrink-0">
                                    <ImageIcon size={32} className="text-text-muted opacity-50" />
                                </div>
                                <div className="flex-1 space-y-4">
                                    <div>
                                        <label className="text-[10px] font-bold text-text-secondary uppercase tracking-wider mb-1 block">Item Name</label>
                                        <input
                                            type="text"
                                            value={editingItem.name}
                                            onChange={(e) => setEditingItem({ ...editingItem, name: e.target.value })}
                                            className="w-full bg-surface border border-border-subtle rounded-lg px-4 py-2 text-text-primary text-sm focus:border-accent outline-none"
                                            placeholder="e.g. Margherita Pizza"
                                        />
                                    </div>
                                    <div>
                                        <label className="text-[10px] font-bold text-text-secondary uppercase tracking-wider mb-1 block">Category</label>
                                        <select
                                            value={editingItem.category}
                                            onChange={(e) => setEditingItem({ ...editingItem, category: e.target.value })}
                                            className="w-full bg-surface border border-border-subtle rounded-lg px-4 py-2 text-text-primary text-sm focus:border-accent outline-none"
                                        >
                                            {categories.map(c => <option key={c} value={c}>{c}</option>)}
                                        </select>
                                    </div>
                                </div>
                            </div>

                            <div>
                                <label className="text-[10px] font-bold text-text-secondary uppercase tracking-wider mb-1 block">Description</label>
                                <textarea
                                    value={editingItem.description}
                                    onChange={(e) => setEditingItem({ ...editingItem, description: e.target.value })}
                                    className="w-full bg-surface border border-border-subtle rounded-lg px-4 py-2 text-text-primary text-sm focus:border-accent outline-none h-20 resize-none"
                                />
                            </div>

                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <label className="text-[10px] font-bold text-text-secondary uppercase tracking-wider mb-1 block flex items-center gap-1"><DollarSign size={10} /> Selling Price</label>
                                    <input
                                        type="number"
                                        value={editingItem.price}
                                        onChange={(e) => setEditingItem({ ...editingItem, price: Number(e.target.value) })}
                                        className="w-full bg-surface border border-border-subtle rounded-lg px-4 py-2 text-text-primary text-sm focus:border-accent outline-none"
                                    />
                                </div>
                                <div>
                                    <label className="text-[10px] font-bold text-text-secondary uppercase tracking-wider mb-1 block flex items-center gap-1"><Tag size={10} /> Cost Price</label>
                                    <input
                                        type="number"
                                        value={editingItem.costPrice || 0}
                                        onChange={(e) => setEditingItem({ ...editingItem, costPrice: Number(e.target.value) })}
                                        className="w-full bg-surface border border-border-subtle rounded-lg px-4 py-2 text-text-primary text-sm focus:border-accent outline-none"
                                    />
                                </div>
                            </div>

                            <div>
                                <label className="text-[10px] font-bold text-text-secondary uppercase tracking-wider mb-1 block flex items-center gap-1"><Clock size={10} /> Prep Time (mins)</label>
                                <div className="flex items-center gap-4">
                                    <input
                                        type="range"
                                        min="5" max="60" step="5"
                                        value={editingItem.prepTime || 15}
                                        onChange={(e) => setEditingItem({ ...editingItem, prepTime: Number(e.target.value) })}
                                        className="flex-1 accent-accent"
                                    />
                                    <span className="text-sm font-bold text-text-primary w-12 text-right">{editingItem.prepTime || 15}m</span>
                                </div>
                            </div>

                            <div>
                                <label className="text-[10px] font-bold text-text-secondary uppercase tracking-wider mb-1 block flex items-center gap-1"><ChefHat size={10} /> Ingredients (comma separated)</label>
                                <input
                                    type="text"
                                    value={editingItem.ingredients?.join(", ") || ""}
                                    onChange={(e) => setEditingItem({ ...editingItem, ingredients: e.target.value.split(",").map(s => s.trim()) })}
                                    className="w-full bg-surface border border-border-subtle rounded-lg px-4 py-2 text-text-primary text-sm focus:border-accent outline-none"
                                    placeholder="Flour, Tomato, Mozzarella..."
                                />
                            </div>
                        </div>

                        <div className="p-6 border-t border-border-subtle flex justify-end gap-3 sticky bottom-0 bg-slab-light z-10">
                            <button onClick={() => setIsModalOpen(false)} className="px-6 py-2 rounded-lg text-sm font-bold text-text-secondary hover:text-text-primary transition-colors">Cancel</button>
                            <button onClick={handleSave} className="px-6 py-2 rounded-lg bg-accent text-white text-sm font-bold hover:bg-accent-glow transition-all">Save Item</button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}
