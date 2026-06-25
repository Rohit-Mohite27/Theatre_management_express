import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { IconPlus, IconChevronDown, IconChevronRight } from '@tabler/icons-react';
import { theatreService } from '../services/theatreService';
import { screenService } from '../services/screenService';
import { useCrud } from '../hooks/useAsyncData';
import PageHeader from '../components/shared/PageHeader';
import ConfirmModal from '../components/shared/ConfirmModal';
import FormField from '../components/shared/FormField';
import DataTable from '../components/shared/DataTable';
import toast from 'react-hot-toast';
import { getErrorMessage } from '../services/api';

const SCREEN_TYPES = ['Standard', 'IMAX', 'VIP', '4DX'];

export default function TheatresPage() {
  const [theatres, setTheatres] = useState([]);
  const [screens, setScreens] = useState([]);
  const [loading, setLoading] = useState(true);
  const [expanded, setExpanded] = useState({});
  const [deleteTheatreId, setDeleteTheatreId] = useState(null);
  const [deleteScreenId, setDeleteScreenId] = useState(null);
  const [screenModal, setScreenModal] = useState(null);
  const [screenForm, setScreenForm] = useState({ screen_no: '', screen_type: 'Standard' });
  const [saving, setSaving] = useState(false);

  const theatreCrud = useCrud(theatreService, { entityName: 'Theatre', onSuccess: fetchAll });
  const screenCrud = useCrud(screenService, { entityName: 'Screen', onSuccess: fetchAll });

  async function fetchAll() {
    setLoading(true);
    try {
      const [t, s] = await Promise.all([theatreService.getAll(), screenService.getAll()]);
      setTheatres(t);
      setScreens(s);
    } catch (err) {
      toast.error(getErrorMessage(err));
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => { fetchAll(); }, []);

  const screensForTheatre = (theatreId) => screens.filter((s) => s.theatre_id === theatreId);

  const toggle = (id) => setExpanded((e) => ({ ...e, [id]: !e[id] }));

  const openScreenModal = (theatreId) => {
    setScreenForm({ screen_no: '', screen_type: 'Standard' });
    setScreenModal(theatreId);
  };

  const saveScreen = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      await screenCrud.create({
        theatre_id: screenModal,
        screen_no: Number(screenForm.screen_no),
        screen_type: screenForm.screen_type,
      });
      setScreenModal(null);
    } catch {
      // handled
    } finally {
      setSaving(false);
    }
  };

  const screenColumns = (theatreId) => [
    { key: 'screen_no', label: 'Screen #' },
    { key: 'screen_type', label: 'Type' },
    { key: 'screen_id', label: 'ID' },
    {
      key: 'actions',
      label: 'Actions',
      render: (row) => (
        <div style={{ display: 'flex', gap: 8 }}>
          <button className="btn btn-danger btn-sm" onClick={() => setDeleteScreenId(row.screen_id)}>
            Delete
          </button>
        </div>
      ),
    },
  ];

  if (loading && !theatres.length) {
    return <div className="skeleton" style={{ height: 200 }} />;
  }

  return (
    <div>
      <PageHeader
        title="Theatres"
        subtitle={`${theatres.length} theatres`}
        action={
          <Link to="/dashboard/theatres/new" className="btn btn-accent">
            <IconPlus size={16} /> Add Theatre
          </Link>
        }
      />

      {theatres.length === 0 ? (
        <div className="card empty-state">No theatres yet. Add your first theatre.</div>
      ) : (
        theatres.map((theatre) => {
          const theatreScreens = screensForTheatre(theatre.theatre_id);
          const isOpen = expanded[theatre.theatre_id];

          return (
            <div key={theatre.theatre_id} className="accordion-item">
              <div className="accordion-header" onClick={() => toggle(theatre.theatre_id)}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                  {isOpen ? <IconChevronDown size={18} /> : <IconChevronRight size={18} />}
                  <div>
                    <div style={{ fontWeight: 600 }}>{theatre.theatre_name}</div>
                    <div style={{ fontSize: 13, color: 'var(--text-muted)' }}>{theatre.location}</div>
                  </div>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: 12 }} onClick={(e) => e.stopPropagation()}>
                  <span style={{ fontSize: 13, color: 'var(--text-muted)' }}>
                    {theatreScreens.length} screen{theatreScreens.length !== 1 ? 's' : ''}
                  </span>
                  <Link to={`/dashboard/theatres/${theatre.theatre_id}/edit`} className="btn btn-ghost btn-sm">Edit</Link>
                  <button className="btn btn-danger btn-sm" onClick={() => setDeleteTheatreId(theatre.theatre_id)}>
                    Delete
                  </button>
                </div>
              </div>

              {isOpen && (
                <div className="accordion-body">
                  <div style={{ display: 'flex', justifyContent: 'flex-end', marginBottom: 12 }}>
                    <button className="btn btn-accent btn-sm" onClick={() => openScreenModal(theatre.theatre_id)}>
                      <IconPlus size={14} /> Add Screen
                    </button>
                  </div>
                  <DataTable
                    columns={screenColumns(theatre.theatre_id)}
                    data={theatreScreens}
                    loading={false}
                    emptyMessage="No screens for this theatre"
                  />
                </div>
              )}
            </div>
          );
        })
      )}

      {screenModal && (
        <div className="modal-overlay" onClick={() => setScreenModal(null)}>
          <div className="modal" onClick={(e) => e.stopPropagation()}>
            <h3 style={{ margin: '0 0 20px' }}>Add Screen</h3>
            <form onSubmit={saveScreen} className="form-grid">
              <FormField label="Screen Number" required>
                <input
                  type="number"
                  min="1"
                  value={screenForm.screen_no}
                  onChange={(e) => setScreenForm((f) => ({ ...f, screen_no: e.target.value }))}
                  required
                />
              </FormField>
              <FormField label="Screen Type" required>
                <select
                  value={screenForm.screen_type}
                  onChange={(e) => setScreenForm((f) => ({ ...f, screen_type: e.target.value }))}
                >
                  {SCREEN_TYPES.map((t) => <option key={t} value={t}>{t}</option>)}
                </select>
              </FormField>
              <div style={{ display: 'flex', gap: 12, justifyContent: 'flex-end' }}>
                <button type="button" className="btn btn-ghost" onClick={() => setScreenModal(null)}>Cancel</button>
                <button type="submit" className="btn btn-accent" disabled={saving}>
                  {saving ? 'Saving...' : 'Save'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {deleteTheatreId && (
        <ConfirmModal
          title="Delete Theatre"
          message="This will also delete all screens in this theatre. Are you sure?"
          onConfirm={async () => { await theatreCrud.remove(deleteTheatreId); setDeleteTheatreId(null); }}
          onCancel={() => setDeleteTheatreId(null)}
          loading={theatreCrud.deleting}
        />
      )}

      {deleteScreenId && (
        <ConfirmModal
          title="Delete Screen"
          message="Are you sure you want to delete this screen?"
          onConfirm={async () => { await screenCrud.remove(deleteScreenId); setDeleteScreenId(null); }}
          onCancel={() => setDeleteScreenId(null)}
          loading={screenCrud.deleting}
        />
      )}
    </div>
  );
}
