"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Home, Bookmark, Gift, Coffee, Clock, LogOut, Plus } from "lucide-react";

const navItems = [
  { href: "/dashboard", label: "Home", icon: Home },
  { href: "/dashboard/favorites", label: "Favorite", icon: Bookmark },
  { href: "/dashboard/bonuses", label: "Bonuses", icon: Gift },
  { href: "/dashboard/food", label: "Food And Drinks", icon: Coffee },
  { href: "/dashboard/reminders", label: "Reminder", icon: Clock, badge: "3" },
];

export default function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="w-72 flex flex-col justify-between bg-[#13151B] p-6 select-none">
      <div>
        <div className="mb-8 flex items-center gap-3 pl-2">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#C8F046] shadow-[0_0_15px_rgba(200,240,70,0.3)]">
            <span className="text-xl font-black tracking-tighter text-black">cc</span>
          </div>
          <h1 className="text-xl font-bold tracking-widest text-[#C8F046]">CINEMACITY</h1>
        </div>

        <div className="mb-6 rounded-2xl border border-gray-800/40 bg-[#1C1E24] p-4 shadow-lg">
          <div className="mb-4 flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-gray-700 bg-gradient-to-tr from-gray-700 to-gray-900 font-bold text-white">
              N
            </div>
            <div>
              <h3 className="text-sm font-bold tracking-wide">Nikitin Team</h3>
              <p className="text-[11px] font-medium text-gray-500">+185 55 65 45 85</p>
            </div>
          </div>

          <div className="flex items-center justify-between rounded-xl border border-gray-800/30 bg-[#13151B] p-3">
            <div>
              <p className="text-[10px] font-semibold uppercase tracking-wider text-gray-500">Balance</p>
              <p className="text-base font-black tracking-tight text-[#C8F046]">$56,00</p>
            </div>
            <button className="flex h-8 w-8 items-center justify-center rounded-full bg-[#C8F046] text-black shadow-md transition hover:scale-105 active:scale-95">
              <Plus size={16} strokeWidth={3} />
            </button>
          </div>
        </div>

        <nav className="space-y-1.5">
          {navItems.map((item) => {
            const active = pathname === item.href;
            const Icon = item.icon;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`flex w-full items-center justify-between rounded-2xl px-4 py-3.5 transition ${
                  active
                    ? "bg-[#C8F046] font-bold text-black shadow-[0_4px_20px_rgba(200,240,70,0.25)]"
                    : "text-gray-400 hover:bg-[#1C1E24]/50 hover:text-white"
                }`}
              >
                <span className="flex items-center gap-4">
                  <Icon size={20} className={active ? "text-black" : "group-hover:text-[#C8F046]"} />
                  <span className="text-sm tracking-wide">{item.label}</span>
                </span>
                {item.badge ? (
                  <span className="min-w-5 rounded-full bg-[#C8F046] px-2 py-0.5 text-center text-xs font-black text-black shadow-sm">
                    {item.badge}
                  </span>
                ) : null}
              </Link>
            );
          })}
        </nav>
      </div>

      <button className="group flex items-center gap-3 px-4 py-2 text-sm font-medium text-gray-400 transition hover:text-white">
        <LogOut size={18} className="text-[#C8F046] transition group-hover:translate-x-0.5" />
        <span>Logout</span>
      </button>
    </aside>
  );
}