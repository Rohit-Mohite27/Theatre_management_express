import { Search, Scan, MapPin, Bell } from "lucide-react";

export default function Navbar() {
  return (
    <header className="flex w-full items-center justify-between px-8 pb-4 pt-6 select-none">
      <div className="relative w-96">
        <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500" size={18} />
        <input
          type="text"
          placeholder="Type to Search..."
          className="w-full rounded-full border border-gray-800/20 bg-[#1A1C23] py-3.5 pl-12 pr-4 text-sm text-gray-200 shadow-inner transition placeholder-gray-500 focus:outline-none focus:ring-1 focus:ring-[#C8F046]/40"
        />
      </div>

      <div className="flex items-center gap-3">
        <button className="flex items-center gap-2 rounded-full border border-gray-800/30 bg-[#1A1C23] px-5 py-3 text-xs font-semibold tracking-wide text-gray-400 transition hover:text-white">
          <Scan size={15} className="text-[#C8F046]" />
          Easy skan by phone
        </button>

        <button className="flex h-11 w-11 items-center justify-center rounded-full border border-gray-800/30 bg-[#1A1C23] text-gray-400 transition hover:text-white">
          <MapPin size={18} />
        </button>

        <button className="relative flex h-11 w-11 items-center justify-center rounded-full border border-gray-800/30 bg-[#1A1C23] text-gray-400 transition hover:text-white">
          <Bell size={18} />
          <span className="absolute right-0.5 top-0.5 flex h-4 w-4 items-center justify-center rounded-full border-2 border-[#0C0D11] bg-[#C8F046] text-[9px] font-black text-black shadow-md">
            5
          </span>
        </button>
      </div>
    </header>
  );
}