import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import {
  ChevronLeft,
  Heart,
  MapPin,
  Phone,
  Clock,
  Star,
  Navigation,
  PlusCircle,
  ExternalLink,
  Check,
} from 'lucide-react';
import { PLACES } from '../../data/places';
import { useApp } from '../../context/AppContext';

export default function PlaceDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { isSaved, toggleSave, itineraries, addToItinerary } = useApp();
  const [addedToTrip, setAddedToTrip] = useState(false);

  const place = PLACES.find((p) => p.id === id) || PLACES[0];
  const saved = isSaved('places', place.id);
  const nearby = PLACES.filter((p) => p.id !== place.id).slice(0, 3);

  const handleAddItinerary = () => {
    const trip = itineraries[0];
    if (trip) {
      addToItinerary(trip.id, 0, {
        id: place.id,
        kind: 'place',
        title: place.name,
        time: '3:00 PM',
        subtitle: place.category,
      });
      setAddedToTrip(true);
      setTimeout(() => setAddedToTrip(false), 2000);
    }
  };

  return (
    <div className="flex-1 bg-[#F5EBDD] pb-8">
      {/* Cover Image */}
      <div className="relative h-[235px] md:h-[300px] overflow-hidden">
        <img src={place.image} alt={place.name} className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-b from-black/50 via-transparent to-[#F5EBDD]" />
        <div className="absolute top-3 lg:top-10 left-4 right-4 flex items-center justify-between">
          <button
            onClick={() => navigate(-1)}
            className="p-2 rounded-full bg-black/40 text-white cursor-pointer"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
          <button
            onClick={() => toggleSave('places', place.id)}
            className="p-2 rounded-full bg-black/40 text-white cursor-pointer"
          >
            <Heart
              className="w-4 h-4"
              fill={saved ? '#D8AE68' : 'none'}
              color={saved ? '#D8AE68' : '#FFFFFF'}
            />
          </button>
        </div>
      </div>

      <div className="px-4 -mt-6 relative z-10 w-full space-y-4">
        <div>
          <span className="inline-block bg-[#42101E] text-white text-[10px] font-semibold uppercase tracking-wider px-2.5 py-0.5 rounded mb-1.5">
            {place.type}
          </span>
          <h1 className="font-serif-display text-[24px] leading-tight text-[#291B1C] font-semibold">
            {place.name}
          </h1>
          <div className="flex items-center gap-2 text-xs text-[#887B70] mt-1">
            <span className="flex items-center gap-1 text-[#291B1C] font-semibold">
              <Star className="w-3.5 h-3.5 text-[#D8AE68] fill-[#D8AE68]" />
              {place.rating}
            </span>
            <span>({place.reviewCount})</span>
            <span>•</span>
            <span>{place.category}</span>
          </div>
        </div>

        <p className="text-[13px] leading-relaxed text-[#291B1C]/90">{place.description}</p>

        {/* Info Card */}
        <div className="bg-white/85 rounded-2xl p-4 border border-[#E6D9C8] space-y-2.5 text-xs">
          <div className="flex items-start gap-2.5">
            <MapPin className="w-4 h-4 text-[#65182B] shrink-0 mt-0.5" />
            <span className="text-[#291B1C]">{place.address}</span>
          </div>
          {place.phone && (
            <div className="flex items-center gap-2.5">
              <Phone className="w-4 h-4 text-[#65182B] shrink-0" />
              <span className="text-[#291B1C]">{place.phone}</span>
            </div>
          )}
          {place.hours && (
            <div className="flex items-center gap-2.5">
              <Clock className="w-4 h-4 text-[#65182B] shrink-0" />
              <span className="text-[#291B1C]">{place.hours}</span>
            </div>
          )}
        </div>

        {/* Actions */}
        <div className="grid grid-cols-2 gap-2.5">
          <button
            onClick={() => navigate('/map')}
            className="flex items-center justify-center gap-1.5 py-3 rounded-full bg-[#42101E] text-white text-xs font-semibold cursor-pointer"
          >
            <Navigation className="w-3.5 h-3.5 text-[#D8AE68]" />
            <span>Directions</span>
          </button>
          <button
            onClick={handleAddItinerary}
            className="flex items-center justify-center gap-1.5 py-3 rounded-full bg-[#D8AE68] text-[#291B1C] text-xs font-semibold cursor-pointer"
          >
            {addedToTrip ? (
              <>
                <Check className="w-3.5 h-3.5" />
                <span>Added to Trip</span>
              </>
            ) : (
              <>
                <PlusCircle className="w-3.5 h-3.5" />
                <span>Add to Itinerary</span>
              </>
            )}
          </button>
        </div>

        <a
          href={place.website}
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#42101E] underline"
        >
          <span>View on DiscoverHollywood.com</span>
          <ExternalLink className="w-3.5 h-3.5" />
        </a>

        {/* Nearby */}
        <div className="pt-2">
          <h3 className="font-serif-display text-[17px] font-semibold text-[#291B1C] mb-2.5">
            Nearby in Hollywood
          </h3>
          <div className="space-y-2.5">
            {nearby.map((n) => (
              <div
                key={n.id}
                onClick={() => navigate(`/place/${n.id}`)}
                className="flex items-center gap-3 bg-white/80 rounded-xl p-2 border border-[#E6D9C8] cursor-pointer"
              >
                <img
                  src={n.image}
                  alt={n.name}
                  className="w-14 h-14 rounded-lg object-cover shrink-0"
                />
                <div className="min-w-0 flex-1">
                  <h4 className="font-serif-display text-[13.5px] font-semibold text-[#291B1C] truncate">
                    {n.name}
                  </h4>
                  <p className="text-[10.5px] text-[#887B70] truncate">{n.category}</p>
                </div>
                <span className="text-xs font-semibold text-[#42101E]">★ {n.rating}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
