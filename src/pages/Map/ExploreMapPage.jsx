import React, { useEffect, useRef, useState, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import L from 'leaflet';
import {
  ChevronLeft,
  Search,
  Calendar,
  Theater,
  Utensils,
  ShoppingBag,
  Star,
  X,
  Navigation,
} from 'lucide-react';
import { PLACES } from '../../data/places';
import { EVENTS } from '../../data/events';

const FILTERS = [
  { id: 'Events', label: 'Events', icon: Calendar, color: '#D8AE68' },
  { id: 'Theatre', label: 'Theatre', icon: Theater, color: '#8E2440' },
  { id: 'Food', label: 'Food', icon: Utensils, color: '#C84B31' },
  { id: 'Shop', label: 'Shop', icon: ShoppingBag, color: '#5A4AE3' },
];

export default function ExploreMapPage() {
  const navigate = useNavigate();
  const mapRef = useRef(null);
  const leafletMapRef = useRef(null);
  const markersLayerRef = useRef(null);

  const [activeFilter, setActiveFilter] = useState('Events');
  const [query, setQuery] = useState('');
  const [selected, setSelected] = useState(null);

  const allPoints = useMemo(() => {
    const eventPoints = EVENTS.map((e) => ({
      id: e.id,
      name: e.title,
      category: 'Events',
      subLabel: e.venue,
      distance: '0.4 mi',
      rating: 4.8,
      lat: e.lat,
      lng: e.lng,
      image: e.image,
      route: `/events/${e.id}`,
      color: '#D8AE68',
    }));
    const placePoints = PLACES.map((p) => ({
      id: p.id,
      name: p.name,
      category: p.type === 'Music' ? 'Events' : p.type === 'Place' ? 'Theatre' : p.type,
      subLabel: p.category.split('•')[0].trim(),
      distance: p.distance || '0.5 mi',
      rating: p.rating,
      lat: p.lat,
      lng: p.lng,
      image: p.image,
      route: `/place/${p.id}`,
      color:
        p.type === 'Food'
          ? '#C84B31'
          : p.type === 'Shop'
          ? '#5A4AE3'
          : '#8E2440',
    }));
    return [...placePoints, ...eventPoints];
  }, []);

  const filteredPoints = useMemo(() => {
    return allPoints.filter((pt) => {
      const matchesCat = activeFilter === 'All' || pt.category === activeFilter;
      const matchesQ =
        !query.trim() ||
        pt.name.toLowerCase().includes(query.toLowerCase()) ||
        pt.subLabel.toLowerCase().includes(query.toLowerCase());
      return matchesCat && matchesQ;
    });
  }, [allPoints, activeFilter, query]);

  useEffect(() => {
    if (!selected && filteredPoints.length > 0) {
      const pantages = filteredPoints.find((p) => p.id.includes('pantages')) || filteredPoints[0];
      setSelected(pantages);
    }
  }, [filteredPoints, selected]);

  // Initialize Leaflet Map with CartoDB Dark Matter tiles
  useEffect(() => {
    if (!mapRef.current || leafletMapRef.current) return;

    const map = L.map(mapRef.current, {
      center: [34.1016, -118.329],
      zoom: 14,
      zoomControl: false,
    });

    L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
      attribution: '&copy; OpenStreetMap contributors',
      maxZoom: 19,
    }).addTo(map);

    markersLayerRef.current = L.layerGroup().addTo(map);
    leafletMapRef.current = map;

    return () => {
      map.remove();
      leafletMapRef.current = null;
    };
  }, []);

  // Update markers when filter or search changes
  useEffect(() => {
    const layer = markersLayerRef.current;
    const map = leafletMapRef.current;
    if (!layer || !map) return;

    layer.clearLayers();

    filteredPoints.forEach((pt) => {
      const isSelected = selected?.id === pt.id;
      const icon = L.divIcon({
        className: 'custom-dh-pin',
        html: `<div style="width:${isSelected ? 34 : 28}px;height:${
          isSelected ? 34 : 28
        }px;border-radius:9999px;background:${pt.color};border:2.5px solid #FFFFFF;box-shadow:0 4px 12px rgba(0,0,0,0.55);display:flex;align-items:center;justify-content:center;color:#fff;font-size:12px;font-weight:700;cursor:pointer;">★</div>`,
        iconSize: [isSelected ? 34 : 28, isSelected ? 34 : 28],
        iconAnchor: [isSelected ? 17 : 14, isSelected ? 17 : 14],
      });

      const marker = L.marker([pt.lat, pt.lng], { icon }).addTo(layer);
      marker.on('click', () => {
        setSelected(pt);
        map.panTo([pt.lat, pt.lng], { animate: true });
      });
    });
  }, [filteredPoints, selected]);

  return (
    <div className="flex-1 bg-[#F5EBDD] flex flex-col relative overflow-hidden">
      {/* Header & Search */}
      <div className="px-4 pt-3 pb-3 bg-[#F5EBDD] z-20 shrink-0">
        <div className="flex items-center justify-between mb-2.5">
          <button
            onClick={() => navigate(-1)}
            className="p-1.5 -ml-1.5 text-[#291B1C] hover:bg-[#E6D9C8]/60 rounded-lg cursor-pointer"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
          <h1 className="font-serif-display text-[19px] font-semibold text-[#291B1C]">
            Explore Hollywood
          </h1>
          <div className="w-7" />
        </div>

        <div className="flex items-center gap-2 bg-white rounded-full px-3.5 py-2 border border-[#E6D9C8] shadow-xs mb-2.5">
          <Search className="w-4 h-4 text-[#887B70] shrink-0" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search for events, places, dining..."
            className="flex-1 bg-transparent text-xs text-[#291B1C] placeholder-[#887B70] focus:outline-none"
          />
          {query && (
            <button onClick={() => setQuery('')} className="text-[#887B70] cursor-pointer">
              <X className="w-3.5 h-3.5" />
            </button>
          )}
        </div>

        {/* Filter Chips */}
        <div className="flex items-center gap-2 overflow-x-auto no-scrollbar">
          {FILTERS.map((f) => {
            const Icon = f.icon;
            const active = activeFilter === f.id;
            return (
              <button
                key={f.id}
                onClick={() => {
                  setActiveFilter(f.id);
                  setSelected(null);
                }}
                className={`shrink-0 flex items-center gap-1.5 px-3 py-1.5 rounded-full text-[11px] font-medium transition cursor-pointer ${
                  active
                    ? 'bg-[#42101E] text-white shadow-xs'
                    : 'bg-white text-[#291B1C] border border-[#E6D9C8]'
                }`}
              >
                <Icon className={`w-3 h-3 ${active ? 'text-[#D8AE68]' : 'text-[#65182B]'}`} />
                <span>{f.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Interactive Leaflet Map Container */}
      <div className="relative flex-1 min-h-[380px]">
        <div ref={mapRef} className="w-full h-full z-10" />

        {/* Selected Location Card at Bottom */}
        {selected && (
          <div className="absolute bottom-3 left-4 right-4 z-20">
            <div className="bg-[#F5EBDD] rounded-2xl p-2.5 shadow-2xl border border-[#D8AE68]/40 flex items-center gap-3">
              <img
                src={selected.image}
                alt={selected.name}
                onClick={() => navigate(selected.route)}
                className="w-16 h-16 rounded-xl object-cover shrink-0 cursor-pointer"
              />
              <div
                onClick={() => navigate(selected.route)}
                className="flex-1 min-w-0 cursor-pointer"
              >
                <h3 className="font-serif-display text-[15px] font-semibold text-[#291B1C] truncate">
                  {selected.name}
                </h3>
                <p className="text-[11px] text-[#887B70] truncate">
                  {selected.subLabel} • {selected.distance}
                </p>
                <div className="flex items-center justify-between mt-1">
                  <div className="flex items-center gap-1 text-[11.5px] font-semibold text-[#291B1C]">
                    <Star className="w-3.5 h-3.5 text-[#D8AE68] fill-[#D8AE68]" />
                    <span>{selected.rating}</span>
                  </div>
                  <span className="inline-flex items-center gap-1 text-[10.5px] font-semibold text-[#42101E]">
                    <Navigation className="w-3 h-3" />
                    Details
                  </span>
                </div>
              </div>
              <button
                onClick={() => setSelected(null)}
                className="p-1 text-[#887B70] hover:text-[#291B1C] self-start cursor-pointer"
                aria-label="Close"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
