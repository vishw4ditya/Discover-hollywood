import React from 'react';
import { useNavigate } from 'react-router-dom';
import {
  ChevronRight,
  Bookmark,
  Route,
  Bell,
  BookOpen,
  Sparkles,
  PlayCircle,
  MessageSquare,
  LogOut,
} from 'lucide-react';
import { useApp } from '../../context/AppContext';

export default function ProfilePage() {
  const navigate = useNavigate();
  const { profile, setProfile, saved, itineraries, notifications } = useApp();

  const totalSaved =
    saved.articles.length + saved.events.length + saved.places.length;
  const unreadCount = notifications.filter((n) => n.unread).length;

  const MENU_ROWS = [
    { label: 'My Saved Content', sub: `${totalSaved} items`, icon: Bookmark, route: '/saved' },
    { label: 'My Itineraries', sub: `${itineraries.length} trips`, icon: Route, route: '/itinerary' },
    { label: 'Digital Publications', sub: 'Magazine archive', icon: BookOpen, route: '/publications' },
    { label: 'Reviews & Ratings', sub: 'Critics & audience', icon: MessageSquare, route: '/reviews' },
    { label: 'Notifications', sub: unreadCount ? `${unreadCount} unread` : 'All caught up', icon: Bell, route: '/notifications' },
    { label: 'Hollywood AI Assistant', sub: 'Ask for recommendations', icon: Sparkles, route: '/assistant' },
    { label: 'Replay Welcome Screens', sub: 'Onboarding & E-News', icon: PlayCircle, route: '/onboarding' },
  ];

  return (
    <div className="flex-1 bg-[#F5EBDD] pb-8">
      <div className="bg-[#42101E] text-[#F5EBDD] px-4 pt-6 pb-8 rounded-b-3xl">
        <div className="flex items-center gap-3.5 w-full">
          <img
            src={profile.avatar}
            alt={profile.name}
            className="w-16 h-16 rounded-full object-cover border-2 border-[#D8AE68]"
          />
          <div>
            <h1 className="font-serif-display text-[22px] text-white font-semibold">
              {profile.name}
            </h1>
            <p className="text-xs text-[#F5EBDD]/75">{profile.email}</p>
            <div className="flex flex-wrap gap-1.5 mt-2">
              {profile.interests.map((tag) => (
                <span
                  key={tag}
                  className="text-[10px] px-2 py-0.5 rounded-full bg-[#65182B] text-[#D8AE68] border border-[#D8AE68]/30"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="px-4 -mt-4 space-y-3 w-full">
        <div className="bg-white/90 rounded-2xl border border-[#E6D9C8] divide-y divide-[#E6D9C8]/70 shadow-xs overflow-hidden">
          {MENU_ROWS.map((row) => {
            const Icon = row.icon;
            return (
              <button
                key={row.route}
                onClick={() => navigate(row.route)}
                className="w-full flex items-center justify-between px-4 py-3 text-left hover:bg-[#F5EBDD]/50 transition cursor-pointer"
              >
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-xl bg-[#42101E]/10 flex items-center justify-center text-[#42101E]">
                    <Icon className="w-4 h-4" />
                  </div>
                  <div>
                    <p className="text-[13px] font-semibold text-[#291B1C]">{row.label}</p>
                    <p className="text-[10.5px] text-[#887B70]">{row.sub}</p>
                  </div>
                </div>
                <ChevronRight className="w-4 h-4 text-[#887B70]" />
              </button>
            );
          })}
        </div>

        {/* Privacy & Preferences */}
        <div className="bg-white/90 rounded-2xl p-4 border border-[#E6D9C8] space-y-3">
          <h2 className="font-serif-display text-[15px] font-semibold text-[#291B1C]">
            Preferences
          </h2>
          <label className="flex items-center justify-between text-xs text-[#291B1C] cursor-pointer">
            <span>Event &amp; Show Reminders</span>
            <input
              type="checkbox"
              checked={profile.notificationsEnabled}
              onChange={(e) =>
                setProfile((p) => ({ ...p, notificationsEnabled: e.target.checked }))
              }
              className="accent-[#42101E] w-4 h-4"
            />
          </label>
          <label className="flex items-center justify-between text-xs text-[#291B1C] cursor-pointer">
            <span>Nearby Recommendations</span>
            <input
              type="checkbox"
              checked={profile.locationSharing}
              onChange={(e) =>
                setProfile((p) => ({ ...p, locationSharing: e.target.checked }))
              }
              className="accent-[#42101E] w-4 h-4"
            />
          </label>
        </div>

        {/* Log Out */}
        <button
          onClick={() => navigate('/onboarding')}
          className="w-full py-3 rounded-full border border-[#42101E]/30 bg-white/85 hover:bg-[#42101E] text-[#42101E] hover:text-white font-semibold text-[13px] flex items-center justify-center gap-2 transition cursor-pointer"
        >
          <LogOut className="w-4 h-4" />
          <span>Log Out</span>
        </button>
      </div>
    </div>
  );
}
