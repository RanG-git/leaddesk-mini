import { LayoutDashboard, LogOut } from 'lucide-react';
import { useAuth } from '../../hooks/useAuth.js';
import { useNavigate } from 'react-router-dom';

const Sidebar = () => {
  const { logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = async () => {
    await logout();
    navigate('/admin/login');
  };

  return (
    <aside className="w-64 bg-bg-soft border-r border-white/10 hidden md:flex flex-col p-6">
      <div className="font-display text-lg font-semibold mb-10">LeadDesk</div>
      <nav className="flex-1">
        <div className="flex items-center gap-3 px-3 py-2.5 rounded-xl bg-accent/10 text-accent-glow text-sm font-medium">
          <LayoutDashboard className="w-4 h-4" /> Dashboard
        </div>
      </nav>
      <button
        onClick={handleLogout}
        className="flex items-center gap-3 px-3 py-2.5 rounded-xl text-white/50 hover:text-white hover:bg-white/5 text-sm transition-colors"
      >
        <LogOut className="w-4 h-4" /> Logout
      </button>
    </aside>
  );
};

export default Sidebar;
