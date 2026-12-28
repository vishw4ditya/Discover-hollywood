import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Menu, Search, Star, Calendar, Bookmark } from 'lucide-react';
import { ARTICLES } from '../../data/articles';
import { useApp } from '../../context/AppContext';

const TABS = ['News', 'Articles', 'Features', 'Interviews'];

export default function NewsEditorialPage({ onOpenDrawer }) {
  const navigate = useNavigate();
  const { isSaved, toggleSave } = useApp();
  const [activeTab, setActiveTab] = useState('News');

  const tabArticles = ARTICLES.filter((a) => a.tab === activeTab);
  const featured = tabArticles[0] || ARTICLES[0];
  const listArticles = ARTICLES.filter((a) => a.id !== featured.id).slice(0, 4);

  const savedFeatured = isSaved('articles', featured.id);

  return (
    <div className="flex-1 bg-[#F5EBDD] pb-6">
      {/* Header */}
      <div className="sticky top-0 z-30 bg-[#F5EBDD]/95 backdrop-blur-sm px-4 pt-3 pb-2 flex items-center justify-between">
        <button
          onClick={onOpenDrawer}
          className="p-1.5 -ml-1.5 text-[#291B1C] hover:bg-[#E6D9C8]/60 rounded-lg cursor-pointer"
          aria-label="Menu"
        >
          <Menu className="w-5 h-5" />
        </button>

        <div className="flex flex-col items-center leading-none">
          <div className="flex items-center gap-1">
            <span className="text-[9px] tracking-[0.24em] uppercase font-semibold text-[#291B1C]">
              Discover
            </span>
            <Star className="w-3 h-3 text-[#D8AE68] fill-[#D8AE68]" />
          </div>
          <span className="font-serif-display text-[15px] tracking-[0.08em] font-bold text-[#291B1C]">
            HOLLYWOOD
          </span>
        </div>

        <button
          onClick={() => navigate('/search')}
          className="p-1.5 -mr-1.5 text-[#291B1C] hover:bg-[#E6D9C8]/60 rounded-lg cursor-pointer"
          aria-label="Search"
        >
          <Search className="w-5 h-5" />
        </button>
      </div>

      {/* Category Tabs */}
      <div className="px-4 border-b border-[#E6D9C8] flex items-center justify-between w-full">
        {TABS.map((tab) => {
          const active = activeTab === tab;
          return (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`py-2.5 text-[12.5px] font-medium relative transition cursor-pointer ${
                active ? 'text-[#42101E] font-semibold' : 'text-[#887B70] hover:text-[#291B1C]'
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

      <div className="px-4 pt-4 space-y-4 w-full">
        {/* Featured Editorial Card */}
        <div>
          <div
            onClick={() => navigate(`/news/${featured.id}`)}
            className="relative rounded-2xl overflow-hidden h-[230px] shadow-md cursor-pointer group"
          >
            <img
              src={featured.image}
              alt={featured.title}
              className="w-full h-full object-cover group-hover:scale-105 transition duration-700"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#18070B]/95 via-[#291B1C]/45 to-transparent" />
            <div className="absolute bottom-0 left-0 right-0 p-4">
              <span className="inline-block bg-[#65182B] text-white text-[9.5px] font-semibold tracking-wider uppercase px-2 py-0.5 rounded mb-2">
                {featured.badge}
              </span>
              <h2 className="font-serif-display text-[21px] md:text-[25px] leading-[1.18] text-white font-semibold mb-1.5">
                {featured.title}
              </h2>
              <p className="text-[11.5px] text-[#F5EBDD]/85 line-clamp-2 leading-snug">
                {featured.excerpt}
              </p>
            </div>
          </div>

          {/* Date, Read Time & Bookmark Row */}
          <div className="flex items-center justify-between pt-2.5 px-0.5 text-[11px] text-[#887B70]">
            <div className="flex items-center gap-1.5">
              <Calendar className="w-3.5 h-3.5 text-[#887B70]" />
              <span>{featured.date}</span>
              <span>•</span>
              <span>{featured.readTime}</span>
            </div>
            <button
              onClick={() => toggleSave('articles', featured.id)}
              className="p-1 text-[#42101E] cursor-pointer"
              aria-label="Bookmark article"
            >
              <Bookmark
                className="w-4 h-4"
                fill={savedFeatured ? '#42101E' : 'none'}
              />
            </button>
          </div>
        </div>

        {/* Compact Trending Article List */}
        <div className="space-y-3 pt-1">
          {listArticles.map((item) => (
            <div
              key={item.id}
              onClick={() => navigate(`/news/${item.id}`)}
              className="flex items-center gap-3 bg-white/75 hover:bg-white rounded-xl p-2 border border-[#E6D9C8]/70 shadow-xs cursor-pointer transition"
            >
              <img
                src={item.image}
                alt={item.title}
                className="w-[74px] h-[60px] rounded-lg object-cover shrink-0"
              />
              <div className="flex-1 min-w-0">
                <h3 className="font-serif-display text-[13.5px] leading-snug text-[#291B1C] font-semibold line-clamp-2">
                  {item.title}
                </h3>
                <p className="text-[10.5px] text-[#887B70] mt-1">{item.readTime}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
