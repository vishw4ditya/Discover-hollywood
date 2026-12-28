import React, { useState, useRef, useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { Wifi, Battery, Signal, Sparkles } from 'lucide-react';
import BottomNav from './BottomNav';
import SideDrawer from '../navigation/SideDrawer';

export default function AppShell({ children }) {
  const location = useLocation();
  const navigate = useNavigate();
  const [drawerOpen, setDrawerOpen] = useState(false);
  const scrollRef = useRef(null);
  const dragState = useRef({ active: false, startY: 0, startScrollTop: 0, moved: false });

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = 0;
    }
  }, [location.pathname]);

  const handleMouseDown = (e) => {
    if (e.button !== 0) return;
    const tag = e.target.tagName;
    if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;
    if (!scrollRef.current) return;
    dragState.current = {
      active: true,
      startY: e.clientY,
      startScrollTop: scrollRef.current.scrollTop,
      moved: false,
    };
  };

  const handleMouseMove = (e) => {
    if (!dragState.current.active || !scrollRef.current) return;
    const deltaY = e.clientY - dragState.current.startY;
    if (Math.abs(deltaY) > 4) {
      dragState.current.moved = true;
    }
    scrollRef.current.scrollTop = dragState.current.startScrollTop - deltaY;
  };

  const handleMouseUp = () => {
    dragState.current.active = false;
  };

  const handleClickCapture = (e) => {
    if (dragState.current.moved) {
      e.stopPropagation();
      e.preventDefault();
      dragState.current.moved = false;
    }
  };

  const hideBottomNav =
    location.pathname.startsWith('/onboarding') ||
    location.pathname.startsWith('/events/') ||
    location.pathname === '/assistant' ||
    location.pathname.startsWith('/publications/');

  const isDarkStatus =
    location.pathname.startsWith('/onboarding') ||
    location.pathname.startsWith('/events/') ||
    location.pathname === '/reviews';

  return (
    <div className="min-h-screen w-full bg-[#F5EBDD] dh-desktop-bg">
      {/* Desktop quick AI badge on right */}
      <button
        onClick={() => navigate('/assistant')}
        className="dh-desktop-only fixed right-5 bottom-5 z-40 items-center gap-2 px-3.5 py-2 rounded-full bg-[#171717]/85 border border-[#D8AE68]/40 text-[#F5EBDD] text-xs font-medium shadow-xl hover:border-[#D8AE68] transition cursor-pointer"
      >
        <Sparkles className="w-3.5 h-3.5 text-[#D8AE68]" />
        <span>Hollywood AI Guide</span>
      </button>

      {/* Main Responsive App Container:
          - Mobile (<768px): Full screen edge-to-edge
          - Tablet (768px-1023px): Full tablet viewport
          - Desktop (>=1024px): Centered realistic smartphone frame */}
      <div
        className="fixed inset-0 lg:relative w-full dh-phone-frame bg-[#F5EBDD] overflow-hidden flex flex-col"
      >
        {/* Subtle outer bezel highlight on desktop */}
        <div className="dh-desktop-only-block pointer-events-none absolute inset-0 rounded-[38px] ring-1 ring-white/10 z-50" />

        {/* Dynamic Island & iOS Status Bar (Desktop Phone Frame only) */}
        <div
          className={`dh-desktop-only items-center justify-between px-7 pt-3 pb-1.5 text-[11px] font-semibold z-40 shrink-0 select-none ${
            isDarkStatus
              ? 'text-white bg-transparent absolute top-0 left-0 right-0'
              : 'text-[#291B1C] bg-[#F5EBDD]'
          }`}
        >
          <span>9:41</span>
          <div className="w-[104px] h-[26px] bg-[#171717] rounded-full flex items-center justify-end pr-2.5 shadow-inner">
            <div className="w-2.5 h-2.5 rounded-full bg-[#242430] ring-1 ring-white/10" />
          </div>
          <div className="flex items-center gap-1.5">
            <Signal className="w-3.5 h-3.5" />
            <Wifi className="w-3.5 h-3.5" />
            <Battery className="w-4 h-4" />
          </div>
        </div>

        {/* Scrollable Screen Content */}
        <div
          id="app-scroll-container"
          ref={scrollRef}
          onMouseDown={handleMouseDown}
          onMouseMove={handleMouseMove}
          onMouseUp={handleMouseUp}
          onMouseLeave={handleMouseUp}
          onClickCapture={handleClickCapture}
          className="flex-1 overflow-y-auto overflow-x-hidden no-scrollbar relative flex flex-col select-none lg:cursor-grab lg:active:cursor-grabbing"
        >
          {React.cloneElement(children, { onOpenDrawer: () => setDrawerOpen(true) })}
        </div>

        {/* Fixed Bottom Navigation */}
        {!hideBottomNav && <BottomNav />}

        {/* Home Indicator Bar (Desktop Phone Frame only) */}
        <div
          className={`dh-desktop-only justify-center pb-1.5 pt-0.5 shrink-0 ${
            location.pathname.startsWith('/onboarding')
              ? 'bg-transparent absolute bottom-0 left-0 right-0 z-40'
              : 'bg-[#F5EBDD]'
          }`}
        >
          <div
            className={`w-32 h-1 rounded-full ${
              location.pathname.startsWith('/onboarding') ? 'bg-white/60' : 'bg-[#291B1C]/25'
            }`}
          />
        </div>

        {/* Slide-out Navigation Drawer */}
        <SideDrawer open={drawerOpen} onClose={() => setDrawerOpen(false)} />
      </div>
    </div>
  );
}
