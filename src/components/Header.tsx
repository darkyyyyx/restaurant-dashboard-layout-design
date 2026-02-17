import { Bell, Search, Calendar } from "lucide-react";

interface HeaderProps {
  title: string;
  subtitle: string;
}

export function Header({ title, subtitle }: HeaderProps) {
  const today = new Date().toLocaleDateString("en-US", {
    weekday: "short",
    month: "short",
    day: "numeric",
  });

  return (
    <header className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between px-8 py-6">
      <div>
        <h1 className="text-2xl font-bold text-text-primary tracking-tight">{title}</h1>
        <p className="text-sm text-text-muted mt-1">{subtitle}</p>
      </div>
      <div className="flex items-center gap-3">
        <div className="flex items-center gap-2 text-xs text-text-muted bg-surface rounded-full px-4 py-2 border border-border-subtle">
          <Calendar size={13} className="text-text-muted" />
          {today}
        </div>
        <div className="relative">
          <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-text-muted" />
          <input
            type="text"
            placeholder="Search..."
            className="h-9 w-44 rounded-full border border-border-subtle bg-surface pl-9 pr-4 text-xs text-text-primary placeholder-text-muted outline-none focus:border-accent/30 focus:ring-1 focus:ring-accent/20 transition-all"
          />
        </div>
        <button className="relative flex h-9 w-9 items-center justify-center rounded-full border border-border-subtle bg-surface text-text-muted hover:text-accent hover:border-accent/20 transition-all">
          <Bell size={15} />
          <span className="absolute -right-0.5 -top-0.5 flex h-3.5 w-3.5 items-center justify-center rounded-full bg-accent text-[8px] font-bold text-white ring-2 ring-slab">
            3
          </span>
        </button>
      </div>
    </header>
  );
}
