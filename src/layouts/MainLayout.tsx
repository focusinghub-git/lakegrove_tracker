import { Outlet, Link, useLocation } from 'react-router-dom';
import { Home, Phone, User, Settings, LogOut } from 'lucide-react';
import { useAuth } from '../App';
import { Toaster } from '@/hooks/use-toast';

export const MainLayout = () => {
  const { user, logout } = useAuth();
  const location = useLocation();

  const navItems = [
    { path: '/dashboard', label: 'Dashboard', icon: Home },
    { path: '/contacts', label: 'Contacts', icon: Phone },
    { path: '/profile', label: 'Profile', icon: User },
  ];

  if (user?.role === 'rwa_admin' || user?.role === 'super_admin') {
    navItems.push({ path: '/admin', label: 'Admin', icon: Settings });
  }

  return (
    <div className="min-h-screen bg-background">
      <Toaster />
      <nav className="border-b border-border bg-card">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-8">
              {navItems.map((item) => {
                const Icon = item.icon;
                const isActive = location.pathname === item.path || location.pathname.startsWith(item.path + '/');
                return (
                  <Link
                    key={item.path}
                    to={item.path}
                    className={`flex items-center gap-2 px-3 py-2 rounded-lg transition ${
                      isActive
                        ? 'bg-primary text-primary-foreground'
                        : 'text-muted-foreground hover:text-foreground hover:bg-muted'
                    }`}
                  >
                    <Icon className="w-4 h-4" />
                    <span>{item.label}</span>
                  </Link>
                );
              })}
            </div>

            <div className="flex items-center gap-4">
              <span className="text-sm text-muted-foreground">{user?.full_name || user?.email}</span>
              <button
                onClick={logout}
                className="flex items-center gap-2 px-3 py-2 text-muted-foreground hover:text-foreground transition"
              >
                <LogOut className="w-4 h-4" />
                <span>Logout</span>
              </button>
            </div>
          </div>
        </div>
      </nav>

      <main>
        <Outlet />
      </main>
    </div>
  );
};

