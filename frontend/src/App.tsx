import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { useAuthStore } from './store/authStore';
import CreateMatchPage from './pages/CreateMatchPage';
import MyMatchesPage from './pages/MyMatchesPage';
import CreatedMatchesPage from './pages/CreatedMatchesPage';
import QuestsPage from './pages/QuestsPage';

// Сторінки та компоненти
import LoginPage from './pages/LoginPage';
import RegisterPage from './pages/RegisterPage';
import MatchesPage from './pages/MatchesPage';
import ProfilePage from './pages/ProfilePage';
import Layout from './components/Layout'; // <-- Імпортуємо Layout
import MatchDetailsPage from './pages/MatchDetailsPage';
import {StorePage} from './pages/StorePage.tsx';
import AdminPage from './pages/AdminPage';

const queryClient = new QueryClient();

const ProtectedRoute = ({ children }: { children: React.ReactNode }) => {
  const { isAuthenticated } = useAuthStore();
  return isAuthenticated ? <>{children}</> : <Navigate to="/login" />;
};

const AdminRoute = ({ children }: { children: React.ReactNode }) => {
  const { user } = useAuthStore();
  return user?.role === 'admin' ? <>{children}</> : <Navigate to="/matches" />;
};

function App() {
  return (
      <QueryClientProvider client={queryClient}>
        <BrowserRouter>
          <Routes>
            {/* Публічні роути */}
            <Route path="/login" element={<LoginPage />} />
            <Route path="/register" element={<RegisterPage />} />

            {/* Захищені роути (обгорнуті в Layout) */}
            <Route element={<ProtectedRoute><Layout /></ProtectedRoute>}>
              <Route path="/matches" element={<MatchesPage />} />
              <Route path="/matches/create" element={<CreateMatchPage />} />
              <Route path="/matches/:id" element={<MatchDetailsPage />} />
              <Route path="/profile" element={<ProfilePage />} />
              <Route path="/my-matches" element={<MyMatchesPage />} />
              <Route path="/created-matches" element={<CreatedMatchesPage />} />
              <Route path="/quests" element={<QuestsPage />} />
              <Route path="/store" element={<StorePage />} />
              <Route path="/admin" element={<AdminRoute><AdminPage /></AdminRoute>} />
            </Route>

            {/* Redirect за замовчуванням */}
            <Route path="/" element={<Navigate to="/matches" />} />
          </Routes>
        </BrowserRouter>
      </QueryClientProvider>
  );
}

export default App;