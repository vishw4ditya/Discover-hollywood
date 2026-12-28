import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import {
  ChevronLeft,
  Share2,
  Heart,
  MapPin,
  Clock,
  Minus,
  Plus,
  CheckCircle2,
  ExternalLink,
} from 'lucide-react';
import { EVENTS } from '../../data/events';
import { useApp } from '../../context/AppContext';

const TABS = ['About', 'Tickets', 'Venue', 'Reviews'];

export default function EventDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { isSaved, toggleSave, reviews } = useApp();

  const event = EVENTS.find((e) => e.id === id) || EVENTS[0];
  const [activeTab, setActiveTab] = useState('Tickets');
  const [quantities, setQuantities] = useState(() => {
    const initial = {};
    event.tickets.forEach((t, idx) => {
      initial[t.id] = idx === 0 ? 1 : 0;
    });
    return initial;
  });
  const [bookingModal, setBookingModal] = useState(false);
  const [copied, setCopied] = useState(false);

  const saved = isSaved('events', event.id);

  const updateQty = (ticketId, delta) => {
    setQuantities((prev) => ({
      ...prev,
      [ticketId]: Math.max(0, Math.min(8, (prev[ticketId] || 0) + delta)),
    }));
  };

  const totalPrice = event.tickets.reduce(
    (sum, t) => sum + t.price * (quantities[t.id] || 0),
    0
  );

  const formattedDate = new Date(event.date + 'T12:00:00').toLocaleDateString('en-US', {
    weekday: 'short',
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });

  const handleShare = () => {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(window.location.href).catch(() => { });
    }
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };

  return (
    <div className="flex-1 bg-[#F5EBDD] flex flex-col min-h-full">
      {/* Top Cinematic Poster & Burgundy Header */}
      <div className="relative bg-[#42101E] text-white pb-6">
        <div className="relative h-[230px] md:h-[280px] overflow-hidden">
          <img
            src={event.poster || event.image}
            alt={event.title}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/50 via-transparent to-[#42101E]" />

          {/* Top Floating Controls */}
          <div className="absolute top-3 lg:top-10 left-4 right-4 flex items-center justify-between z-10">
            <button
              onClick={() => navigate(-1)}
              className="p-2 rounded-full bg-black/35 backdrop-blur-sm text-white hover:bg-black/55 cursor-pointer"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <div className="flex items-center gap-2">
              <button
                onClick={handleShare}
                className="p-2 rounded-full bg-black/35 backdrop-blur-sm text-white hover:bg-black/55 cursor-pointer"
                aria-label="Share"
              >
                <Share2 className="w-4 h-4" />
              </button>
              <button
                onClick={() => toggleSave('events', event.id)}
                className="p-2 rounded-full bg-black/35 backdrop-blur-sm text-white hover:bg-black/55 cursor-pointer"
                aria-label="Save event"
              >
                <Heart
                  className="w-4 h-4"
                  fill={saved ? '#D8AE68' : 'none'}
                  color={saved ? '#D8AE68' : '#FFFFFF'}
                />
              </button>
            </div>
          </div>
          {copied && (
            <span className="absolute top-14 right-4 bg-[#D8AE68] text-[#291B1C] text-[10px] font-semibold px-2.5 py-1 rounded-full z-20">
              Link copied
            </span>
          )}
        </div>

        {/* Title, Venue, Date & Category Tags */}
        <div className="px-4 -mt-6 relative z-10">
          <h1 className="font-serif-display text-[26px] leading-[1.15] text-[#F5EBDD] font-semibold mb-2">
            {event.title}
          </h1>
          <div className="flex items-center gap-1.5 text-[12px] text-[#F5EBDD]/85 mb-1">
            <MapPin className="w-3.5 h-3.5 text-[#D8AE68] shrink-0" />
            <span>{event.venue}</span>
          </div>
          <div className="flex items-center gap-1.5 text-[12px] text-[#F5EBDD]/85 mb-3">
            <Clock className="w-3.5 h-3.5 text-[#D8AE68] shrink-0" />
            <span>
              {formattedDate} • {event.time}
            </span>
          </div>
          <div className="flex flex-wrap gap-1.5">
            {event.tags.map((tag) => (
              <span
                key={tag}
                className="px-2.5 py-0.5 rounded-full bg-[#65182B] border border-[#D8AE68]/30 text-[10.5px] text-[#F5EBDD]"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* Rounded Cream Content Sheet */}
      <div className="flex-1 bg-[#F5EBDD] -mt-3 rounded-t-3xl relative z-10 flex flex-col">
        {/* Tabs */}
        <div className="px-4 pt-3 border-b border-[#E6D9C8] flex items-center justify-between">
          {TABS.map((tab) => {
            const active = activeTab === tab;
            return (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`py-2.5 text-[12.5px] font-medium relative transition cursor-pointer ${active ? 'text-[#42101E] font-semibold' : 'text-[#887B70]'
                  }`}
              >
                {tab}
                {active && (
                  <span className="absolute bottom-0 left-0 right-0 h-[2px] bg-[#42101E] rounded-full" />
                )}
              </button>
            );
          })}
        </div>

        {/* Tab Body */}
        <div className="p-4 flex-1">
          {activeTab === 'Tickets' && (
            <div className="space-y-4">
              {event.tickets.map((t) => {
                const qty = quantities[t.id] || 0;
                return (
                  <div
                    key={t.id}
                    className="flex items-center justify-between py-2.5 border-b border-[#E6D9C8]/70 last:border-none"
                  >
                    <div>
                      <p className="text-[14px] font-medium text-[#291B1C]">{t.name}</p>
                      <p className="text-[10.5px] text-[#887B70]">{t.note}</p>
                    </div>
                    <div className="flex items-center gap-4">
                      <span className="text-[14px] font-semibold text-[#291B1C]">${t.price}</span>
                      <div className="flex items-center gap-2.5">
                        <button
                          onClick={() => updateQty(t.id, -1)}
                          className="w-6 h-6 rounded-full border border-[#887B70]/50 flex items-center justify-center text-[#291B1C] hover:bg-[#E6D9C8] cursor-pointer"
                        >
                          <Minus className="w-3 h-3" />
                        </button>
                        <span className="text-[13px] font-semibold w-3 text-center">{qty}</span>
                        <button
                          onClick={() => updateQty(t.id, 1)}
                          className="w-6 h-6 rounded-full border border-[#887B70]/50 flex items-center justify-center text-[#291B1C] hover:bg-[#E6D9C8] cursor-pointer"
                        >
                          <Plus className="w-3 h-3" />
                        </button>
                      </div>
                    </div>
                  </div>
                );
              })}

              <button
                disabled={totalPrice === 0}
                onClick={() => setBookingModal(true)}
                className="w-full mt-2 bg-[#42101E] hover:bg-[#65182B] disabled:opacity-50 text-white font-semibold text-[13.5px] py-3.5 rounded-full shadow-md transition cursor-pointer"
              >
                Book Tickets — ${totalPrice}
              </button>
            </div>
          )}

          {activeTab === 'About' && (
            <div className="space-y-3 text-[13px] leading-relaxed text-[#291B1C]">
              <p>{event.description}</p>
              {event.organizer && (
                <p className="text-[12px] text-[#887B70]">
                  Presented by <span className="text-[#291B1C] font-medium">{event.organizer}</span>
                </p>
              )}
              <a
                href={event.officialUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#42101E] underline pt-1"
              >
                <span>View Official Discover Hollywood Listing</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>
          )}

          {activeTab === 'Venue' && (
            <div className="space-y-3">
              <div className="bg-white/80 rounded-2xl p-4 border border-[#E6D9C8]">
                <h3 className="font-serif-display text-base font-semibold text-[#291B1C] mb-1">
                  {event.venue}
                </h3>
                <p className="text-xs text-[#887B70] mb-3">{event.address}</p>
                <button
                  onClick={() => navigate('/map')}
                  className="px-4 py-2 rounded-full bg-[#42101E] text-white text-xs font-medium cursor-pointer"
                >
                  Open in Explore Map
                </button>
              </div>
            </div>
          )}

          {activeTab === 'Reviews' && (
            <div className="space-y-3">
              {reviews.slice(0, 3).map((r) => (
                <div
                  key={r.id}
                  className="bg-white/80 rounded-xl p-3 border border-[#E6D9C8] text-xs"
                >
                  <div className="flex items-center justify-between mb-1">
                    <span className="font-semibold text-[#291B1C]">{r.author}</span>
                    <span className="text-[#D8AE68] font-semibold">★ {r.rating}</span>
                  </div>
                  <p className="text-[#291B1C]/85">{r.comment}</p>
                </div>
              ))}
              <button
                onClick={() => navigate('/reviews')}
                className="w-full py-2.5 rounded-full bg-[#D8AE68] text-[#291B1C] text-xs font-semibold cursor-pointer"
              >
                See All Reviews
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Demo Ticket Reservation Modal */}
      {bookingModal && (
        <div className="absolute inset-0 bg-black/60 z-50 flex items-center justify-center p-5">
          <div className="bg-[#F5EBDD] rounded-2xl p-5 max-w-xs w-full text-center shadow-2xl border border-[#D8AE68]/40">
            <CheckCircle2 className="w-10 h-10 text-[#42101E] mx-auto mb-2" />
            <h3 className="font-serif-display text-lg font-semibold text-[#291B1C] mb-1">
              Demo Reservation Preview
            </h3>
            <p className="text-xs text-[#887B70] mb-3">
              {event.title} • {formattedDate}
              <br />
              Estimated Total: <strong className="text-[#291B1C]">${totalPrice}</strong>
            </p>
            <p className="text-[11px] text-[#887B70] bg-white/70 rounded-xl p-2.5 mb-4">
              This is a visual UI prototype. No ticket purchase was made. Visit the official box
              office link to buy real tickets.
            </p>
            <button
              onClick={() => setBookingModal(false)}
              className="w-full py-2.5 rounded-full bg-[#42101E] text-white text-xs font-semibold cursor-pointer"
            >
              Done
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
