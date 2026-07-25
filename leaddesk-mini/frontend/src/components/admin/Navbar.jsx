import { useAuth } from '../../hooks/useAuth.js';

const Navbar = () => {
  const { admin } = useAuth();
  return (
    <header className="h-16 border-b border-white/10 flex items-center justify-between px-6 md:px-8">
      <h1 className="font-display font-medium">Dashboard</h1>
      <span className="text-sm text-white/50">{admin?.email}</span>
    </header>
  );
};

export default Navbar;
