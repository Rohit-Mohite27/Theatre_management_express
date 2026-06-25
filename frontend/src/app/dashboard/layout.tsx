import Sidebar from "@/components/Sidebar";
import Navbar from "@/components/Navbar";

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex min-h-screen bg-[#0C0D11]">
      <Sidebar />
      <main className="flex-1 overflow-hidden">
        <Navbar />
        <div className="dashboard-ambient min-h-[calc(100vh-88px)] rounded-tl-[32px] border-l border-t border-gray-800/30 p-6">
          {children}
        </div>
      </main>
    </div>
  );
}