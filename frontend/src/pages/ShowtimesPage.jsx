import { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { IconPlus } from '@tabler/icons-react';
import { showtimeService } from '../services/showtimeService';
import { movieService } from '../services/movieService';
import { screenService } from '../services/screenService';
import { movieVariantService } from '../services/movieVariantService';
import { useAsyncData, useCrud } from '../hooks/useAsyncData';
import PageHeader from '../components/shared/PageHeader';
import DataTable from '../components/shared/DataTable';
import StatusBadge from '../components/shared/StatusBadge';
import ConfirmModal from '../components/shared/ConfirmModal';
import { formatDateTime, toDateInputValue } from '../utils/format';

const STATUSES = ['upcoming', 'ongoing', 'completed', 'cancelled'];

export default function ShowtimesPage() {
  const { data: showtimes, loading, refetch } = useAsyncData(() => showtimeService.getAll());
  const { data: movies } = useAsyncData(() => movieService.getAll());
  const { data: screens } = useAsyncData(() => screenService.getAll());
  const { data: variants } = useAsyncData(() => movieVariantService.getAll());
  const { remove, deleting } = useCrud(showtimeService, { entityName: 'Showtime', onSuccess: refetch });

  const [statusFilter, setStatusFilter] = useState('');
  const [movieFilter, setMovieFilter] = useState('');
  const [dateFilter, setDateFilter] = useState('');
  const [deleteId, setDeleteId] = useState(null);

  const movieMap = useMemo(() => Object.fromEntries(movies.map((m) => [m.movie_id, m.movie_name])), [movies]);
  const screenMap = useMemo(() => Object.fromEntries(screens.map((s) => [s.screen_id, s])), [screens]);
  const variantMap = useMemo(() => Object.fromEntries(variants.map((v) => [v.movie_variant_id, v])), [variants]);

  const filtered = showtimes.filter((s) => {
    if (statusFilter && s.status !== statusFilter) return false;
    if (movieFilter && s.movie_id !== Number(movieFilter)) return false;
    if (dateFilter && toDateInputValue(s.start_time) !== dateFilter) return false;
    return true;
  });

  const getScreenLabel = (screenId) => {
    const screen = screenMap[screenId];
    if (!screen) return '—';
    const theatreName = screen.theatre?.theatre_name || '';
    return `Screen ${screen.screen_no} — ${theatreName}`;
  };

  const getVariantLabel = (variantId) => {
    if (!variantId) return '—';
    const v = variantMap[variantId];
    return v ? `${v.language} / ${v.format}` : '—';
  };

  const columns = [
    { key: 'showtime_id', label: 'ID' },
    { key: 'movie', label: 'Movie', render: (row) => movieMap[row.movie_id] || '—' },
    { key: 'screen', label: 'Screen', render: (row) => getScreenLabel(row.screen_id) },
    { key: 'variant', label: 'Variant', render: (row) => getVariantLabel(row.movie_variant_id) },
    { key: 'start_time', label: 'Start', render: (row) => formatDateTime(row.start_time) },
    { key: 'end_time', label: 'End', render: (row) => formatDateTime(row.end_time) },
    { key: 'status', label: 'Status', render: (row) => <StatusBadge status={row.status} /> },
    {
      key: 'actions',
      label: 'Actions',
      render: (row) => (
        <div style={{ display: 'flex', gap: 8 }}>
          <Link to={`/dashboard/showtimes/${row.showtime_id}/edit`} className="btn btn-ghost btn-sm">Edit</Link>
          <button className="btn btn-danger btn-sm" onClick={() => setDeleteId(row.showtime_id)}>Delete</button>
        </div>
      ),
    },
  ];

  return (
    <div>
      <PageHeader
        title="Showtimes"
        subtitle={`${showtimes.length} showtimes`}
        action={
          <Link to="/dashboard/showtimes/new" className="btn btn-accent">
            <IconPlus size={16} /> Add Showtime
          </Link>
        }
      />

      <div className="filters-bar">
        <select value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)}>
          <option value="">All Statuses</option>
          {STATUSES.map((s) => <option key={s} value={s}>{s}</option>)}
        </select>
        <select value={movieFilter} onChange={(e) => setMovieFilter(e.target.value)}>
          <option value="">All Movies</option>
          {movies.map((m) => <option key={m.movie_id} value={m.movie_id}>{m.movie_name}</option>)}
        </select>
        <input type="date" value={dateFilter} onChange={(e) => setDateFilter(e.target.value)} />
        {(statusFilter || movieFilter || dateFilter) && (
          <button className="btn btn-ghost btn-sm" onClick={() => { setStatusFilter(''); setMovieFilter(''); setDateFilter(''); }}>
            Clear
          </button>
        )}
      </div>

      <DataTable columns={columns} data={filtered} loading={loading} />

      {deleteId && (
        <ConfirmModal
          title="Delete Showtime"
          message="Are you sure you want to delete this showtime?"
          onConfirm={async () => { await remove(deleteId); setDeleteId(null); }}
          onCancel={() => setDeleteId(null)}
          loading={deleting}
        />
      )}
    </div>
  );
}
