import { useEffect, useState } from 'react';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts';
import { movieService } from '../services/movieService';
import { theatreService } from '../services/theatreService';
import { showtimeService } from '../services/showtimeService';
import { bookingService } from '../services/bookingService';
import DataTable from '../components/shared/DataTable';
import StatusBadge from '../components/shared/StatusBadge';
import LoadingSkeleton from '../components/shared/LoadingSkeleton';
import { formatCurrency, formatDateTime, getUserName, groupBookingsByMonth, isToday } from '../utils/format';

function StatCard({ label, value, loading }) {
  return (
    <div className="card" style={{ padding: '22px 24px' }}>
      <p style={{ margin: 0, fontSize: 13, color: 'var(--text-muted)' }}>{label}</p>
      {loading ? (
        <div style={{ marginTop: 10 }}>
          <LoadingSkeleton height={32} width="60%" />
        </div>
      ) : (
        <p style={{ margin: '10px 0 0', fontSize: 28, fontWeight: 700 }}>{value}</p>
      )}
    </div>
  );
}

export default function DashboardPage() {
  const [loading, setLoading] = useState(true);
  const [stats, setStats] = useState({ movies: 0, showtimes: 0, revenue: 0, bookings: 0 });
  const [bookings, setBookings] = useState([]);
  const [chartData, setChartData] = useState([]);

  useEffect(() => {
    Promise.all([
      movieService.getAll(),
      theatreService.getAll(),
      showtimeService.getAll(),
      bookingService.getAll(),
    ]).then(([movies, , showtimes, allBookings]) => {
      const upcoming = showtimes.filter((s) => s.status === 'upcoming').length;
      const todayBookings = allBookings.filter((b) => isToday(b.booking_time));
      const todayRevenue = todayBookings.reduce((sum, b) => sum + Number(b.total_amount ?? 0), 0);

      setStats({
        movies: movies.length,
        showtimes: upcoming,
        revenue: todayRevenue,
        bookings: allBookings.length,
      });
      setBookings(allBookings.slice(0, 10));
      setChartData(groupBookingsByMonth(allBookings));
    }).finally(() => setLoading(false));
  }, []);

  const columns = [
    { key: 'booking_id', label: 'ID' },
    { key: 'user', label: 'User', render: (row) => getUserName(row.user) },
    { key: 'showtime_id', label: 'Showtime' },
    { key: 'ticket_total', label: 'Tickets', render: (row) => formatCurrency(row.ticket_total) },
    { key: 'food_total', label: 'Food', render: (row) => formatCurrency(row.food_total) },
    { key: 'total_amount', label: 'Total', render: (row) => formatCurrency(row.total_amount) },
    { key: 'status', label: 'Status', render: (row) => <StatusBadge status={row.status} /> },
  ];

  return (
    <div>
      <h1 style={{ margin: '0 0 28px', fontSize: 24, fontWeight: 700 }}>Dashboard</h1>

      <div className="grid-stats">
        <StatCard label="Total Movies" value={stats.movies} loading={loading} />
        <StatCard label="Active Showtimes" value={stats.showtimes} loading={loading} />
        <StatCard label="Today's Revenue" value={formatCurrency(stats.revenue)} loading={loading} />
        <StatCard label="Total Bookings" value={stats.bookings} loading={loading} />
      </div>

      <div className="dashboard-grid">
        <div>
          <h2 style={{ margin: '0 0 16px', fontSize: 16, fontWeight: 600 }}>Recent Bookings</h2>
          <DataTable columns={columns} data={bookings} loading={loading} emptyMessage="No bookings yet" />
        </div>

        <div className="card" style={{ padding: '20px 24px' }}>
          <h2 style={{ margin: '0 0 20px', fontSize: 16, fontWeight: 600 }}>Revenue Trend</h2>
          {loading ? (
            <LoadingSkeleton height={240} />
          ) : (
            <ResponsiveContainer width="100%" height={240}>
              <BarChart data={chartData}>
                <XAxis dataKey="label" tick={{ fill: '#8A8F9E', fontSize: 12 }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fill: '#8A8F9E', fontSize: 12 }} axisLine={false} tickLine={false} />
                <Tooltip
                  contentStyle={{ background: '#13161C', border: '1px solid #1E2128', borderRadius: 8 }}
                  labelStyle={{ color: '#fff' }}
                  formatter={(v) => [formatCurrency(v), 'Revenue']}
                />
                <Bar dataKey="revenue" fill="#C8F135" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          )}
        </div>
      </div>
    </div>
  );
}
