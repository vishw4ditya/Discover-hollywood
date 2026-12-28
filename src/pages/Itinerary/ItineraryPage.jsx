import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ChevronLeft, Plus, Trash2, ArrowUp, ArrowDown, MapPin, Calendar } from 'lucide-react';
import { useApp } from '../../context/AppContext';

export default function ItineraryPage() {
  const navigate = useNavigate();
  const { itineraries, setItineraries } = useApp();
  const [newTitle, setNewTitle] = useState('');
  const [newDates, setNewDates] = useState('');

  const createTrip = (e) => {
    e.preventDefault();
    if (!newTitle.trim()) return;
    setItineraries((prev) => [
      {
        id: `trip-${Date.now()}`,
        title: newTitle.trim(),
        dates: newDates.trim() || 'Jan 2027',
        days: [{ day: 'Day 1', items: [] }],
      },
      ...prev,
    ]);
    setNewTitle('');
    setNewDates('');
  };

  const moveItem = (tripId, dayIdx, itemIdx, dir) => {
    setItineraries((prev) =>
      prev.map((trip) => {
        if (trip.id !== tripId) return trip;
        const days = trip.days.map((d, idx) => {
          if (idx !== dayIdx) return d;
          const items = [...d.items];
          const target = itemIdx + dir;
          if (target < 0 || target >= items.length) return d;
          [items[itemIdx], items[target]] = [items[target], items[itemIdx]];
          return { ...d, items };
        });
        return { ...trip, days };
      })
    );
  };

  const removeItem = (tripId, dayIdx, itemIdx) => {
    setItineraries((prev) =>
      prev.map((trip) => {
        if (trip.id !== tripId) return trip;
        const days = trip.days.map((d, idx) =>
          idx === dayIdx ? { ...d, items: d.items.filter((_, i) => i !== itemIdx) } : d
        );
        return { ...trip, days };
      })
    );
  };

  const deleteTrip = (tripId) => {
    setItineraries((prev) => prev.filter((t) => t.id !== tripId));
  };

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
          My Itinerary
        </h1>
        <button
          onClick={() => navigate('/map')}
          className="p-1.5 -mr-1.5 text-[#42101E] cursor-pointer"
          aria-label="View on map"
        >
          <MapPin className="w-5 h-5" />
        </button>
      </div>

      <div className="px-4 pt-2 space-y-4 w-full">
        {/* Create New Trip */}
        <form
          onSubmit={createTrip}
          className="bg-white/85 rounded-2xl p-3.5 border border-[#E6D9C8] space-y-2"
        >
          <p className="text-xs font-semibold text-[#42101E]">Plan a New Hollywood Trip</p>
          <div className="flex gap-2">
            <input
              type="text"
              value={newTitle}
              onChange={(e) => setNewTitle(e.target.value)}
              placeholder="Trip name (e.g. Arts Weekend)"
              className="flex-1 bg-[#F5EBDD]/60 rounded-xl px-3 py-2 text-xs text-[#291B1C] focus:outline-none"
            />
            <input
              type="text"
              value={newDates}
              onChange={(e) => setNewDates(e.target.value)}
              placeholder="Dates"
              className="w-24 bg-[#F5EBDD]/60 rounded-xl px-2.5 py-2 text-xs text-[#291B1C] focus:outline-none"
            />
          </div>
          <button
            type="submit"
            className="w-full py-2 rounded-full bg-[#42101E] text-white text-xs font-semibold flex items-center justify-center gap-1.5 cursor-pointer"
          >
            <Plus className="w-3.5 h-3.5" />
            <span>Create Trip</span>
          </button>
        </form>

        {/* Trips */}
        {itineraries.map((trip) => (
          <div
            key={trip.id}
            className="bg-white/85 rounded-2xl p-4 border border-[#E6D9C8] space-y-3"
          >
            <div className="flex items-start justify-between">
              <div>
                <h2 className="font-serif-display text-[17px] font-semibold text-[#291B1C]">
                  {trip.title}
                </h2>
                <p className="flex items-center gap-1 text-[11px] text-[#887B70] mt-0.5">
                  <Calendar className="w-3 h-3 text-[#65182B]" />
                  <span>{trip.dates}</span>
                </p>
              </div>
              <button
                onClick={() => deleteTrip(trip.id)}
                className="p-1 text-[#887B70] hover:text-[#42101E] cursor-pointer"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            </div>

            {trip.days.map((day, dIdx) => (
              <div key={day.day} className="space-y-2 pt-1">
                <p className="text-[11px] font-semibold uppercase tracking-wider text-[#65182B]">
                  {day.day}
                </p>
                {day.items.length === 0 ? (
                  <p className="text-[11px] text-[#887B70] italic">
                    No stops yet. Open any place and tap &ldquo;Add to Itinerary&rdquo;.
                  </p>
                ) : (
                  day.items.map((item, iIdx) => (
                    <div
                      key={`${item.id}-${iIdx}`}
                      className="flex items-center justify-between bg-[#F5EBDD]/70 rounded-xl p-2.5 border border-[#E6D9C8]/80"
                    >
                      <div className="min-w-0 flex-1">
                        <p className="text-xs font-semibold text-[#291B1C] truncate">
                          {item.title}
                        </p>
                        <p className="text-[10.5px] text-[#887B70] truncate">
                          {item.time} • {item.subtitle}
                        </p>
                      </div>
                      <div className="flex items-center gap-1 ml-2">
                        <button
                          onClick={() => moveItem(trip.id, dIdx, iIdx, -1)}
                          className="p-1 text-[#887B70] hover:text-[#291B1C] cursor-pointer"
                        >
                          <ArrowUp className="w-3.5 h-3.5" />
                        </button>
                        <button
                          onClick={() => moveItem(trip.id, dIdx, iIdx, 1)}
                          className="p-1 text-[#887B70] hover:text-[#291B1C] cursor-pointer"
                        >
                          <ArrowDown className="w-3.5 h-3.5" />
                        </button>
                        <button
                          onClick={() => removeItem(trip.id, dIdx, iIdx)}
                          className="p-1 text-[#887B70] hover:text-[#42101E] cursor-pointer"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                  ))
                )}
              </div>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
