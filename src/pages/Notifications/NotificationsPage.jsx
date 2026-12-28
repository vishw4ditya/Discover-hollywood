import React from 'react';
import { useNavigate } from 'react-router-dom';
import { ChevronLeft, Bell, CheckCheck } from 'lucide-react';
import { useApp } from '../../context/AppContext';

export default function NotificationsPage() {
  const navigate = useNavigate();
  const { notifications, markAllNotificationsRead } = useApp();

  return (
    <div className="flex-1 bg-[#F5EBDD] pb-8">
      <div className="sticky top-0 z-30 bg-[#F5EBDD]/95 backdrop-blur-sm px-4 pt-3 pb-2 flex items-center justify-between">
        <button
          onClick={() => navigate(-1)}
          className="p-1.5 -ml-1.5 text-[#291B1C] cursor-pointer"
        >
          <ChevronLeft className="w-5 h-5" />
        </button>
        <h1 className="font-serif-display text-[20px] font-semibold text-[#291B1C]">
          Notifications
        </h1>
        <button
          onClick={markAllNotificationsRead}
          className="p-1.5 text-[#42101E] cursor-pointer"
          title="Mark all read"
        >
          <CheckCheck className="w-4 h-4" />
        </button>
      </div>

      <div className="px-4 pt-2 space-y-2.5 w-full">
        {notifications.map((n) => (
          <div
            key={n.id}
            onClick={() => navigate(n.route)}
            className={`rounded-2xl p-3.5 border cursor-pointer transition ${
              n.unread
                ? 'bg-white border-[#D8AE68] shadow-xs'
                : 'bg-white/70 border-[#E6D9C8]'
            }`}
          >
            <div className="flex items-start gap-3">
              <div
                className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 ${
                  n.unread ? 'bg-[#42101E] text-[#D8AE68]' : 'bg-[#E6D9C8] text-[#887B70]'
                }`}
              >
                <Bell className="w-4 h-4" />
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between gap-2">
                  <h2 className="text-[13px] font-semibold text-[#291B1C]">{n.title}</h2>
                  <span className="text-[10px] text-[#887B70] shrink-0">{n.time}</span>
                </div>
                <p className="text-[11.5px] text-[#887B70] mt-0.5 leading-snug">{n.body}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
