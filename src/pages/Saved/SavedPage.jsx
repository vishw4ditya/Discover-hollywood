import React, { useState, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { ChevronLeft, Search, Bookmark, Mail, ArrowRight } from 'lucide-react';
import { ARTICLES } from '../../data/articles';
import { EVENTS } from '../../data/events';
import { PLACES } from '../../data/places';
import { useApp } from '../../context/AppContext';

const TABS = ['All', 'Articles', 'Events', 'Places'];

export default function SavedPage() {
  const navigate = useNavigate();
  const { saved, toggleSave, newsletterEmail, subscribeNewsletter } = useApp();
  const [tab, setTab] = useState('All');
  const [email, setEmail] = useState(newsletterEmail || '');
  const [subscribedMsg, setSubscribedMsg] = useState(false);

  const items = useMemo(() => {
    const list = [];
    if (tab === 'All' || tab === 'Articles') {
      saved.articles.forEach((id) => {
        const a = ARTICLES.find((x) => x.id === id);
        if (a) {
          list.push({
            id: a.id,
            category: 'articles',
            title: a.title,
            meta: `Article • ${a.readTime}`,
            image: a.image,
            route: `/news/${a.id}`,
          });
        }
      });
    }
    if (tab === 'All' || tab === 'Events') {
      saved.events.forEach((id) => {
        const e = EVENTS.find((x) => x.id === id);
        if (e) {
          list.push({
            id: e.id,
            category: 'events',
            title: e.title,
            meta: `Event • ${e.date}`,
            image: e.poster || e.image,
            route: `/events/${e.id}`,
          });
        }
      });
    }
    if (tab === 'All' || tab === 'Places') {
      saved.places.forEach((id) => {
        const p = PLACES.find((x) => x.id === id);
        if (p) {
          list.push({
            id: p.id,
            category: 'places',
            title: p.name,
            meta: p.category,
            image: p.image,
            route: `/place/${p.id}`,
          });
        }
      });
    }
    return list;
  }, [saved, tab]);

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (!email.trim() || !email.includes('@')) return;
    subscribeNewsletter(email.trim());
    setSubscribedMsg(true);
    setTimeout(() => setSubscribedMsg(false), 2500);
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
        <h1 className="font-serif-display text-[20px] font-semibold text-[#291B1C]">Saved</h1>
        <button
          onClick={() => navigate('/search')}
          className="p-1.5 -mr-1.5 text-[#291B1C] hover:bg-[#E6D9C8]/60 rounded-lg cursor-pointer"
        >
          <Search className="w-5 h-5" />
        </button>
      </div>

      <div className="px-4 pt-2 space-y-4 w-full">
        {/* Filter Tabs */}
        <div className="grid grid-cols-4 gap-2">
          {TABS.map((t) => {
            const active = tab === t;
            return (
              <button
                key={t}
                onClick={() => setTab(t)}
                className={`py-2 rounded-full text-[11.5px] font-medium transition cursor-pointer ${
                  active
                    ? 'bg-[#42101E] text-white'
                    : 'bg-white/80 text-[#291B1C] border border-[#E6D9C8]'
                }`}
              >
                {t}
              </button>
            );
          })}
        </div>

        {/* Saved Items List */}
        {items.length === 0 ? (
          <div className="bg-white/80 rounded-2xl p-6 text-center border border-[#E6D9C8]">
            <p className="text-xs text-[#887B70] mb-2">No saved items in this category yet.</p>
            <button
              onClick={() => navigate('/explore')}
              className="text-xs font-semibold text-[#42101E] underline cursor-pointer"
            >
              Explore Hollywood
            </button>
          </div>
        ) : (
          <div className="space-y-2.5">
            {items.map((item) => (
              <div
                key={`${item.category}-${item.id}`}
                onClick={() => navigate(item.route)}
                className="flex items-center gap-3 bg-white/85 hover:bg-white rounded-xl p-2.5 border border-[#E6D9C8] shadow-xs cursor-pointer transition"
              >
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-16 h-14 rounded-lg object-cover shrink-0"
                />
                <div className="flex-1 min-w-0">
                  <h3 className="font-serif-display text-[13.5px] font-semibold text-[#291B1C] line-clamp-2 leading-snug">
                    {item.title}
                  </h3>
                  <p className="text-[10.5px] text-[#887B70] mt-0.5 truncate">{item.meta}</p>
                </div>
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    toggleSave(item.category, item.id);
                  }}
                  className="p-1.5 text-[#42101E] cursor-pointer"
                  aria-label="Remove bookmark"
                >
                  <Bookmark className="w-4 h-4" fill="#42101E" />
                </button>
              </div>
            ))}
          </div>
        )}

        {/* Get Hollywood E-News Card */}
        <div className="bg-[#EFE3D3] rounded-2xl p-4 border border-[#E6D9C8] text-center mt-2">
          <div className="w-9 h-9 rounded-xl bg-[#42101E]/10 flex items-center justify-center mx-auto mb-2">
            <Mail className="w-5 h-5 text-[#42101E]" />
          </div>
          <h3 className="font-serif-display text-[16px] font-semibold text-[#291B1C]">
            Get Hollywood E-News
          </h3>
          <p className="text-[11px] text-[#887B70] mt-0.5 mb-3 max-w-xs mx-auto">
            Weekly updates on shows, events, dining and more — straight to your inbox.
          </p>
          <form onSubmit={handleSubscribe} className="flex items-center bg-white rounded-xl p-1 pl-3 border border-[#E6D9C8]">
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter your email"
              className="flex-1 bg-transparent text-xs text-[#291B1C] placeholder-[#887B70] focus:outline-none"
            />
            <button
              type="submit"
              className="bg-[#42101E] hover:bg-[#65182B] text-white p-2 rounded-lg cursor-pointer"
              aria-label="Subscribe"
            >
              <ArrowRight className="w-4 h-4" />
            </button>
          </form>
          {subscribedMsg && (
            <p className="text-[11px] text-[#42101E] font-medium mt-1.5">
              Subscribed! Thank you for joining Discover Hollywood.
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
