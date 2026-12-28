import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ChevronLeft, ZoomIn, ZoomOut, ChevronRight, X } from 'lucide-react';
import { PUBLICATIONS } from '../../data/publications';

export default function PublicationsPage() {
  const navigate = useNavigate();
  const [selectedPub, setSelectedPub] = useState(null);
  const [pageIdx, setPageIdx] = useState(0);
  const [zoom, setZoom] = useState(1);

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
          Publications
        </h1>
        <div className="w-7" />
      </div>

      <div className="px-4 pt-2 w-full">
        <p className="text-xs text-[#887B70] mb-4">
          Browse the Discover Hollywood Magazine digital archive. Tap any issue to read.
        </p>

        <div className="grid grid-cols-2 gap-3.5">
          {PUBLICATIONS.map((pub) => (
            <button
              key={pub.id}
              onClick={() => {
                setSelectedPub(pub);
                setPageIdx(0);
                setZoom(1);
              }}
              className="bg-white/85 rounded-2xl p-2.5 border border-[#E6D9C8] shadow-xs text-left group cursor-pointer"
            >
              <div className="rounded-xl overflow-hidden aspect-[3/4] mb-2 bg-[#42101E]/10">
                <img
                  src={pub.cover}
                  alt={pub.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
                />
              </div>
              <span className="text-[9.5px] uppercase tracking-wider font-semibold text-[#65182B]">
                {pub.issue}
              </span>
              <h2 className="font-serif-display text-[13px] font-semibold text-[#291B1C] leading-snug mt-0.5">
                {pub.title}
              </h2>
            </button>
          ))}
        </div>
      </div>

      {/* Fullscreen Magazine Reader Modal */}
      {selectedPub && (
        <div className="absolute inset-0 bg-[#171717] text-[#F5EBDD] z-50 flex flex-col">
          <div className="px-4 pt-4 lg:pt-10 pb-3 flex items-center justify-between border-b border-white/10">
            <button
              onClick={() => setSelectedPub(null)}
              className="p-1.5 rounded-full bg-white/10 text-white cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
            <span className="text-xs font-medium truncate max-w-[180px]">
              {selectedPub.issue} • Page {pageIdx + 1}/{selectedPub.pages.length}
            </span>
            <div className="flex items-center gap-1.5">
              <button
                onClick={() => setZoom((z) => Math.max(0.85, z - 0.15))}
                className="p-1.5 rounded-full bg-white/10 text-white cursor-pointer"
              >
                <ZoomOut className="w-4 h-4" />
              </button>
              <button
                onClick={() => setZoom((z) => Math.min(1.4, z + 0.15))}
                className="p-1.5 rounded-full bg-white/10 text-white cursor-pointer"
              >
                <ZoomIn className="w-4 h-4" />
              </button>
            </div>
          </div>

          <div className="flex-1 overflow-y-auto p-5 flex items-center justify-center">
            <div
              style={{ transform: `scale(${zoom})`, transformOrigin: 'top center' }}
              className="bg-[#F5EBDD] text-[#291B1C] rounded-2xl p-5 max-w-sm w-full shadow-2xl transition-transform"
            >
              <img
                src={selectedPub.pages[pageIdx].image}
                alt={selectedPub.pages[pageIdx].heading}
                className="w-full h-44 object-cover rounded-xl mb-4"
              />
              <h3 className="font-serif-display text-lg font-semibold mb-2">
                {selectedPub.pages[pageIdx].heading}
              </h3>
              <p className="text-xs leading-relaxed text-[#291B1C]/85">
                {selectedPub.pages[pageIdx].body}
              </p>
            </div>
          </div>

          <div className="px-5 py-3 border-t border-white/10 flex items-center justify-between">
            <button
              disabled={pageIdx === 0}
              onClick={() => setPageIdx((i) => i - 1)}
              className="flex items-center gap-1 text-xs px-3 py-1.5 rounded-full bg-white/10 disabled:opacity-40 cursor-pointer"
            >
              <ChevronLeft className="w-4 h-4" />
              <span>Prev</span>
            </button>
            <button
              disabled={pageIdx === selectedPub.pages.length - 1}
              onClick={() => setPageIdx((i) => i + 1)}
              className="flex items-center gap-1 text-xs px-3 py-1.5 rounded-full bg-[#D8AE68] text-[#291B1C] font-semibold disabled:opacity-40 cursor-pointer"
            >
              <span>Next</span>
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
