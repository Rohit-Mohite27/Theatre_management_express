import { useState } from 'react';
import { IconPlus } from '@tabler/icons-react';
import { movieVariantService } from '../services/movieVariantService';
import { movieService } from '../services/movieService';
import { useAsyncData, useCrud } from '../hooks/useAsyncData';
import PageHeader from '../components/shared/PageHeader';
import DataTable from '../components/shared/DataTable';
import ConfirmModal from '../components/shared/ConfirmModal';
import FormField from '../components/shared/FormField';
import { formatDate } from '../utils/format';

const FORMATS = ['2D', '3D', 'IMAX', '4DX'];

const EMPTY = { movie_id: '', language: '', format: '2D' };

export default function VariantsPage() {
  const { data: variants, loading, refetch } = useAsyncData(() => movieVariantService.getAll());
  const { data: movies } = useAsyncData(() => movieService.getAll());
  const { create, update, remove, deleting } = useCrud(movieVariantService, { entityName: 'Variant', onSuccess: refetch });

  const [modalOpen, setModalOpen] = useState(false);
  const [editItem, setEditItem] = useState(null);
  const [form, setForm] = useState(EMPTY);
  const [saving, setSaving] = useState(false);
  const [deleteId, setDeleteId] = useState(null);
  const [movieSearch, setMovieSearch] = useState('');

  const movieMap = Object.fromEntries(movies.map((m) => [m.movie_id, m.movie_name]));

  const openCreate = () => {
    setEditItem(null);
    setForm(EMPTY);
    setMovieSearch('');
    setModalOpen(true);
  };

  const openEdit = (variant) => {
    setEditItem(variant);
    setForm({
      movie_id: variant.movie_id,
      language: variant.language,
      format: variant.format,
    });
    setMovieSearch('');
    setModalOpen(true);
  };

  const handleSave = async (e) => {
    e.preventDefault();
    setSaving(true);
    const payload = { ...form, movie_id: Number(form.movie_id) };
    try {
      if (editItem) {
        await update(editItem.movie_variant_id, payload);
      } else {
        await create(payload);
      }
      setModalOpen(false);
    } catch {
      // toast handled in useCrud
    } finally {
      setSaving(false);
    }
  };

  const filteredMovies = movies.filter((m) =>
    m.movie_name?.toLowerCase().includes(movieSearch.toLowerCase())
  );

  const columns = [
    { key: 'movie_variant_id', label: 'ID' },
    { key: 'movie_name', label: 'Movie', render: (row) => movieMap[row.movie_id] || '—' },
    { key: 'language', label: 'Language' },
    { key: 'format', label: 'Format' },
    { key: 'created_at', label: 'Created', render: (row) => formatDate(row.created_at) },
    {
      key: 'actions',
      label: 'Actions',
      render: (row) => (
        <div style={{ display: 'flex', gap: 8 }}>
          <button className="btn btn-ghost btn-sm" onClick={() => openEdit(row)}>Edit</button>
          <button className="btn btn-danger btn-sm" onClick={() => setDeleteId(row.movie_variant_id)}>Delete</button>
        </div>
      ),
    },
  ];

  return (
    <div>
      <PageHeader
        title="Movie Variants"
        subtitle="Language and format combinations per movie"
        action={
          <button className="btn btn-accent" onClick={openCreate}>
            <IconPlus size={16} /> Add Variant
          </button>
        }
      />

      <DataTable columns={columns} data={variants} loading={loading} />

      {modalOpen && (
        <div className="modal-overlay" onClick={() => setModalOpen(false)}>
          <div className="modal" onClick={(e) => e.stopPropagation()}>
            <h3 style={{ margin: '0 0 20px' }}>{editItem ? 'Edit Variant' : 'Add Variant'}</h3>
            <form onSubmit={handleSave} className="form-grid">
              <FormField label="Movie" required>
                <input
                  placeholder="Search movies..."
                  value={movieSearch}
                  onChange={(e) => setMovieSearch(e.target.value)}
                  style={{ marginBottom: 8 }}
                />
                <select value={form.movie_id} onChange={(e) => setForm((f) => ({ ...f, movie_id: e.target.value }))} required>
                  <option value="">Select movie</option>
                  {filteredMovies.map((m) => (
                    <option key={m.movie_id} value={m.movie_id}>{m.movie_name}</option>
                  ))}
                </select>
              </FormField>
              <FormField label="Language" required>
                <input value={form.language} onChange={(e) => setForm((f) => ({ ...f, language: e.target.value }))} required />
              </FormField>
              <FormField label="Format" required>
                <select value={form.format} onChange={(e) => setForm((f) => ({ ...f, format: e.target.value }))}>
                  {FORMATS.map((f) => <option key={f} value={f}>{f}</option>)}
                </select>
              </FormField>
              <div style={{ display: 'flex', gap: 12, justifyContent: 'flex-end' }}>
                <button type="button" className="btn btn-ghost" onClick={() => setModalOpen(false)}>Cancel</button>
                <button type="submit" className="btn btn-accent" disabled={saving}>
                  {saving ? 'Saving...' : 'Save'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {deleteId && (
        <ConfirmModal
          title="Delete Variant"
          message="Are you sure you want to delete this variant?"
          onConfirm={async () => { await remove(deleteId); setDeleteId(null); }}
          onCancel={() => setDeleteId(null)}
          loading={deleting}
        />
      )}
    </div>
  );
}
