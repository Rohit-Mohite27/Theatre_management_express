export default function RevenueChart() {
    return (
      <div className="rounded-2xl border border-gray-800/40 bg-[#16181E] p-6 shadow-lg h-full flex flex-col justify-between">
        <div>
          <h3 className="text-base font-bold tracking-wide text-white">
            Revenue Trend
          </h3>
          <p className="text-xs text-gray-500 font-medium mt-1">
            Monthly financial breakdown
          </p>
        </div>
        
        {/* Graphical Chart Placeholder System */}
        <div className="my-6 flex h-40 items-end justify-between gap-2 px-2">
          {[40, 65, 50, 85, 70, 95, 60].map((height, i) => (
            <div key={i} className="group relative flex flex-1 flex-col items-center">
              <div 
                style={{ height: `${height}%` }}
                className="w-full rounded-t-md bg-gradient-to-t from-[#C8F046]/10 to-[#C8F046] opacity-75 group-hover:opacity-100 transition shadow-[0_0_10px_rgba(200,240,70,0.15)]"
              />
            </div>
          ))}
        </div>
        
        <p className="text-[11px] font-semibold text-gray-600 tracking-wide uppercase">
          Interactive chart visual
        </p>
      </div>
    );
  }