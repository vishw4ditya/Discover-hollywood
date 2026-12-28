import React, { useState, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { ChevronLeft, ChevronRight, Search, MapPin, Clock, Bookmark } from 'lucide-react';
import { EVENTS } from '../../data/events';
import { useApp } from '../../context/AppContext';

const SEGMENTS = ['Calendar', 'This Week', 'Nearby'];
const WEEKDAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

export default function EventsPage() {
  const navigate = useNavigate();
  const { isSaved, toggleSave } = useApp();

  const [segment, setSegment] = useState('Calendar');
  const [viewDate, setViewDate] = useState(() => new Date(2026, 11, 1)); // Dec 2026
  const [selectedDay, setSelectedDay] = useState('2026-12-28');

  const year = viewDate.getFullYear();
  const month = viewDate.getMonth();
  const monthLabel = viewDate.toLocaleDateString('en-US', { month: 'long', year: 'numeric' });

  const calendarDays = useMemo(() => {
    const firstDayOfMonth = new Date(year, month, 1).getDay();
    const daysInMonth = new Date(year, month + 1, 0).getDate();
    const cells = [];
    for (let i = 0; i < firstDayOfMonth; i++) cells.push(null);
    for (let d = 1; d <= daysInMonth; d++) {
      const iso = `${year}-${String(month + 1).padStart(2, '0')}-${String(d).padStart(2, '0')}`;
      cells.push({ day: d, iso });
    }
    return cells;
  }, [year, month]);

  const eventDatesSet = useMemo(() => new Set(EVENTS.map((e) => e.date)), []);

  const displayedEvents = useMemo(() => {
    if (segment === 'Calendar') {
      const onDay = EVENTS.filter((e) => e.date === selectedDay);
      return onDay.length > 0 ? onDay : [];
    }
    if (segment === 'This Week') {
      return EVENTS.filter((e) => e.date >= '2026-12-27' && e.date <= '2027-01-02');
    }
    return EVENTS;
  }, [segment, selectedDay]);

  const selectedDateFormatted = useMemo(() => {
    const [y, m, d] = selectedDay.split('-').map(Number);
    return new Date(y, m - 1, d).toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
  }, [selectedDay]);

  const shiftMonth = (delta) => {
    setViewDate((prev) => new Date(prev.getFullYear(), prev.getMonth() + delta, 1));
  };

  return (
    <div className="flex-1 bg-[#F5EBDD] pb-6">
      {/* Header */}
      <div className="sticky top-0 z-30 bg-[#F5EBDD]/95 backdrop-blur-sm px-4 pt-3 pb-2 flex items-center justify-between">
        <button
          onClick={() => navigate(-1)}
          className="p-1.5 -ml-1.5 text-[#291B1C] hover:bg-[#E6D9C8]/60 rounded-lg cursor-pointer"
        >
          <ChevronLeft className="w-5 h-5" />
        </button>
        <h1 className="font-serif-display text-[20px] font-semibold text-[#291B1C]">Events</h1>
        <button
          onClick={() => navigate('/search')}
          className="p-1.5 -mr-1.5 text-[#291B1C] hover:bg-[#E6D9C8]/60 rounded-lg cursor-pointer"
        >
          <Search className="w-5 h-5" />
        </button>
      </div>

      <div className="px-4 space-y-4 w-full">
        {/* Segmented Controls */}
        <div className="grid grid-cols-3 gap-2">
          {SEGMENTS.map((seg) => {
            const active = segment === seg;
            return (
              <button
                key={seg}
                onClick={() => setSegment(seg)}
                className={`py-2 rounded-full text-[11.5px] font-medium transition cursor-pointer ${
                  active
                    ? 'bg-[#42101E] text-white shadow-sm'
                    : 'bg-white/80 text-[#291B1C] border border-[#E6D9C8]'
                }`}
              >
                {seg}
              </button>
            );
          })}
        </div>

        {/* Calendar Grid */}
        {segment === 'Calendar' && (
          <div className="bg-white/55 rounded-2xl p-3.5 border border-[#E6D9C8]/80">
            <div className="flex items-center justify-between mb-3 px-1">
              <button
                onClick={() => shiftMonth(-1)}
                className="p-1 rounded-full hover:bg-[#E6D9C8]/60 text-[#291B1C] cursor-pointer"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <h2 className="font-serif-display text-[15px] font-semibold text-[#291B1C]">
                {monthLabel}
              </h2>
              <button
                onClick={() => shiftMonth(1)}
                className="p-1 rounded-full hover:bg-[#E6D9C8]/60 text-[#291B1C] cursor-pointer"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>

            <div className="grid grid-cols-7 text-center mb-1.5">
              {WEEKDAYS.map((w) => (
                <span key={w} className="text-[10.5px] font-medium text-[#887B70]">
                  {w}
                </span>
              ))}
            </div>

            <div className="grid grid-cols-7 gap-y-1 text-center">
              {calendarDays.map((cell, idx) => {
                if (!cell) return <div key={`empty-${idx}`} />;
                const isSelected = cell.iso === selectedDay;
                const hasEvents = eventDatesSet.has(cell.iso);
                return (
                  <button
                    key={cell.iso}
                    onClick={() => setSelectedDay(cell.iso)}
                    className="flex flex-col items-center justify-center py-0.5 cursor-pointer"
                  >
                    <span
                      className={`w-7 h-7 rounded-full flex items-center justify-center text-[12px] font-medium transition ${
                        isSelected
                          ? 'bg-[#42101E] text-white font-semibold shadow-sm'
                          : 'text-[#291B1C] hover:bg-[#E6D9C8]/70'
                      }`}
                    >
                      {cell.day}
                    </span>
                    <span
                      className={`w-1 h-1 rounded-full mt-0.5 ${
                        hasEvents ? (isSelected ? 'bg-[#D8AE68]' : 'bg-[#65182B]') : 'bg-transparent'
                      }`}
                    />
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {/* Events List */}
        <div>
          <h3 className="font-serif-display text-[16px] font-semibold text-[#291B1C] mb-2.5">
            {segment === 'Calendar'
              ? `Events on ${selectedDateFormatted}`
              : segment === 'This Week'
              ? 'Events This Week in Hollywood'
              : 'Nearby Hollywood Events'}
          </h3>

          {displayedEvents.length === 0 ? (
            <div className="bg-white/75 rounded-2xl p-6 text-center border border-[#E6D9C8]">
              <p className="text-xs text-[#887B70] mb-2">
                No scheduled events on {selectedDateFormatted}.
              </p>
              <button
                onClick={() => setSelectedDay('2026-12-28')}
                className="text-xs font-semibold text-[#42101E] underline cursor-pointer"
              >
                Jump to Dec 28, 2026
              </button>
            </div>
          ) : (
            <div className="space-y-2.5">
              {displayedEvents.map((ev) => {
                const saved = isSaved('events', ev.id);
                return (
                  <div
                    key={ev.id}
                    onClick={() => navigate(`/events/${ev.id}`)}
                    className="flex items-center gap-3 bg-white/85 hover:bg-white rounded-xl p-2.5 border border-[#E6D9C8] shadow-xs cursor-pointer transition"
                  >
                    <img
                      src={ev.poster || ev.image}
                      alt={ev.title}
                      className="w-16 h-16 rounded-lg object-cover shrink-0"
                    />
                    <div className="flex-1 min-w-0">
                      <h4 className="font-serif-display text-[14px] font-semibold text-[#291B1C] truncate">
                        {ev.title}
                      </h4>
                      <div className="flex items-center gap-1 text-[11px] text-[#887B70] mt-0.5 truncate">
                        <MapPin className="w-3 h-3 text-[#65182B] shrink-0" />
                        <span className="truncate">{ev.venue}</span>
                      </div>
                      <div className="flex items-center gap-1 text-[11px] text-[#887B70] mt-0.5">
                        <Clock className="w-3 h-3 text-[#65182B] shrink-0" />
                        <span>{ev.time}</span>
                      </div>
                    </div>
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        toggleSave('events', ev.id);
                      }}
                      className="p-1.5 text-[#42101E] self-start cursor-pointer"
                      aria-label="Bookmark event"
                    >
                      <Bookmark className="w-4 h-4" fill={saved ? '#42101E' : 'none'} />
                    </button>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
