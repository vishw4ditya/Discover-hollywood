import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ChevronLeft, Search } from 'lucide-react';
import { ARTS_CATEGORIES, PLACES } from '../../data/places';
import { EVENTS } from '../../data/events';

export default function CategoryDetailPage() {
  const { category } = useParams();
  const navigate = useNavigate();
  const [query, setQuery] = useState('');

  const catInfo =
    ARTS_CATEGORIES.find((c) => c.id === category) || ARTS_CATEGORIES[0];

  const matchingPlaces = PLACES.filter(
    (p) =>
      p.name.toLowerCase().includes(query.toLowerCase()) ||
      p.category.toLowerCase().includes(query.toLowerCase())
  ).slice(0, 6);

  const matchingEvents = EVENTS.filter((e) =>
    e.title.toLowerCase().includes(query.toLowerCase())
  ).slice(0, 4);

  return (
    <div className="flex-1 bg-[#F5EBDD] pb-8">
      <div className="relative h-[180px] md:h-[240px] overflow-hidden">
        <img
          src={catInfo.image}
          alt={catInfo.title}
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/50 via-black/35 to-[#F5EBDD]" />
        <button
          onClick={() => navigate(-1)}
          className="absolute top-3 lg:top-10 left-4 p-2 rounded-full bg-black/40 text-white cursor-pointer"
        >
          <ChevronLeft className="w-5 h-5" />
        </button>
        <div className="absolute bottom-4 left-5 right-5">
          <span className="text-[10px] uppercase tracking-widest text-[#D8AE68] font-semibold">
            {catInfo.count}
          </span>
          <h1 className="font-serif-display text-[26px] text-[#291B1C] font-semibold">
            {catInfo.title}
          </h1>
        </div>
      </div>

      <div className="px-4 pt-2 space-y-4 w-full">
        <p className="text-xs text-[#887B70] leading-relaxed">{catInfo.description}</p>

        <div className="flex items-center gap-2 bg-white rounded-full px-3.5 py-2 border border-[#E6D9C8]">
          <Search className="w-4 h-4 text-[#887B70]" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={`Filter ${catInfo.title.toLowerCase()}...`}
            className="flex-1 bg-transparent text-xs text-[#291B1C] focus:outline-none"
          />
        </div>

        <section>
          <h2 className="font-serif-display text-[16px] font-semibold text-[#291B1C] mb-2">
            Featured Venues &amp; Highlights
          </h2>
          <div className="space-y-2.5">
            {matchingPlaces.map((p) => (
              <div
                key={p.id}
                onClick={() => navigate(`/place/${p.id}`)}
                className="flex items-center gap-3 bg-white/85 rounded-xl p-2.5 border border-[#E6D9C8] cursor-pointer"
              >
                <img
                  src={p.image}
                  alt={p.name}
                  className="w-16 h-14 rounded-lg object-cover shrink-0"
                />
                <div className="min-w-0 flex-1">
                  <h3 className="font-serif-display text-[13.5px] font-semibold text-[#291B1C] truncate">
                    {p.name}
                  </h3>
                  <p className="text-[10.5px] text-[#887B70] truncate">{p.category}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section>
          <h2 className="font-serif-display text-[16px] font-semibold text-[#291B1C] mb-2">
            Upcoming Events
          </h2>
          <div className="space-y-2.5">
            {matchingEvents.map((ev) => (
              <div
                key={ev.id}
                onClick={() => navigate(`/events/${ev.id}`)}
                className="flex items-center gap-3 bg-white/85 rounded-xl p-2.5 border border-[#E6D9C8] cursor-pointer"
              >
                <img
                  src={ev.poster || ev.image}
                  alt={ev.title}
                  className="w-14 h-14 rounded-lg object-cover shrink-0"
                />
                <div className="min-w-0 flex-1">
                  <h3 className="font-serif-display text-[13.5px] font-semibold text-[#291B1C] truncate">
                    {ev.title}
                  </h3>
                  <p className="text-[10.5px] text-[#887B70] truncate">
                    {ev.venue} • {ev.date}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
