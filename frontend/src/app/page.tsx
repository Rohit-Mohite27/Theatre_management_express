import { Play } from 'lucide-react';

export default function DashboardPage() {
  return (
    <div className="grid grid-cols-12 gap-6 h-full w-full pb-6 pr-2 max-w-[1600px] mx-auto dashboard-ambient">
      
      {/* ================= LEFT MAIN CONTAINER ================= */}
      <div className="col-span-8 flex flex-col gap-6">
        
        {/* Main Banner: Mavka Forest Song */}
        <div className="relative h-[270px] bg-gradient-to-tr from-[#162214] to-[#12141C] rounded-[32px] overflow-hidden border border-gray-800/30 shadow-2xl group">
          {/* Ambient image background overlay simulation */}
          <div className="absolute inset-0 bg-cover bg-center mix-blend-luminosity opacity-40 group-hover:scale-102 transition duration-700" style={{ backgroundImage: "url('/assets/mavka-bg.jpg')" }} />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0C0D11] via-black/20 to-transparent" />
          
          {/* "Watch Trailer" Floating Action */}
          <div className="absolute bottom-6 left-6 z-10">
            <button className="flex items-center gap-2 bg-[#C8F046] text-black px-6 py-3 rounded-full text-xs font-black shadow-[0_4px_20px_rgba(200,240,70,0.3)] hover:scale-105 transition">
              Watch the trailer
              <Play size={12} fill="currentColor" strokeWidth={0} />
            </button>
          </div>
          
          {/* Bottom-right inline artwork title badge */}
          <div className="absolute bottom-6 right-8 text-right hidden md:block">
            <span className="text-xs uppercase tracking-widest text-gray-500 font-bold block mb-1">Now Showing</span>
            <h2 className="text-2xl font-black tracking-tight text-white/90">MAVKA</h2>
          </div>
        </div>

        {/* Row of Movie Cards (With the signature image_2553d3.png layout style) */}
        <div className="grid grid-cols-4 gap-4 relative">
          
          {/* Shazam */}
          <div className="bg-[#17191F] rounded-2xl p-2.5 flex flex-col justify-between border border-gray-800/40 h-[190px] cursor-pointer hover:border-[#C8F046]/40 transition shadow-md">
            <div className="w-full h-[110px] bg-gray-800 rounded-xl mb-2 overflow-hidden bg-cover bg-center" style={{ backgroundImage: "url('/assets/shazam.jpg')" }} />
            <div>
              <h4 className="text-[11px] font-bold truncate tracking-wide">Shazam! Fury of the...</h4>
              <p className="text-[9px] text-gray-500 font-medium">Action/Adventure</p>
              <div className="text-[#C8F046] text-[8px] mt-0.5">★★★★★</div>
            </div>
          </div>

          {/* Scream VI */}
          <div className="bg-[#17191F] rounded-2xl p-2.5 flex flex-col justify-between border border-gray-800/40 h-[190px] cursor-pointer hover:border-[#C8F046]/40 transition shadow-md">
            <div className="w-full h-[110px] bg-gray-800 rounded-xl mb-2 overflow-hidden bg-cover bg-center" style={{ backgroundImage: "url('/assets/scream.jpg')" }} />
            <div>
              <h4 className="text-[11px] font-bold truncate tracking-wide">Scream VI</h4>
              <p className="text-[9px] text-gray-500 font-medium">Horror/Mystery</p>
              <div className="text-[#C8F046] text-[8px] mt-0.5">★★★★★</div>
            </div>
          </div>

          {/* Mascarade */}
          <div className="bg-[#17191F] rounded-2xl p-2.5 flex flex-col justify-between border border-gray-800/40 h-[190px] cursor-pointer hover:border-[#C8F046]/40 transition shadow-md">
            <div className="w-full h-[110px] bg-gray-800 rounded-xl mb-2 overflow-hidden bg-cover bg-center" style={{ backgroundImage: "url('/assets/mascarade.jpg')" }} />
            <div>
              <h4 className="text-[11px] font-bold truncate tracking-wide">Mascarade</h4>
              <p className="text-[9px] text-gray-500 font-medium">Comedy/Drama</p>
              <div className="text-[#C8F046] text-[8px] mt-0.5">★★★★★</div>
            </div>
          </div>

          {/* The Ritual Killer (Slightly slanted/offset card overlay from reference image) */}
          <div className="bg-[#17191F] rounded-2xl p-2.5 flex flex-col justify-between border border-gray-700/60 h-[190px] shadow-2xl relative rotate-3 z-10 scale-102 cursor-pointer transition ring-1 ring-[#C8F046]/20">
            <div className="w-full h-[110px] bg-gray-800 rounded-xl mb-2 overflow-hidden bg-cover bg-center" style={{ backgroundImage: "url('/assets/ritual.jpg')" }} />
            <div>
              <h4 className="text-[11px] font-bold truncate tracking-wide text-white">The Ritual Killer</h4>
              <p className="text-[9px] text-gray-400 font-medium">Mystery/Action Thriller</p>
              <div className="text-[#C8F046] text-[8px] mt-0.5">★★★★★</div>
            </div>
          </div>
        </div>

        {/* Concessions / Food And Drinks Panel */}
        <div className="grid grid-cols-2 gap-4 mt-2">
          {/* Combo 1 */}
          <div className="bg-[#16181E] rounded-3xl p-4 flex items-center gap-4 border border-gray-800/30 relative overflow-hidden group">
            <div className="w-16 h-20 bg-gradient-to-b from-amber-600/20 to-transparent rounded-xl flex-shrink-0 flex items-center justify-center border border-gray-800/50">
              🍿🍿
            </div>
            <div className="flex-1 min-w-0">
              <h4 className="text-sm font-bold tracking-wide">Popcorn & Cola</h4>
              <p className="text-xs text-gray-500 font-medium mt-0.5">salt medium</p>
              <div className="flex items-center justify-between mt-3">
                <span className="text-base font-black text-white">$10</span>
                <button className="bg-[#C8F046] text-black text-[10px] font-black px-4 py-1.5 rounded-full hover:scale-105 active:scale-95 transition tracking-wider uppercase">
                  Order
                </button>
              </div>
            </div>
          </div>

          {/* Combo 2 */}
          <div className="bg-[#16181E] rounded-3xl p-4 flex items-center gap-4 border border-gray-800/30 relative overflow-hidden group">
            <div className="w-16 h-20 bg-gradient-to-b from-orange-600/20 to-transparent rounded-xl flex-shrink-0 flex items-center justify-center border border-gray-800/50">
              🍿🍟
            </div>
            <div className="flex-1 min-w-0">
              <h4 className="text-sm font-bold tracking-wide">Popcorn & crips</h4>
              <p className="text-xs text-gray-500 font-medium mt-0.5">cheese medium</p>
              <div className="flex items-center justify-between mt-3">
                <span className="text-base font-black text-white">$12</span>
                <button className="bg-[#C8F046] text-black text-[10px] font-black px-4 py-1.5 rounded-full hover:scale-105 active:scale-95 transition tracking-wider uppercase">
                  Order
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* ================= RIGHT BOOKING COLUMN ================= */}
      <div className="col-span-4 flex flex-col gap-5 relative">
        
        {/* Floating Poster Overlay sticking out the top-right margins */}
        <div className="absolute -top-12 -right-4 w-20 h-28 bg-gray-950 rounded-xl shadow-2xl border border-gray-700/50 rotate-12 z-20 overflow-hidden hidden xl:block transform scale-105 hover:rotate-6 transition">
          <div className="w-full h-full bg-cover bg-center" style={{ backgroundImage: "url('/assets/children.jpg')" }} />
        </div>

        {/* Hall Mapping & Seat Grid Panel */}
        <div className="bg-gradient-to-b from-[#1C1E25] to-[#121319] flex-1 rounded-[32px] p-6 border border-gray-800/50 shadow-2xl relative flex flex-col justify-between">
          <div>
            <div className="flex justify-between items-start mb-6">
              <div>
                <h3 className="text-lg font-black tracking-wide">Mavka: Forest Song</h3>
                <p className="text-xs text-gray-500 font-semibold mt-0.5">14 sessions</p>
              </div>
              <div className="bg-[#C8F046] text-black font-black p-2 rounded-xl flex items-center gap-2 text-center text-[10px] leading-tight shadow-md border border-white/20">
                <span className="text-base">📅</span>
                <div>
                  <p>10:30</p>
                  <p className="text-gray-700 text-[9px]">21 Mar</p>
                </div>
              </div>
            </div>

            {/* Glowing Projected Screen Curve Line */}
            <div className="relative w-full h-12 mt-10 mb-2 flex items-center justify-center">
              <div className="absolute w-5/6 h-full border-t-2 border-[#C8F046]/70 rounded-[100%] blur-[0.5px]" />
              <p className="absolute top-4 text-center text-[#C8F046] text-[10px] font-black tracking-widest uppercase">
                Lux Hall
              </p>
            </div>

            {/* Custom Interactive Sofa Seat Layout Map */}
            <div className="flex flex-col gap-4 items-center justify-center mt-6">
              <div className="flex gap-3">
                <div className="w-7 h-5 bg-gray-800/80 rounded border border-gray-700/50" />
                <div className="w-7 h-5 bg-gray-800/80 rounded border border-gray-700/50" />
                <div className="w-7 h-5 bg-gray-800/80 rounded border border-gray-700/50" />
                <div className="w-7 h-5 bg-gray-800/80 rounded border border-gray-700/50" />
              </div>
              <div className="flex gap-3">
                <div className="w-7 h-5 bg-[#313723] rounded border border-[#C8F046]/30" />
                <div className="w-7 h-5 bg-[#313723] rounded border border-[#C8F046]/30" />
                <div className="w-7 h-5 bg-[#C8F046] rounded shadow-[0_0_8px_rgba(200,240,70,0.5)]" />
                <div className="w-7 h-5 bg-[#C8F046] rounded shadow-[0_0_8px_rgba(200,240,70,0.5)]" />
                <div className="w-7 h-5 bg-gray-800/80 rounded border border-gray-700/50" />
              </div>
              <div className="flex gap-3">
                <div className="w-7 h-5 bg-gray-800/80 rounded border border-gray-700/50" />
                <div className="w-7 h-5 bg-gray-800/80 rounded border border-gray-700/50" />
                <div className="w-7 h-5 bg-gray-800/80 rounded border border-gray-700/50" />
                <div className="w-7 h-5 bg-gray-800/80 rounded border border-gray-700/50" />
              </div>
            </div>
          </div>
        </div>

        {/* Ticket Summary Section (Classic stub cut-out) */}
        <div className="relative bg-[#17191F] rounded-[28px] border border-gray-800/60 p-5 flex justify-between items-center overflow-hidden shadow-xl h-36 ticket-notch-left">
          <div className="flex-1 pr-2 z-10">
            <h3 className="text-sm font-black tracking-wide text-white">Mavka: Forest Song</h3>
            <p className="text-[10px] text-gray-500 font-bold mt-0.5">21th Mar, 10:30</p>
            
            <div className="mt-2.5 space-y-0.5">
              <div className="flex gap-2 text-[11px] font-semibold text-gray-500">
                <span>Hall:</span> <span className="text-gray-300">Lux</span>
              </div>
              <div className="flex gap-2 text-[11px] font-semibold text-gray-500">
                <span>Seats:</span> <span className="text-white font-bold">B7, B8</span>
              </div>
            </div>

            <div className="flex items-center gap-4 mt-3">
              <span className="text-lg font-black text-white tracking-tight">$26</span>
              <button className="bg-[#C8F046] text-black text-xs font-black px-5 py-2.5 rounded-full shadow-lg hover:bg-[#b5da3b] transition tracking-wide whitespace-nowrap">
                Buy tickets
              </button>
            </div>
          </div>

          {/* Graphical side-image right next to ticket split */}
          <div className="w-24 h-full bg-cover bg-center rounded-2xl border-l border-gray-800/40 opacity-80" style={{ backgroundImage: "url('/assets/mavka-portrait.jpg')" }} />
        </div>

      </div>
    </div>
  );
}