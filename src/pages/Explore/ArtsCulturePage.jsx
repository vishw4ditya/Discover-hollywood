import React from 'react';
import { useNavigate } from 'react-router-dom';
import { ChevronLeft, Search, Utensils, MapPin } from 'lucide-react';
import { ARTS_CATEGORIES } from '../../data/places';

export default function ArtsCulturePage() {
  const navigate = useNavigate();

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
          Arts &amp; Culture
        </h1>
        <button
          onClick={() => navigate('/search')}
          className="p-1.5 -mr-1.5 text-[#291B1C] hover:bg-[#E6D9C8]/60 rounded-lg cursor-pointer"
        >
          <Search className="w-5 h-5" />
        </button>
      </div>

      <div className="px-4 pt-2 space-y-4 w-full">
        {/* Quick Links to Dining & Map */}
        <div className="grid grid-cols-2 gap-2.5">
          <button
            onClick={() => navigate('/dining-shop')}
            className="flex items-center justify-center gap-2 py-2.5 px-3 rounded-xl bg-[#42101E] text-white text-xs font-medium shadow-xs cursor-pointer"
          >
            <Utensils className="w-3.5 h-3.5 text-[#D8AE68]" />
            <span>Eat, Drink &amp; Shop</span>
          </button>
          <button
            onClick={() => navigate('/map')}
            className="flex items-center justify-center gap-2 py-2.5 px-3 rounded-xl bg-white border border-[#E6D9C8] text-[#291B1C] text-xs font-medium shadow-xs cursor-pointer"
          >
            <MapPin className="w-3.5 h-3.5 text-[#65182B]" />
            <span>Explore Map</span>
          </button>
        </div>

        {/* Two-Column Photographic Category Grid */}
        <div className="grid grid-cols-2 gap-3">
          {ARTS_CATEGORIES.map((cat) => (
            <button
              key={cat.id}
              onClick={() => navigate(`/explore/${cat.id}`)}
              className="relative rounded-2xl overflow-hidden h-[155px] shadow-sm group cursor-pointer"
            >
              <img
                src={cat.image}
                alt={cat.title}
                className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/25 to-black/15" />
              <div className="absolute inset-x-0 bottom-3 text-center px-2">
                <h2 className="font-serif-display text-[17px] text-white font-semibold drop-shadow">
                  {cat.title}
                </h2>
                <p className="text-[10px] text-[#D8AE68] font-medium">{cat.count}</p>
              </div>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
