interface StatCardProps {
    title: string;
    value: string | number;
    description: string;
  }
  
  export default function StatCard({ title, value, description }: StatCardProps) {
    return (
      <div className="rounded-2xl border border-gray-800/40 bg-[#16181E] p-6 shadow-md transition hover:border-[#C8F046]/30">
        <p className="text-xs font-semibold uppercase tracking-wider text-gray-500">
          {title}
        </p>
        <p className="mt-2 text-3xl font-black tracking-tight text-[#C8F046]">
          {value}
        </p>
        <p className="mt-1 text-xs font-medium text-gray-400">
          {description}
        </p>
      </div>
    );
  }