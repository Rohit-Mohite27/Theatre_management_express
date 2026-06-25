import { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { movieService } from '../services/movieService';
import { getErrorMessage } from '../services/api';
import PageHeader from '../components/shared/PageHeader';
import FormField from '../components/shared/FormField';
import toast from 'react-hot-toast';
import { toDateInputValue } from '../utils/format';

const EMPTY = {
  movie_name: '',
  genre: '',
  language: '',
  duration: '',
  rating: '',
  release_date: '',
  description: '',
  poster_url: '',
};

export default function MovieFormPage() {
  const { id } = useParams();
  const isEdit = Boolean(id);
  const navigate = useNavigate();
  const [form, setForm] = useState(EMPTY);
  const [loading, setLoading] = useState(isEdit);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (!isEdit) return;
    movieService.getById(id).then((movie) => {
      setForm({
        movie_name: movie.movie_name || '',
        genre: movie.genre || '',
        language: movie.language || '',
        duration: movie.duration ?? '',
        rating: movie.rating ?? '',
        release_date: toDateInputValue(movie.release_date),
        description: movie.description || '',
        poster_url: movie.poster_url || '',
      });
    }).catch((err) => toast.error(getErrorMessage(err)))
      .finally(() => setLoading(false));
  }, [id, isEdit]);

  const set = (key) => (e) => setForm((f) => ({ ...f, [key]: e.target.value }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    const payload = {
      ...form,
      duration: Number(form.duration),
      rating: Number(form.rating),
      description: form.description || null,
      poster_url: form.poster_url || null,
    };
    try {
      if (isEdit) {
        await movieService.update(id, payload);
      } else {
        await movieService.create(payload);
      }
      toast.success('Movie saved');
      navigate('/dashboard/movies');
    } catch (err) {
      toast.error(getErrorMessage(err));
    } finally {
      setSaving(false);
    }
  };

  if (loading) return <div className="skeleton" style={{ height: 400, maxWidth: 640 }} />;

  return (
    <div>
      <PageHeader title={isEdit ? 'Edit Movie' : 'Add Movie'} subtitle={isEdit ? `Movie #${id}` : 'Create a new movie'} />

      <form onSubmit={handleSubmit} className="form-grid">
        <FormField label="Movie Name" required>
          <input value={form.movie_name} onChange={set('movie_name')} required />
        </FormField>
        <FormField label="Genre" required>
          <input value={form.genre} onChange={set('genre')} required />
        </FormField>
        <FormField label="Language" required>
          <input value={form.language} onChange={set('language')} required />
        </FormField>
        <FormField label="Duration (minutes)" required>
          <input type="number" min="1" value={form.duration} onChange={set('duration')} required />
        </FormField>
        <FormField label="Rating (0-10)" required>
          <input type="number" min="0" max="10" step="0.1" value={form.rating} onChange={set('rating')} required />
        </FormField>
        <FormField label="Release Date" required>
          <input type="date" value={form.release_date} onChange={set('release_date')} required />
        </FormField>
        <FormField label="Description">
          <textarea value={form.description} onChange={set('description')} />
        </FormField>
        <FormField label="Poster URL">
          <input value={form.poster_url} onChange={set('poster_url')} placeholder="https://..." />
          {form.poster_url && (
            <img src={form.poster_url} alt="Preview" style={{ marginTop: 10, maxWidth: 120, borderRadius: 8 }} />
          )}
        </FormField>
        <div className="form-actions">
          <button type="submit" className="btn btn-accent" disabled={saving}>
            {saving ? 'Saving...' : 'Save Movie'}
          </button>
          <button type="button" className="btn btn-ghost" onClick={() => navigate('/dashboard/movies')}>
            Cancel
          </button>
        </div>
      </form>
    </div>
  );
}
