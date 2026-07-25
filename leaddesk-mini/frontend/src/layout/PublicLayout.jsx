import { Outlet } from 'react-router-dom';

const PublicLayout = () => (
  <div className="min-h-screen bg-bg overflow-x-hidden">
    <Outlet />
  </div>
);

export default PublicLayout;
