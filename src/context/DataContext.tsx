
import React, { createContext, useContext, useState, ReactNode } from "react";

// --- Types ---
export type OrderStatus = "new" | "preparing" | "ready" | "dining" | "completed" | "cancelled";
export type OrderType = "dine-in" | "takeaway" | "delivery";

export interface OrderItem { name: string; qty: number; price: number; notes?: string; }
export interface Order {
    id: string; customer: string; phone: string; type: OrderType; table?: string; address?: string;
    items: OrderItem[]; total: number; status: OrderStatus; time: string; minutesAgo: number;
}

export interface MenuItem {
    id: string; name: string; description: string; price: number; category: string;
    image?: string; available: boolean; ratings: number; reviews: number;
    costPrice?: number; ingredients?: string[]; dietaryTags?: string[]; prepTime?: number;
}

export interface StaffMember {
    id: string; name: string; role: string; status: "active" | "break" | "off";
    avatar: string; rating: number; complaints: number;
}

export interface Reservation {
    id: string; name: string; time: string; guests: number; table: string; status: "confirmed" | "seated" | "cancelled" | "pending"; phone: string;
}



interface DataContextType {
    orders: Order[];
    setOrders: React.Dispatch<React.SetStateAction<Order[]>>;
    menuItems: MenuItem[];
    setMenuItems: React.Dispatch<React.SetStateAction<MenuItem[]>>;
    staff: StaffMember[];
    setStaff: React.Dispatch<React.SetStateAction<StaffMember[]>>;
    reservations: Reservation[];
    setReservations: React.Dispatch<React.SetStateAction<Reservation[]>>;

    addOrder: (order: Order) => void;
    updateOrderStatus: (id: string, status: OrderStatus) => void;
}

const DataContext = createContext<DataContextType | undefined>(undefined);

// --- Mock Data ---
const initialOrders: Order[] = [
    { id: "ORD-1042", customer: "Alice Monroe", phone: "+1 555-0123", type: "dine-in", table: "T5", items: [{ name: "Margherita Pizza", qty: 1, price: 15 }, { name: "Caesar Salad", qty: 1, price: 10 }, { name: "Sparkling Water", qty: 2, price: 4 }], total: 33, status: "new", time: "12:45 PM", minutesAgo: 2 },
    { id: "ORD-1041", customer: "Bob Chen", phone: "+1 555-0456", type: "delivery", address: "742 Evergreen Terrace", items: [{ name: "Grilled Salmon", qty: 1, price: 25 }, { name: "Pasta Carbonara", qty: 1, price: 15 }, { name: "Tiramisu", qty: 2, price: 9 }], total: 58, status: "new", time: "12:42 PM", minutesAgo: 5 },
    { id: "ORD-1040", customer: "Carol Davis", phone: "+1 555-0789", type: "takeaway", items: [{ name: "Chicken Parmesan", qty: 2, price: 18 }, { name: "Garlic Bread", qty: 1, price: 6 }], total: 42, status: "preparing", time: "12:38 PM", minutesAgo: 9 },
    { id: "ORD-1039", customer: "Dan Foster", phone: "+1 555-0321", type: "dine-in", table: "T2", items: [{ name: "Ribeye Steak", qty: 1, price: 32, notes: "Medium-rare" }, { name: "Truffle Fries", qty: 1, price: 12 }, { name: "House Red Wine", qty: 2, price: 14 }], total: 72, status: "preparing", time: "12:30 PM", minutesAgo: 17 },
    { id: "ORD-1038", customer: "Eva Grant", phone: "+1 555-0654", type: "delivery", address: "123 Oak Street", items: [{ name: "Veggie Burger", qty: 3, price: 14 }, { name: "Sweet Potato Fries", qty: 3, price: 7 }, { name: "Milkshake", qty: 3, price: 6 }], total: 81, status: "completed", time: "12:15 PM", minutesAgo: 32 },
    { id: "ORD-1037", customer: "Frank Hill", phone: "+1 555-0987", type: "dine-in", table: "T8", items: [{ name: "Seafood Risotto", qty: 1, price: 22 }, { name: "Bruschetta", qty: 1, price: 8 }], total: 30, status: "dining", time: "12:00 PM", minutesAgo: 47 },
];

