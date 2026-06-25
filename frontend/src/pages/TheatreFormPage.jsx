import { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { theatreService } from '../services/theatreService';
import { getErrorMessage } from '../services/api';
import PageHeader from '../components/shared/PageHeader';
import FormField from '../components/shared/FormField';
import toast from 'react-hot-toast';

export default function TheatreFormPage() {
  const { id } = useParams();
  const isEdit = Boolean(id);
  const navigate = useNavigate();
  const [form, setForm] = useState({ theatre_name: '', location: '' });
  const [loading, setLoading] = useState(isEdit);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (!isEdit) return;
    theatreService.getById(id).then((t) => {
      setForm({ theatre_name: t.theatre_name || '', location: t.location || '' });
    }).catch((err) => toast.error(getErrorMessage(err)))
      .finally(() => setLoading(false));
  }, [id, isEdit]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      if (isEdit) {
        await theatreService.update(id, form);
      } else {
        await theatreService.create(form);
      }
      toast.success('Theatre saved');
      navigate('/dashboard/theatres');
    } catch (err) {
      toast.error(getErrorMessage(err));
    } finally {
      setSaving(false);
    }
  };

  if (loading) return <div className="skeleton" style={{ height: 200, maxWidth: 480 }} />;

  return (
    <div>
      <PageHeader title={isEdit ? 'Edit Theatre' : 'Add Theatre'} />

      <form onSubmit={handleSubmit} className="form-grid">
        <FormField label="Theatre Name" required>
          <input
            value={form.theatre_name}
            onChange={(e) => setForm((f) => ({ ...f, theatre_name: e.target.value }))}
            required
          />
        </FormField>
        <FormField label="Location" required>
          <input
            value={form.location}
            onChange={(e) => setForm((f) => ({ ...f, location: e.target.value }))}
            required
          />
        </FormField>
        <div className="form-actions">
          <button type="submit" className="btn btn-accent" disabled={saving}>
            {saving ? 'Saving...' : 'Save Theatre'}
          </button>
          <button type="button" className="btn btn-ghost" onClick={() => navigate('/dashboard/theatres')}>
            Cancel
          </button>
        </div>
      </form>
    </div>
  );
}
