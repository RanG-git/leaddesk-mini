import { Outlet } from 'react-router-dom';
import Sidebar from '../components/admin/Sidebar.jsx';
import Navbar from '../components/admin/Navbar.jsx';

const AdminLayout = () => (
  <div className="min-h-screen bg-bg flex">
    <Sidebar />
    <div className="flex-1 flex flex-col min-w-0">
      <Navbar />
      <main className="flex-1 p-4 md:p-8 overflow-y-auto">
        <Outlet />
      </main>
    </div>
  </div>
);

export default AdminLayout;