const initialMenu: MenuItem[] = [
    { id: "M1", name: "Margherita Pizza", description: "Classic tomato and mozzarella", price: 15, category: "Mains", available: true, ratings: 4.5, reviews: 120, costPrice: 5, ingredients: ["Flour", "Tomato", "Mozzarella", "Basil"], dietaryTags: ["Vegetarian"], prepTime: 15 },
    { id: "M2", name: "Grilled Salmon", description: "Fresh atlantic salmon with herbs", price: 25, category: "Mains", available: true, ratings: 4.8, reviews: 85, costPrice: 12, ingredients: ["Salmon", "Lemon", "Dill", "Asparagus"], dietaryTags: ["GF", "Pescatarian"], prepTime: 20 },
    { id: "M3", name: "Tiramisu", description: "Classic Italian dessert", price: 9, category: "Desserts", available: true, ratings: 4.9, reviews: 200, costPrice: 3, ingredients: ["Coffee", "Mascarpone", "Cocoa", "Ladyfingers"], dietaryTags: ["Vegetarian"], prepTime: 10 },
    { id: "M4", name: "Caesar Salad", description: "Romaine lettuce with croutons", price: 10, category: "Starters", available: true, ratings: 4.3, reviews: 90, costPrice: 3.5, ingredients: ["Lettuce", "Croutons", "Parmesan", "Caesar Dressing"], dietaryTags: [], prepTime: 8 },
    { id: "M5", name: "Ribeye Steak", description: "Premium beef cut", price: 32, category: "Mains", available: true, ratings: 4.7, reviews: 150, costPrice: 15, ingredients: ["Beef Ribeye", "Thyme", "Garlic", "Butter"], dietaryTags: ["GF"], prepTime: 25 },
];

const initialStaff: StaffMember[] = [
    { id: "S1", name: "Sarah Jenkins", role: "Waitress", status: "active", avatar: "SJ", rating: 4.8, complaints: 0 },
    { id: "S2", name: "Mike Ross", role: "Chef", status: "active", avatar: "MR", rating: 4.9, complaints: 1 },
    { id: "S3", name: "Jessica Pearson", role: "Manager", status: "active", avatar: "JP", rating: 5.0, complaints: 0 },
    { id: "S4", name: "Louis Litt", role: "Waiter", status: "break", avatar: "LL", rating: 4.2, complaints: 5 },
];

const initialReservations: Reservation[] = [
    { id: "R1", name: "John Wick", time: "19:00", guests: 2, table: "T1", status: "confirmed", phone: "555-0001" },
    { id: "R2", name: "Tony Stark", time: "20:00", guests: 4, table: "T5", status: "pending", phone: "555-0002" },
];



export function DataProvider({ children }: { children: ReactNode }) {
    const [orders, setOrders] = useState<Order[]>(initialOrders);
    const [menuItems, setMenuItems] = useState<MenuItem[]>(initialMenu);
    const [staff, setStaff] = useState<StaffMember[]>(initialStaff);
    const [reservations, setReservations] = useState<Reservation[]>(initialReservations);

    const addOrder = (order: Order) => {
        setOrders(prev => [order, ...prev]);
    };

    const updateOrderStatus = (id: string, status: OrderStatus) => {
        setOrders(prev => prev.map(o => o.id === id ? { ...o, status } : o));
    };

    return (
        <DataContext.Provider value={{
            orders, setOrders,
            menuItems, setMenuItems,
            staff, setStaff,
            reservations, setReservations,
            addOrder, updateOrderStatus
        }}>
            {children}
        </DataContext.Provider>
    );
}

export function useData() {
    const context = useContext(DataContext);
    if (!context) throw new Error("useData must be used within a DataProvider");
    return context;
}
