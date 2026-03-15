
import { Link, Outlet, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { LogOut, User as UserIcon, Home, List, PlusCircle } from 'lucide-react';
import AnimatedBackground from '../components/AnimatedBackground';

export const DashboardLayout = () => {
  const navigate = useNavigate();
  const { logout } = useAuth();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const location = useLocation();
  const menuItems = [
    { path: '/dashboard', label: 'Dashboard', icon: Home },
    { path: '/subscriptions', label: 'Subscriptions', icon: List },
    { path: '/add-subscription', label: 'Add Subscription', icon: PlusCircle },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-white to-purple-50 dark:from-gray-900 dark:via-gray-950 dark:to-black text-slate-900 dark:text-slate-100 relative overflow-hidden">
      <AnimatedBackground />
      <div className="relative z-10">
        <header className="bg-white/80 dark:bg-gray-900/80 backdrop-blur-md border-b border-gray-200 dark:border-slate-700 sticky top-0 z-30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16 items-center">
            <div className="flex items-center gap-4">
              <Link to="/" className="text-2xl font-bold text-indigo-600 dark:text-indigo-300">SaaS Tracker</Link>
              <nav className="hidden md:flex items-center gap-2">
                {menuItems.map((item) => {
                  const Icon = item.icon;
                  const active = location.pathname === item.path;
                  return (
                    <Link
                      key={item.path}
                      to={item.path}
                      className={`flex items-center gap-1 px-3 py-1 rounded-lg text-sm font-medium transition ${
                        active ? 'bg-indigo-100 text-indigo-700 dark:bg-indigo-500/20 dark:text-indigo-200' : 'text-slate-600 hover:bg-indigo-50 dark:text-slate-300 dark:hover:bg-gray-800'
                      }`}
                    >
                      <Icon className="h-4 w-4" />
                      {item.label}
                    </Link>
                  );
                })}
              </nav>
            </div>
            <div className="flex items-center gap-2">
              <Link to="/profile" className="p-2 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-700 transition"><UserIcon className="h-5 w-5" /></Link>
              <button onClick={handleLogout} className="p-2 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-700 transition"><LogOut className="h-5 w-5" /></button>
            </div>
          </div>
        </div>
      </header>
      <main className="flex-1 max-w-7xl mx-auto px-6 py-8 w-full">
        <Outlet />
      </main>
    </div>
  </div>
  );
};
