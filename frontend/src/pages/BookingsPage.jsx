import { useState } from 'react';
import { bookingService } from '../services/bookingService';
import { useAsyncData } from '../hooks/useAsyncData';
import PageHeader from '../components/shared/PageHeader';
import DataTable from '../components/shared/DataTable';
import StatusBadge from '../components/shared/StatusBadge';
import SideDrawer from '../components/shared/SideDrawer';
import FormField from '../components/shared/FormField';
import { formatCurrency, formatDateTime, getUserName, toDateInputValue } from '../utils/format';
import toast from 'react-hot-toast';
import { getErrorMessage } from '../services/api';

const STATUSES = ['confirmed', 'pending', 'cancelled'];

export default function BookingsPage() {
  const { data: bookings, loading, refetch } = useAsyncData(() => bookingService.getAll());
  const [statusFilter, setStatusFilter] = useState('');
  const [dateFrom, setDateFrom] = useState('');
  const [dateTo, setDateTo] = useState('');
  const [selected, setSelected] = useState(null);
  const [updating, setUpdating] = useState(false);

  const filtered = bookings.filter((b) => {
    if (statusFilter && b.status !== statusFilter) return false;
    const d = toDateInputValue(b.booking_time);
    if (dateFrom && d < dateFrom) return false;
    if (dateTo && d > dateTo) return false;
    return true;
  });

  const handleStatusUpdate = async (status) => {
    if (!selected) return;
    setUpdating(true);
    try {
      const updated = await bookingService.update(selected.booking_id, { status });
      setSelected(updated);
      refetch();
      toast.success('Status updated');
    } catch (err) {
      toast.error(getErrorMessage(err));
    } finally {
      setUpdating(false);
    }
  };

  const columns = [
    { key: 'booking_id', label: 'ID' },
    {
      key: 'user',
      label: 'User',
      render: (row) => row.user ? getUserName(row.user) : `User #${row.user_id}`,
    },
    { key: 'showtime_id', label: 'Showtime' },
    { key: 'booking_time', label: 'Booked', render: (row) => formatDateTime(row.booking_time) },
    { key: 'ticket_total', label: 'Tickets', render: (row) => formatCurrency(row.ticket_total) },
    { key: 'food_total', label: 'Food', render: (row) => formatCurrency(row.food_total) },
    { key: 'total_amount', label: 'Total', render: (row) => formatCurrency(row.total_amount) },
    { key: 'status', label: 'Status', render: (row) => <StatusBadge status={row.status} /> },
    {
      key: 'actions',
      label: 'Actions',
      render: (row) => (
        <button className="btn btn-ghost btn-sm" onClick={() => setSelected(row)}>View</button>
      ),
    },
  ];

  return (
    <div>
      <PageHeader title="Bookings" subtitle={`${bookings.length} total bookings`} />

      <div className="filters-bar">
        <select value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)}>
          <option value="">All Statuses</option>
          {STATUSES.map((s) => <option key={s} value={s}>{s}</option>)}
        </select>
        <input type="date" value={dateFrom} onChange={(e) => setDateFrom(e.target.value)} placeholder="From" />
        <input type="date" value={dateTo} onChange={(e) => setDateTo(e.target.value)} placeholder="To" />
      </div>

      <DataTable columns={columns} data={filtered} loading={loading} />

      <SideDrawer open={!!selected} onClose={() => setSelected(null)} title={`Booking #${selected?.booking_id}`}>
        {selected && (
          <div className="form-grid">
            <DetailRow label="Booking ID" value={selected.booking_id} />
            <DetailRow label="User" value={selected.user ? getUserName(selected.user) : `User #${selected.user_id}`} />
            <DetailRow label="Showtime ID" value={selected.showtime_id} />
            <DetailRow label="Booking Time" value={formatDateTime(selected.booking_time)} />
            <DetailRow label="Ticket Total" value={formatCurrency(selected.ticket_total)} />
            <DetailRow label="Food Total" value={formatCurrency(selected.food_total)} />
            <DetailRow label="Total Amount" value={formatCurrency(selected.total_amount)} />
            <DetailRow label="Status" value={<StatusBadge status={selected.status} />} />
            <DetailRow label="Created" value={formatDateTime(selected.created_at)} />

            <FormField label="Update Status">
              <select
                value={selected.status}
                onChange={(e) => handleStatusUpdate(e.target.value)}
                disabled={updating}
              >
                {STATUSES.map((s) => <option key={s} value={s}>{s}</option>)}
              </select>
            </FormField>
          </div>
        )}
      </SideDrawer>
    </div>
  );
}

function DetailRow({ label, value }) {
  return (
    <div>
      <p style={{ margin: '0 0 4px', fontSize: 12, color: 'var(--text-muted)' }}>{label}</p>
      <p style={{ margin: 0, fontSize: 14 }}>{value}</p>
    </div>
  );
}
