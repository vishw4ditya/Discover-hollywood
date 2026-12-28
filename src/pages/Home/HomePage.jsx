import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Sparkles, Utensils, MapPin, BookOpen, Route } from 'lucide-react';
import { ARTICLES } from '../../data/articles';
import { PLACES } from '../../data/places';

const HERO_SLIDES = [
  {
    title: 'Your Guide to Hollywood',
    subtitle: 'Discover events, stories, dining and more — curated for you.',
    image: 'https://www.discoverhollywood.com/wp-content/uploads/2026/11/Experience-Hollywood.webp',
    route: '/explore',
  },
  {
    title: 'Broadway on the Boulevard',
    subtitle: 'Explore the 2026–2027 season at Hollywood Pantages Theatre.',
    image: 'https://www.discoverhollywood.com/wp-content/uploads/2026/11/Hollywood-Pantages-Theatre.webp',
    route: '/events/hamilton-pantages',
  },
  {
    title: 'Taste Classic Hollywood',
    subtitle: 'From Musso & Frank Grill to weekend brunch on Sunset & Vine.',
    image: 'https://www.discoverhollywood.com/wp-content/uploads/2024/05/original_images_image_mKWQgoseh.jpg',
    route: '/dining-shop',
  },
];

const FOR_YOU_CARDS = [
  {
    title: 'Theatre Shows',
    image: 'https://www.discoverhollywood.com/wp-content/uploads/2024/05/theatre.webp',
    route: '/explore/theatre',
  },
  {
    title: 'Music Events',
    image: 'https://www.discoverhollywood.com/wp-content/uploads/2024/05/catalina7739-250150-13-TransparentWhite-1.jpg',
    route: '/explore/music',
  },
  {
    title: 'Film Festivals',
    image: 'https://www.discoverhollywood.com/wp-content/uploads/2026/10/Vista-Theatre-1.webp',
    route: '/explore/festivals',
  },
];

