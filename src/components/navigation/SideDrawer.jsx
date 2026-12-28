import React from 'react';
import { useNavigate } from 'react-router-dom';
import {
  X,
  Star,
  Newspaper,
  Utensils,
  Compass,
  MapPin,
  MessageSquare,
  BookOpen,
  Route,
  Bell,
  Sparkles,
  PlayCircle,
} from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';

const DRAWER_LINKS = [
  { label: 'Home', path: '/', icon: Star },
  { label: 'News & Editorial', path: '/news', icon: Newspaper },
  { label: 'Arts & Culture', path: '/explore', icon: Compass },
  { label: 'Eat, Drink & Shop', path: '/dining-shop', icon: Utensils },
  { label: 'Explore Hollywood Map', path: '/map', icon: MapPin },
  { label: 'Reviews', path: '/reviews', icon: MessageSquare },
  { label: 'Digital Publications', path: '/publications', icon: BookOpen },
  { label: 'My Itinerary', path: '/itinerary', icon: Route },
  { label: 'Hollywood AI Assistant', path: '/assistant', icon: Sparkles },
  { label: 'Notifications', path: '/notifications', icon: Bell },
  { label: 'Replay Welcome', path: '/onboarding', icon: PlayCircle },
];

export default function SideDrawer({ open, onClose }) {
  const navigate = useNavigate();

  const go = (path) => {
    navigate(path);
    onClose();
  };

  return (
    <AnimatePresence>
      {open && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-black/55 z-40"
          />
          <motion.div
            initial={{ x: '-100%' }}
            animate={{ x: 0 }}
            exit={{ x: '-100%' }}
            transition={{ type: 'spring', damping: 28, stiffness: 300 }}
            className="absolute top-0 left-0 bottom-0 w-[80%] max-w-[290px] bg-[#42101E] text-[#F5EBDD] z-50 flex flex-col shadow-2xl"
          >
            <div className="px-5 pt-10 lg:pt-12 pb-5 border-b border-white/10 flex items-center justify-between">
              <div>
                <div className="flex items-center gap-1.5 text-[#D8AE68]">
                  <Star className="w-4 h-4 fill-[#D8AE68]" />
                  <span className="text-[10px] tracking-[0.2em] uppercase font-semibold">
                    Discover
                  </span>
                </div>
                <h2 className="font-serif-display text-xl tracking-wide text-white">HOLLYWOOD</h2>
              </div>
              <button
                onClick={onClose}
                className="p-1.5 rounded-full hover:bg-white/10 text-[#F5EBDD] cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto py-3 px-3 space-y-1 no-scrollbar">
              {DRAWER_LINKS.map((item) => {
                const Icon = item.icon;
                return (
                  <button
                    key={item.path}
                    onClick={() => go(item.path)}
                    className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm text-[#F5EBDD]/90 hover:bg-white/10 hover:text-white transition cursor-pointer"
                  >
                    <Icon className="w-4 h-4 text-[#D8AE68]" />
                    <span>{item.label}</span>
                  </button>
                );
              })}
            </div>

            <div className="p-4 border-t border-white/10 text-[11px] text-[#F5EBDD]/60">
              Inspired by discoverhollywood.com
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
