import { useState } from "react";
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

export type Page = "dashboard" | "orders" | "users" | "total-orders" | "reservations" | "menu" | "staff" | "analytics" | "items" | "feedback" | "suggestions";

export function App() {
  const [currentPage, setCurrentPage] = useState<Page>("dashboard");

  return (
    <DataProvider>
      <div className="flex min-h-screen bg-slab">
        <Sidebar currentPage={currentPage} onNavigate={setCurrentPage} />
        <main className="ml-[76px] flex-1 p-3 pr-3 pb-3">
          <div className="min-h-[calc(100vh-24px)] rounded-3xl bg-slab-light border border-border-subtle shadow-[0_0_80px_rgba(0,0,0,0.3)] overflow-hidden">
            {currentPage === "dashboard" && <Dashboard />}
            {currentPage === "total-orders" && <TotalOrders />}
            {currentPage === "orders" && <LiveOrders />}
            {currentPage === "users" && <Customers />}
            {currentPage === "reservations" && <Reservations />}
            {currentPage === "menu" && <MenuEdit />}
            {currentPage === "staff" && <Staff />}
            {currentPage === "analytics" && <Analytics />}
            {currentPage === "items" && <Items />}
            {currentPage === "suggestions" && <Suggestions />}
          </div>
        </main>
      </div>
    </DataProvider>
  );
}
