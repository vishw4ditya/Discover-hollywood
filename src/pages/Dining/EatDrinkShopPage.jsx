import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ChevronLeft, Search, Utensils, Wine, ShoppingBag, Heart, Star, Sparkles } from 'lucide-react';
import { PLACES } from '../../data/places';
import { useApp } from '../../context/AppContext';

const TABS = [
  { id: 'All', label: 'All', icon: Sparkles },
  { id: 'Eat', label: 'Eat', icon: Utensils },
  { id: 'Drink', label: 'Drink', icon: Wine },
  { id: 'Shop', label: 'Shop', icon: ShoppingBag },
];

export default function EatDrinkShopPage() {
  const navigate = useNavigate();
  const { isSaved, toggleSave } = useApp();
  const [activeTab, setActiveTab] = useState('All');

  const foodAndDrink = PLACES.filter((p) => {
    if (activeTab === 'Eat') return p.subType === 'Eat';
    if (activeTab === 'Drink') return p.subType === 'Drink';
    if (activeTab === 'Shop') return false;
    return p.type === 'Food';
  });

  const shops = PLACES.filter((p) => {
    if (activeTab === 'Eat' || activeTab === 'Drink') return false;
    return p.type === 'Shop';
  });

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
        <h1 className="font-serif-display text-[20px] font-semibold text-[#291B1C]">
          Eat, Drink &amp; Shop
        </h1>
        <button
          onClick={() => navigate('/search')}
          className="p-1.5 -mr-1.5 text-[#291B1C] hover:bg-[#E6D9C8]/60 rounded-lg cursor-pointer"
        >
          <Search className="w-5 h-5" />
        </button>
      </div>

      <div className="px-4 pt-2 space-y-5 w-full">
        {/* Four Icon Category Tabs */}
        <div className="grid grid-cols-4 gap-2.5">
          {TABS.map((t) => {
            const Icon = t.icon;
            const active = activeTab === t.id;
            return (
              <button
                key={t.id}
                onClick={() => setActiveTab(t.id)}
                className={`flex flex-col items-center justify-center py-2.5 rounded-xl border transition cursor-pointer ${
                  active
                    ? 'bg-[#42101E] text-white border-[#42101E] shadow-sm'
                    : 'bg-white/80 text-[#291B1C] border-[#E6D9C8] hover:bg-white'
                }`}
              >
                <Icon className={`w-4 h-4 mb-1 ${active ? 'text-[#D8AE68]' : 'text-[#65182B]'}`} />
                <span className="text-[11px] font-medium">{t.label}</span>
              </button>
            );
          })}
        </div>

        {/* Top Picks in Hollywood */}
        {foodAndDrink.length > 0 && (
          <section>
            <div className="flex items-center justify-between mb-2.5">
              <h2 className="font-serif-display text-[17px] font-semibold text-[#291B1C]">
                Top Picks in Hollywood
              </h2>
              <button
                onClick={() => setActiveTab('Eat')}
                className="text-[11px] font-medium text-[#65182B] cursor-pointer"
              >
                See All
              </button>
            </div>

            <div className="flex gap-3 overflow-x-auto no-scrollbar pb-1">
              {foodAndDrink.map((place) => {
                const saved = isSaved('places', place.id);
                return (
                  <div
                    key={place.id}
                    onClick={() => navigate(`/place/${place.id}`)}
                    className="relative shrink-0 w-[255px] h-[168px] rounded-2xl overflow-hidden shadow-md cursor-pointer group"
                  >
                    <img
                      src={place.image}
                      alt={place.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent" />
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        toggleSave('places', place.id);
                      }}
                      className="absolute top-2.5 right-2.5 p-1.5 rounded-full bg-black/40 text-white cursor-pointer"
                    >
                      <Heart
                        className="w-4 h-4"
                        fill={saved ? '#D8AE68' : 'none'}
                        color={saved ? '#D8AE68' : '#FFFFFF'}
                      />
                    </button>
                    <div className="absolute bottom-3 left-3 right-3">
                      <h3 className="font-serif-display text-[17px] text-white font-semibold leading-tight">
                        {place.name}
                      </h3>
                      <div className="flex items-center gap-1 text-[11px] text-[#F5EBDD]/90 mt-0.5">
                        <Star className="w-3 h-3 text-[#D8AE68] fill-[#D8AE68]" />
                        <span className="font-semibold">{place.rating}</span>
                        <span className="text-[#F5EBDD]/70">({place.reviewCount})</span>
                      </div>
                      <p className="text-[10.5px] text-[#F5EBDD]/80 mt-0.5">{place.category}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </section>
        )}

        {/* Shop in Hollywood */}
        {shops.length > 0 && (
          <section>
            <div className="flex items-center justify-between mb-2.5">
              <h2 className="font-serif-display text-[17px] font-semibold text-[#291B1C]">
                Shop in Hollywood
              </h2>
              <button
                onClick={() => setActiveTab('Shop')}
                className="text-[11px] font-medium text-[#65182B] cursor-pointer"
              >
                See All
              </button>
            </div>
            <div className="grid grid-cols-2 gap-3">
              {shops.map((shop) => (
                <button
                  key={shop.id}
                  onClick={() => navigate(`/place/${shop.id}`)}
                  className="relative rounded-2xl overflow-hidden h-[130px] text-left shadow-sm group cursor-pointer"
                >
                  <img
                    src={shop.image}
                    alt={shop.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-transparent" />
                  <div className="absolute bottom-2.5 left-2.5 right-2.5">
                    <p className="font-serif-display text-[13.5px] text-white font-semibold leading-tight">
                      {shop.name}
                    </p>
                    <p className="text-[10px] text-[#D8AE68] mt-0.5">★ {shop.rating}</p>
                  </div>
                </button>
              ))}
            </div>
          </section>
        )}
      </div>
    </div>
  );
}
