import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import { AuthProvider } from './context/AuthContext';
import PrivateRoute from './components/PrivateRoute';
import AdminLayout from './components/layout/AdminLayout';
import LoginPage from './pages/LoginPage';
import DashboardPage from './pages/DashboardPage';
import MoviesListPage from './pages/MoviesListPage';
import MovieFormPage from './pages/MovieFormPage';
import VariantsPage from './pages/VariantsPage';
import TheatresPage from './pages/TheatresPage';
import TheatreFormPage from './pages/TheatreFormPage';
import ShowtimesPage from './pages/ShowtimesPage';
import ShowtimeFormPage from './pages/ShowtimeFormPage';
import BookingsPage from './pages/BookingsPage';
import UsersPage from './pages/UsersPage';

function ProtectedLayout({ children }) {
  return (
    <PrivateRoute>
      <AdminLayout>{children}</AdminLayout>
    </PrivateRoute>
  );
}

export default function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Toaster
          position="top-right"
          toastOptions={{
            style: {
              background: '#13161C',
              color: '#fff',
              border: '1px solid #1E2128',
            },
            success: {
              iconTheme: { primary: '#C8F135', secondary: '#000' },
            },
            error: {
              iconTheme: { primary: '#E74C3C', secondary: '#fff' },
            },
            duration: 3000,
          }}
        />
        <Routes>
          <Route path="/login" element={<LoginPage />} />
          <Route path="/" element={<Navigate to="/dashboard" replace />} />

          <Route path="/dashboard" element={<ProtectedLayout><DashboardPage /></ProtectedLayout>} />
          <Route path="/dashboard/movies" element={<ProtectedLayout><MoviesListPage /></ProtectedLayout>} />
          <Route path="/dashboard/movies/new" element={<ProtectedLayout><MovieFormPage /></ProtectedLayout>} />
          <Route path="/dashboard/movies/:id/edit" element={<ProtectedLayout><MovieFormPage /></ProtectedLayout>} />
          <Route path="/dashboard/variants" element={<ProtectedLayout><VariantsPage /></ProtectedLayout>} />
          <Route path="/dashboard/theatres" element={<ProtectedLayout><TheatresPage /></ProtectedLayout>} />
          <Route path="/dashboard/theatres/new" element={<ProtectedLayout><TheatreFormPage /></ProtectedLayout>} />
          <Route path="/dashboard/theatres/:id/edit" element={<ProtectedLayout><TheatreFormPage /></ProtectedLayout>} />
          <Route path="/dashboard/showtimes" element={<ProtectedLayout><ShowtimesPage /></ProtectedLayout>} />
          <Route path="/dashboard/showtimes/new" element={<ProtectedLayout><ShowtimeFormPage /></ProtectedLayout>} />
          <Route path="/dashboard/showtimes/:id/edit" element={<ProtectedLayout><ShowtimeFormPage /></ProtectedLayout>} />
          <Route path="/dashboard/bookings" element={<ProtectedLayout><BookingsPage /></ProtectedLayout>} />
          <Route path="/dashboard/users" element={<ProtectedLayout><UsersPage /></ProtectedLayout>} />

          <Route path="*" element={<Navigate to="/dashboard" replace />} />
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
}
