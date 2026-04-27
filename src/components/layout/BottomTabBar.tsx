import { useLocation, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Hop as Home, Search, CalendarCheck, User } from 'lucide-react';
import { cn } from '@/lib/utils';
import { useAuth } from '@/context/AuthContext';

const tabs = [
  { path: '/', icon: Home, label: 'Home' },
  { path: '/rooms', icon: Search, label: 'Explore' },
  { path: '/dashboard', icon: CalendarCheck, label: 'Bookings' },
  { path: '/profile', icon: User, label: 'Profile' },
];

export function BottomTabBar() {
  const location = useLocation();
  const navigate = useNavigate();
  const { user } = useAuth();

  function handleTap(path: string) {
    if ((path === '/dashboard' || path === '/profile') && !user) {
      navigate('/login');
      return;
    }
    if (path === '/profile') {
      navigate('/admin');
      return;
    }
    navigate(path);
  }

  function isActive(path: string) {
    if (path === '/') return location.pathname === '/';
    if (path === '/profile') return location.pathname === '/admin';
    return location.pathname.startsWith(path);
  }

  return (
    <div className="fixed bottom-0 left-0 right-0 z-50 safe-bottom">
      <div className="glass-strong border-t border-white/5">
        <div className="max-w-lg mx-auto flex items-center justify-around px-2 h-[50px]">
          {tabs.map((tab) => {
            const active = isActive(tab.path);
            return (
              <motion.button
                key={tab.path}
                whileTap={{ scale: 0.85 }}
                onClick={() => handleTap(tab.path)}
                className={cn(
                  'flex flex-col items-center gap-0.5 px-4 py-1 rounded-xl transition-colors relative',
                  active ? 'text-emerald-400' : 'text-chrome-600 hover:text-chrome-400'
                )}
              >
                {active && (
                  <motion.div
                    layoutId="tab-indicator"
                    className="absolute -top-[1px] left-1/2 -translate-x-1/2 w-5 h-[2px] bg-emerald-400 rounded-full"
                    transition={{ type: 'spring', stiffness: 400, damping: 30 }}
                  />
                )}
                <tab.icon size={20} strokeWidth={active ? 2.5 : 1.5} />
                <span className="text-[9px] font-medium">{tab.label}</span>
              </motion.button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
