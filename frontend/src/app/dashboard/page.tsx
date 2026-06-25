import StatCard from "@/components/StatCard";
import BookingsTable from "@/components/BookingsTable";
import RevenueChart from "@/components/RevenueChart";

export default function DashboardPage() {
  return (
    <div className="space-y-6">
      {/* Stat Cards Grid Row */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard 
          title="Total Shows" 
          value="24" 
          description="Active and upcoming shows" 
        />
        <StatCard 
          title="Bookings Today" 
          value="186" 
          description="Tickets booked today" 
        />
        <StatCard 
          title="Revenue" 
          value="$12,450" 
          description="Today's total earnings" 
        />
        <StatCard 
          title="Customers" 
          value="4,320" 
          description="Registered platform users" 
        />
      </div>

      {/* Main Complex Data Row Split */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        <div className="lg:col-span-8">
          <BookingsTable />
        </div>
        <div className="lg:col-span-4">
          <RevenueChart />
        </div>
      </div>
    </div>
  );
}