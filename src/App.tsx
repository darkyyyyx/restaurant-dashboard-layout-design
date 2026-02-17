import { Routes, Route, Navigate } from "react-router-dom";
import { Sidebar } from "@/components/Sidebar";
import { Dashboard } from "@/pages/Dashboard";
import { LiveOrders } from "@/pages/LiveOrders";
import { Customers } from "@/pages/Customers";
import { TotalOrders } from "@/pages/TotalOrders";
import { Reservations } from "@/pages/Reservations";
import { MenuEdit } from "@/pages/MenuEdit";
import { Staff } from "@/pages/Staff";
import { Analytics } from "@/pages/Analytics";
import { Items } from "@/pages/Items";
import { Suggestions } from "@/pages/Suggestions";
import { DataProvider } from "@/context/DataContext";

export function App() {
  return (
    <DataProvider>
      <div className="flex min-h-screen bg-slab">
        <Sidebar />
        <main className="ml-[76px] flex-1 p-3 pr-3 pb-3">
          <div className="min-h-[calc(100vh-24px)] rounded-3xl bg-slab-light border border-border-subtle shadow-[0_0_80px_rgba(0,0,0,0.3)] overflow-hidden">
            <Routes>
              <Route path="/" element={<Dashboard />} />
              <Route path="/orders" element={<LiveOrders />} />
              <Route path="/tables" element={<TotalOrders />} />
              <Route path="/reservations" element={<Reservations />} />
              <Route path="/menu" element={<MenuEdit />} />
              <Route path="/staff" element={<Staff />} />
              <Route path="/analytics" element={<Analytics />} />
              <Route path="/items" element={<Items />} />
              <Route path="/suggestions" element={<Suggestions />} />
              <Route path="/customers" element={<Customers />} />
              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
          </div>
        </main>
      </div>
    </DataProvider>
  );
}