export default function HomePage() {
  const navigate = useNavigate();
  const [heroIdx, setHeroIdx] = useState(0);
  const currentHero = HERO_SLIDES[heroIdx];
  const trending = ARTICLES.slice(0, 3);
  const featuredDining = PLACES.filter((p) => p.type === 'Food').slice(0, 2);

  return (
    <div className="flex-1 bg-[#F5EBDD] pb-6">
      {/* Top Brand Header */}
      <div className="sticky top-0 z-30 bg-[#F5EBDD]/95 backdrop-blur-sm px-4 pt-3 pb-3 flex items-center justify-between">
        <div
          onClick={() => navigate('/')}
          className="flex items-center cursor-pointer"
        >
          <img
            src="https://www.discoverhollywood.com/wp-content/uploads/2025/06/Discover-Hwd-Logo-Lg-0025177.webp"
            alt="Discover Hollywood Logo"
            className="h-9 w-auto object-contain rounded-sm"
          />
        </div>
        <button
          onClick={() => navigate('/profile')}
          className="w-9 h-9 rounded-full overflow-hidden border-2 border-[#D8AE68] shadow-sm cursor-pointer"
        >
          <img
            src="https://www.discoverhollywood.com/wp-content/uploads/2026/11/Harrison-New.jpg"
            alt="Profile"
            className="w-full h-full object-cover"
          />
        </button>
      </div>

      <div className="px-4 space-y-5 w-full">
        {/* Large Cinematic Hero Card */}
        <div className="relative rounded-2xl overflow-hidden h-[205px] shadow-md group">
          <img
            src={currentHero.image}
            alt={currentHero.title}
            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#1E080E]/60 via-[#291B1C]/20 to-[#1E080E]/92" />
          <div className="absolute top-3.5 left-4 z-10 pointer-events-none">
            <p className="font-serif-display text-[14px] text-[#F5EBDD] font-medium drop-shadow">
              Good Morning, Visitor <span className="text-xs">👋</span>
            </p>
          </div>
          <div
            onClick={() => navigate(currentHero.route)}
            className="absolute inset-x-0 bottom-0 p-4 cursor-pointer"
          >
            <h2 className="font-serif-display text-[22px] md:text-[26px] leading-tight text-white font-semibold mb-1">
              {currentHero.title}
            </h2>
            <p className="text-[11.5px] text-[#F5EBDD]/90 max-w-[260px] leading-snug mb-3">
              {currentHero.subtitle}
            </p>
          </div>
          {/* Hero Dots */}
          <div className="absolute bottom-3 left-4 flex items-center gap-1.5 z-10">
            {HERO_SLIDES.map((_, idx) => (
              <button
                key={idx}
                onClick={() => setHeroIdx(idx)}
                className={`h-1.5 rounded-full transition-all cursor-pointer ${
                  heroIdx === idx ? 'w-4 bg-[#D8AE68]' : 'w-1.5 bg-white/50'
                }`}
                aria-label={`Slide ${idx + 1}`}
              />
            ))}
          </div>
        </div>

        {/* For You Section */}
        <section>
          <div className="flex items-center justify-between mb-2.5">
            <h3 className="font-serif-display text-[17px] font-semibold text-[#291B1C]">For You</h3>
            <button
              onClick={() => navigate('/explore')}
              className="text-[11px] font-medium text-[#65182B] hover:underline cursor-pointer"
            >
              See All
            </button>
          </div>
          <div className="grid grid-cols-3 gap-2.5 md:gap-4">
            {FOR_YOU_CARDS.map((card) => (
              <button
                key={card.title}
                onClick={() => navigate(card.route)}
                className="relative rounded-xl overflow-hidden h-[112px] text-left shadow-sm group cursor-pointer"
              >
                <img
                  src={card.image}
                  alt={card.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/25 to-transparent" />
                <span className="absolute bottom-2 left-2.5 right-2 font-serif-display text-[13px] leading-tight text-white font-semibold">
                  {card.title}
                </span>
              </button>
            ))}
          </div>
        </section>

        {/* Quick Explorer Pills */}
        <div className="flex items-center gap-2 overflow-x-auto no-scrollbar py-0.5">
          <button
            onClick={() => navigate('/news')}
            className="shrink-0 flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#42101E] text-white text-[11px] font-medium cursor-pointer"
          >
            <BookOpen className="w-3.5 h-3.5 text-[#D8AE68]" />
            <span>News &amp; Editorial</span>
          </button>
          <button
            onClick={() => navigate('/dining-shop')}
            className="shrink-0 flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white border border-[#E6D9C8] text-[#291B1C] text-[11px] font-medium cursor-pointer"
          >
            <Utensils className="w-3.5 h-3.5 text-[#65182B]" />
            <span>Eat, Drink &amp; Shop</span>
          </button>
          <button
            onClick={() => navigate('/map')}
            className="shrink-0 flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white border border-[#E6D9C8] text-[#291B1C] text-[11px] font-medium cursor-pointer"
          >
            <MapPin className="w-3.5 h-3.5 text-[#65182B]" />
            <span>Interactive Map</span>
          </button>
          <button
            onClick={() => navigate('/itinerary')}
            className="shrink-0 flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white border border-[#E6D9C8] text-[#291B1C] text-[11px] font-medium cursor-pointer"
          >
            <Route className="w-3.5 h-3.5 text-[#65182B]" />
            <span>My Itinerary</span>
          </button>
          <button
            onClick={() => navigate('/assistant')}
            className="shrink-0 flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#D8AE68]/25 border border-[#D8AE68] text-[#291B1C] text-[11px] font-semibold cursor-pointer"
          >
            <Sparkles className="w-3.5 h-3.5 text-[#65182B]" />
            <span>AI Guide</span>
          </button>
        </div>

        {/* Trending Stories */}
        <section>
          <div className="flex items-center justify-between mb-2.5">
            <h3 className="font-serif-display text-[17px] font-semibold text-[#291B1C]">
              Trending Stories
            </h3>
            <button
              onClick={() => navigate('/news')}
              className="text-[11px] font-medium text-[#65182B] hover:underline cursor-pointer"
            >
              See All
            </button>
          </div>
          <div className="space-y-2.5">
            {trending.map((article) => (
              <button
                key={article.id}
                onClick={() => navigate(`/news/${article.id}`)}
                className="w-full flex items-center gap-3 bg-white/80 hover:bg-white rounded-xl p-2.5 border border-[#E6D9C8]/70 shadow-xs text-left transition cursor-pointer"
              >
                <img
                  src={article.image}
                  alt={article.title}
                  className="w-16 h-14 rounded-lg object-cover shrink-0"
                />
                <div className="flex-1 min-w-0">
                  <span className="text-[9.5px] uppercase tracking-wider font-semibold text-[#65182B]">
                    {article.badge}
                  </span>
                  <h4 className="font-serif-display text-[13.5px] leading-snug text-[#291B1C] font-semibold line-clamp-2">
                    {article.title}
                  </h4>
                  <p className="text-[10.5px] text-[#887B70] mt-0.5">{article.readTime}</p>
                </div>
              </button>
            ))}
          </div>
        </section>

        {/* Featured Dining Teaser */}
        <section>
          <div className="flex items-center justify-between mb-2.5">
            <h3 className="font-serif-display text-[17px] font-semibold text-[#291B1C]">
              Classic Dining
            </h3>
            <button
              onClick={() => navigate('/dining-shop')}
              className="text-[11px] font-medium text-[#65182B] hover:underline cursor-pointer"
            >
              Explore All
            </button>
          </div>
          <div className="grid grid-cols-2 gap-3">
            {featuredDining.map((place) => (
              <button
                key={place.id}
                onClick={() => navigate(`/place/${place.id}`)}
                className="relative rounded-xl overflow-hidden h-32 text-left shadow-sm group cursor-pointer"
              >
                <img
                  src={place.image}
                  alt={place.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-transparent" />
                <div className="absolute bottom-2.5 left-2.5 right-2.5">
                  <p className="font-serif-display text-[13px] text-white font-semibold truncate">
                    {place.name}
                  </p>
                  <p className="text-[10px] text-[#D8AE68]">★ {place.rating}</p>
                </div>
              </button>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
