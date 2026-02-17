import {
  LayoutDashboard,
  ShoppingBag,
  Users,
  ChefHat,
  LogOut,
  Settings,
  ClipboardList,
  CalendarDays,
  UtensilsCrossed,
  UserCog,
  BarChart3,
  PackageSearch,
  Sparkles,
} from "lucide-react";
import { NavLink } from "react-router-dom";
import { cn } from "@/utils/cn";

const navItems = [
  { path: "/", label: "Dashboard", icon: <LayoutDashboard size={18} /> },
  { path: "/orders", label: "Live Orders", icon: <ShoppingBag size={18} />, badge: 7 },
  { path: "/reservations", label: "Reservations", icon: <CalendarDays size={18} /> },
  { path: "/menu", label: "Menu Editor", icon: <UtensilsCrossed size={18} /> },
  { path: "/staff", label: "Staff", icon: <UserCog size={18} /> },
  { path: "/analytics", label: "Analytics", icon: <BarChart3 size={18} /> },
  { path: "/items", label: "Items", icon: <PackageSearch size={18} /> },
  { path: "/suggestions", label: "Suggestions", icon: <Sparkles size={18} /> },
  { path: "/tables", label: "Total Orders", icon: <ClipboardList size={18} /> },
  { path: "/customers", label: "Customers", icon: <Users size={18} /> },
];

export function Sidebar() {
  return (
    <aside className="nav-spine fixed left-0 top-0 z-50 flex h-screen w-[76px] flex-col items-center py-6">
      {/* Logo — circular */}
      <div className="mb-10">
        <div className="dial-ring flex h-12 w-12 items-center justify-center bg-accent/10">
          <ChefHat size={20} className="text-accent" />
        </div>
      </div>

      {/* Navigation — vertical circles */}
      <nav className="flex flex-1 flex-col items-center gap-3">
        {navItems.map((item) => (
          <div key={item.path} className="relative group">
            <NavLink
              to={item.path}
              className={({ isActive }) =>
                cn(
                  "relative flex h-11 w-11 items-center justify-center rounded-full transition-all duration-300",
                  isActive
                    ? "bg-accent text-white glow-active"
                    : "text-text-muted hover:text-text-secondary hover:bg-surface"
                )
              }
            >
              {item.icon}
              {item.badge && (
                <span className="absolute -top-0.5 -right-0.5 flex h-4 w-4 items-center justify-center rounded-full bg-red-500 text-[8px] font-bold text-white ring-2 ring-[#0c0e14]">
                  {item.badge}
                </span>
              )}
            </NavLink>
            {/* Tooltip */}
            <div className="pointer-events-none absolute left-full top-1/2 -translate-y-1/2 ml-3 whitespace-nowrap rounded-lg bg-surface-raised px-3 py-1.5 text-xs font-medium text-text-primary opacity-0 shadow-lg transition-opacity group-hover:opacity-100">
              {item.label}
              <div className="absolute right-full top-1/2 -translate-y-1/2 border-4 border-transparent border-r-surface-raised" />
            </div>
          </div>
        ))}
      </nav>

      {/* Bottom icons */}
      <div className="flex flex-col items-center gap-3">
        <button className="flex h-11 w-11 items-center justify-center rounded-full text-text-muted hover:text-text-secondary hover:bg-surface transition-all duration-300">
          <Settings size={18} />
        </button>
        <button className="flex h-11 w-11 items-center justify-center rounded-full text-text-muted hover:text-red-400 hover:bg-red-500/10 transition-all duration-300">
          <LogOut size={18} />
        </button>
        {/* Profile avatar — circular */}
        <div className="mt-2 dial-ring flex h-10 w-10 items-center justify-center bg-gradient-to-br from-violet-600 to-indigo-700 text-[11px] font-bold text-white cursor-pointer">
          MR
        </div>
      </div>
    </aside>
  );
}
