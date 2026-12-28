import React, { useState, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { ChevronLeft, Search, X } from 'lucide-react';
import { EVENTS } from '../../data/events';
import { PLACES } from '../../data/places';
import { ARTICLES } from '../../data/articles';

export default function SearchPage() {
  const navigate = useNavigate();
  const [query, setQuery] = useState('');

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    const ev = EVENTS.filter(
      (e) =>
        !q ||
        e.title.toLowerCase().includes(q) ||
        e.venue.toLowerCase().includes(q) ||
        e.category.toLowerCase().includes(q)
    ).map((e) => ({
      id: e.id,
      title: e.title,
      sub: `Event • ${e.venue}`,
      image: e.poster || e.image,
      route: `/events/${e.id}`,
    }));

    const pl = PLACES.filter(
      (p) =>
        !q ||
        p.name.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q)
    ).map((p) => ({
      id: p.id,
      title: p.name,
      sub: p.category,
      image: p.image,
      route: `/place/${p.id}`,
    }));

    const ar = ARTICLES.filter(
      (a) =>
        !q ||
        a.title.toLowerCase().includes(q) ||
        a.excerpt.toLowerCase().includes(q)
    ).map((a) => ({
      id: a.id,
      title: a.title,
      sub: `Article • ${a.readTime}`,
      image: a.image,
      route: `/news/${a.id}`,
    }));

    return [...ev, ...pl, ...ar].slice(0, 15);
  }, [query]);

  return (
    <div className="flex-1 bg-[#F5EBDD] pb-8">
      <div className="sticky top-0 z-30 bg-[#F5EBDD]/95 backdrop-blur-sm px-4 pt-3 pb-3 flex items-center gap-2">
        <button
          onClick={() => navigate(-1)}
          className="p-1.5 -ml-1.5 text-[#291B1C] cursor-pointer"
        >
          <ChevronLeft className="w-5 h-5" />
        </button>
        <div className="flex-1 flex items-center gap-2 bg-white rounded-full px-3.5 py-2 border border-[#E6D9C8]">
          <Search className="w-4 h-4 text-[#887B70]" />
          <input
            autoFocus
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search shows, dining, landmarks..."
            className="flex-1 bg-transparent text-xs text-[#291B1C] focus:outline-none"
          />
          {query && (
            <button onClick={() => setQuery('')} className="text-[#887B70] cursor-pointer">
              <X className="w-3.5 h-3.5" />
            </button>
          )}
        </div>
      </div>

      <div className="px-4 space-y-2.5 w-full">
        {results.map((r) => (
          <div
            key={`${r.route}-${r.id}`}
            onClick={() => navigate(r.route)}
            className="flex items-center gap-3 bg-white/85 rounded-xl p-2.5 border border-[#E6D9C8] cursor-pointer"
          >
            <img
              src={r.image}
              alt={r.title}
              className="w-14 h-14 rounded-lg object-cover shrink-0"
            />
            <div className="min-w-0 flex-1">
              <h3 className="font-serif-display text-[13.5px] font-semibold text-[#291B1C] truncate">
                {r.title}
              </h3>
              <p className="text-[10.5px] text-[#887B70] truncate">{r.sub}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
