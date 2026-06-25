import { Link, useLocation } from 'react-router-dom';
import { Home, UtensilsCrossed, Star, User, LayoutDashboard } from 'lucide-react';

export default function BottomNav() {
  const location = useLocation();
  const links = [
    { to: '/', icon: Home, label: 'Home' },
    { to: '/menu', icon: UtensilsCrossed, label: 'Menu' },
    { to: '/reviews', icon: Star, label: 'Reviews' },
    { to: '/login', icon: User, label: 'Login' },
    { to: '/admin', icon: LayoutDashboard, label: 'Admin' },
  ];
  return (
    <div className="bottom-nav md:hidden">
      {links.map(({ to, icon: Icon, label }) => {
        const active = location.pathname === to;
        return (
          <Link key={to} to={to} className="flex flex-col items-center gap-0.5 px-3">
            <Icon size={20} className={active ? 'text-yellow-400' : 'text-gray-500'} />
            <span className={`text-xs font-medium ${active ? 'text-yellow-400' : 'text-gray-500'}`}>{label}</span>
          </Link>
        );
      })}
    </div>
  );
}
