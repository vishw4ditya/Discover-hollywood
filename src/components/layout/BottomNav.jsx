import React from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { Home, Calendar, Compass, Bookmark, User } from 'lucide-react';

const NAV_ITEMS = [
  { label: 'Home', path: '/', icon: Home, match: ['/'] },
  { label: 'Events', path: '/events', icon: Calendar, match: ['/events'] },
  {
    label: 'Explore',
    path: '/explore',
    icon: Compass,
    match: ['/explore', '/dining-shop', '/map', '/place'],
  },
  { label: 'Saved', path: '/saved', icon: Bookmark, match: ['/saved'] },
  {
    label: 'Profile',
    path: '/profile',
    icon: User,
    match: ['/profile', '/itinerary', '/notifications', '/publications'],
  },
];

export default function BottomNav() {
  const location = useLocation();
  const navigate = useNavigate();

  const isItemActive = (item) => {
    if (item.path === '/') {
      return location.pathname === '/' || location.pathname.startsWith('/news');
    }
    return item.match.some((prefix) => location.pathname.startsWith(prefix));
  };

  return (
    <nav className="shrink-0 bg-[#F5EBDD] border-t border-[#E6D9C8] px-3 pt-2 pb-[max(0.5rem,env(safe-area-inset-bottom))] lg:pb-1.5 z-30">
      <div className="max-w-2xl mx-auto grid grid-cols-5 items-center">
        {NAV_ITEMS.map((item) => {
          const Icon = item.icon;
          const active = isItemActive(item);
          return (
            <button
              key={item.path}
              onClick={() => navigate(item.path)}
              className="flex flex-col items-center justify-center gap-0.5 py-0.5 cursor-pointer group"
            >
              <Icon
                className={`w-[20px] h-[20px] transition-colors ${
                  active ? 'text-[#42101E]' : 'text-[#887B70] group-hover:text-[#291B1C]'
                }`}
                strokeWidth={active ? 2.2 : 1.75}
              />
              <span
                className={`text-[10px] tracking-tight transition-colors ${
                  active ? 'text-[#42101E] font-semibold' : 'text-[#887B70] font-medium'
                }`}
              >
                {item.label}
              </span>
            </button>
          );
        })}
      </div>
    </nav>
  );
}
