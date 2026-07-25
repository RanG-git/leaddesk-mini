import { Routes, Route } from 'react-router-dom';
import PublicLayout from './layout/PublicLayout.jsx';
import AdminLayout from './layout/AdminLayout.jsx';
import LandingPage from './pages/LandingPage.jsx';
import LoginPage from './pages/admin/LoginPage.jsx';
import DashboardPage from './pages/admin/DashboardPage.jsx';
import ProtectedRoute from './routes/ProtectedRoute.jsx';

function App() {
  return (
    <Routes>
      <Route element={<PublicLayout />}>
        <Route path="/" element={<LandingPage />} />
      </Route>

      <Route path="/admin/login" element={<LoginPage />} />

      <Route element={<ProtectedRoute />}>
        <Route element={<AdminLayout />}>
          <Route path="/admin" element={<DashboardPage />} />
        </Route>
      </Route>
    </Routes>
  );
}

export default App;
