import { useState, useEffect, useMemo } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { showtimeService } from '../services/showtimeService';
import { movieService } from '../services/movieService';
import { screenService } from '../services/screenService';
import { movieVariantService } from '../services/movieVariantService';
import { getErrorMessage } from '../services/api';
import PageHeader from '../components/shared/PageHeader';
import FormField from '../components/shared/FormField';
import toast from 'react-hot-toast';
import { toDateTimeLocalValue } from '../utils/format';

const STATUSES = ['upcoming', 'ongoing', 'completed', 'cancelled'];

const EMPTY = {
  movie_id: '',
  movie_variant_id: '',
  screen_id: '',
  start_time: '',
  end_time: '',
  status: 'upcoming',
};

export default function ShowtimeFormPage() {
  const { id } = useParams();
  const isEdit = Boolean(id);
  const navigate = useNavigate();

  const [form, setForm] = useState(EMPTY);
  const [movies, setMovies] = useState([]);
  const [screens, setScreens] = useState([]);
  const [variants, setVariants] = useState([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [movieSearch, setMovieSearch] = useState('');
  const [screenSearch, setScreenSearch] = useState('');

  useEffect(() => {
    Promise.all([
      movieService.getAll(),
      screenService.getAll(),
      movieVariantService.getAll(),
      isEdit ? showtimeService.getById(id) : Promise.resolve(null),
    ]).then(([m, s, v, showtime]) => {
      setMovies(m);
      setScreens(s);
      setVariants(v);
      if (showtime) {
        setForm({
          movie_id: showtime.movie_id,
          movie_variant_id: showtime.movie_variant_id || '',
          screen_id: showtime.screen_id,
          start_time: toDateTimeLocalValue(showtime.start_time),
          end_time: toDateTimeLocalValue(showtime.end_time),
          status: showtime.status || 'upcoming',
        });
      }
    }).catch((err) => toast.error(getErrorMessage(err)))
      .finally(() => setLoading(false));
  }, [id, isEdit]);

  const movieVariants = useMemo(
    () => variants.filter((v) => v.movie_id === Number(form.movie_id)),
    [variants, form.movie_id]
  );

  const filteredMovies = movies.filter((m) =>
    m.movie_name?.toLowerCase().includes(movieSearch.toLowerCase())
  );

  const filteredScreens = screens.filter((s) => {
    const label = `Screen ${s.screen_no} ${s.theatre?.theatre_name || ''}`.toLowerCase();
    return label.includes(screenSearch.toLowerCase());
  });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    const payload = {
      movie_id: Number(form.movie_id),
      movie_variant_id: form.movie_variant_id ? Number(form.movie_variant_id) : undefined,
      screen_id: Number(form.screen_id),
      start_time: new Date(form.start_time).toISOString(),
      end_time: new Date(form.end_time).toISOString(),
      status: form.status,
    };

    if (!payload.movie_variant_id) {
      toast.error('Movie variant is required by the backend');
      setSaving(false);
      return;
    }

    try {
      if (isEdit) {
        await showtimeService.update(id, payload);
      } else {
        await showtimeService.create(payload);
      }
      toast.success('Showtime saved');
      navigate('/dashboard/showtimes');
    } catch (err) {
      toast.error(getErrorMessage(err));
    } finally {
      setSaving(false);
    }
  };

  if (loading) return <div className="skeleton" style={{ height: 400, maxWidth: 640 }} />;

  return (
    <div>
      <PageHeader title={isEdit ? 'Edit Showtime' : 'Add Showtime'} />

      <form onSubmit={handleSubmit} className="form-grid">
        <FormField label="Movie" required>
          <input placeholder="Search movies..." value={movieSearch} onChange={(e) => setMovieSearch(e.target.value)} style={{ marginBottom: 8 }} />
          <select
            value={form.movie_id}
            onChange={(e) => setForm((f) => ({ ...f, movie_id: e.target.value, movie_variant_id: '' }))}
            required
          >
            <option value="">Select movie</option>
            {filteredMovies.map((m) => (
              <option key={m.movie_id} value={m.movie_id}>{m.movie_name}</option>
            ))}
          </select>
        </FormField>

        <FormField label="Variant" required>
          <select
            value={form.movie_variant_id}
            onChange={(e) => setForm((f) => ({ ...f, movie_variant_id: e.target.value }))}
            required
            disabled={!form.movie_id}
          >
            <option value="">Select variant</option>
            {movieVariants.map((v) => (
              <option key={v.movie_variant_id} value={v.movie_variant_id}>
                {v.language} / {v.format}
              </option>
            ))}
          </select>
        </FormField>

        <FormField label="Screen" required>
          <input placeholder="Search screens..." value={screenSearch} onChange={(e) => setScreenSearch(e.target.value)} style={{ marginBottom: 8 }} />
          <select
            value={form.screen_id}
            onChange={(e) => setForm((f) => ({ ...f, screen_id: e.target.value }))}
            required
          >
            <option value="">Select screen</option>
            {filteredScreens.map((s) => (
              <option key={s.screen_id} value={s.screen_id}>
                Screen {s.screen_no} — {s.theatre?.theatre_name || 'Unknown'}
              </option>
            ))}
          </select>
        </FormField>

        <FormField label="Start Time" required>
          <input type="datetime-local" value={form.start_time} onChange={(e) => setForm((f) => ({ ...f, start_time: e.target.value }))} required />
        </FormField>

        <FormField label="End Time" required>
          <input type="datetime-local" value={form.end_time} onChange={(e) => setForm((f) => ({ ...f, end_time: e.target.value }))} required />
        </FormField>

        <FormField label="Status" required>
          <select value={form.status} onChange={(e) => setForm((f) => ({ ...f, status: e.target.value }))}>
            {STATUSES.map((s) => <option key={s} value={s}>{s}</option>)}
          </select>
        </FormField>

        <div className="form-actions">
          <button type="submit" className="btn btn-accent" disabled={saving}>
            {saving ? 'Saving...' : 'Save Showtime'}
          </button>
          <button type="button" className="btn btn-ghost" onClick={() => navigate('/dashboard/showtimes')}>
            Cancel
          </button>
        </div>
      </form>
    </div>
  );
}
