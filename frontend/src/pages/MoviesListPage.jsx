import { useState } from 'react';
import { Link } from 'react-router-dom';
import { IconPlus } from '@tabler/icons-react';
import { movieService } from '../services/movieService';
import { useAsyncData, useCrud } from '../hooks/useAsyncData';
import PageHeader from '../components/shared/PageHeader';
import SearchInput from '../components/shared/SearchInput';
import ConfirmModal from '../components/shared/ConfirmModal';
import { formatDate, renderStars } from '../utils/format';

export default function MoviesListPage() {
  const { data: movies, loading, refetch } = useAsyncData(() => movieService.getAll());
  const { remove, deleting } = useCrud(movieService, { entityName: 'Movie', onSuccess: refetch });
  const [search, setSearch] = useState('');
  const [deleteId, setDeleteId] = useState(null);

  const filtered = movies.filter((m) =>
    m.movie_name?.toLowerCase().includes(search.toLowerCase())
  );

  const handleDelete = async () => {
    await remove(deleteId);
    setDeleteId(null);
  };

  return (
    <div>
      <PageHeader
        title="Movies"
        subtitle={`${movies.length} movies in catalogue`}
        action={
          <Link to="/dashboard/movies/new" className="btn btn-accent">
            <IconPlus size={16} /> Add Movie
          </Link>
        }
      />

      <div style={{ marginBottom: 20 }}>
        <SearchInput placeholder="Search movies..." onSearch={setSearch} />
      </div>

      {loading ? (
        <div className="movie-grid">
          {[1, 2, 3, 4].map((i) => (
            <div key={i} className="card" style={{ padding: 16 }}>
              <div className="skeleton" style={{ aspectRatio: '2/3', width: '100%' }} />
            </div>
          ))}
        </div>
      ) : filtered.length === 0 ? (
        <div className="card empty-state">No movies found</div>
      ) : (
        <div className="movie-grid">
          {filtered.map((movie) => (
            <div key={movie.movie_id} className="card" style={{ padding: 16 }}>
              {movie.poster_url ? (
                <img src={movie.poster_url} alt={movie.movie_name} className="poster-img" />
              ) : (
                <div className="poster-placeholder">No Poster</div>
              )}
              <div className="movie-card-body">
                <p style={{ margin: '0 0 6px', fontSize: 14, fontWeight: 700 }}>{movie.movie_name}</p>
                <span className="pill-badge">{movie.genre}</span>
                <p style={{ margin: '8px 0 4px', fontSize: 12, color: 'var(--text-muted)' }}>{movie.language}</p>
                <p style={{ margin: '0 0 4px', fontSize: 12, color: 'var(--text-muted)' }}>{movie.duration} min</p>
                <p className="stars" style={{ margin: '0 0 4px' }}>{renderStars(movie.rating)}</p>
                <p style={{ margin: 0, fontSize: 12, color: 'var(--text-muted)' }}>{formatDate(movie.release_date)}</p>
                <div className="movie-card-actions">
                  <Link to={`/dashboard/movies/${movie.movie_id}/edit`} className="btn btn-ghost btn-sm" style={{ flex: 1 }}>
                    Edit
                  </Link>
                  <button className="btn btn-danger btn-sm" onClick={() => setDeleteId(movie.movie_id)}>
                    Delete
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {deleteId && (
        <ConfirmModal
          title="Delete Movie"
          message="Are you sure you want to delete this movie? This action cannot be undone."
          onConfirm={handleDelete}
          onCancel={() => setDeleteId(null)}
          loading={deleting}
        />
      )}
    </div>
  );
}
