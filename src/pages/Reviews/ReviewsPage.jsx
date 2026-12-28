import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ChevronLeft, Search, Star, Pencil, X } from 'lucide-react';
import { useApp } from '../../context/AppContext';

const FILTERS = ['All Reviews', 'Critics', 'Audience'];

export default function ReviewsPage() {
  const navigate = useNavigate();
  const { reviews, addReview } = useApp();
  const [filter, setFilter] = useState('All Reviews');
  const [composerOpen, setComposerOpen] = useState(false);
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState('');

  const filtered = reviews.filter((r) => {
    if (filter === 'All Reviews') return true;
    return r.type === filter;
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!comment.trim()) return;
    addReview({
      venueTitle: 'Hamilton — The Musical',
      rating,
      comment: comment.trim(),
    });
    setComment('');
    setComposerOpen(false);
  };

  return (
    <div className="flex-1 bg-[#F5EBDD] flex flex-col pb-6">
      {/* Large Theatre Stage Header */}
      <div className="relative bg-[#42101E] text-white pb-6">
        <div className="relative h-[170px] md:h-[220px] overflow-hidden">
          <img
            src="https://www.discoverhollywood.com/wp-content/uploads/2024/05/theatre.webp"
            alt="Theatre Stage"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/50 via-black/30 to-[#42101E]" />

          <div className="absolute top-3 lg:top-10 left-4 right-4 flex items-center justify-between">
            <button
              onClick={() => navigate(-1)}
              className="p-1.5 rounded-full bg-black/30 text-white cursor-pointer"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <h1 className="font-serif-display text-[19px] font-semibold text-white">Reviews</h1>
            <button
              onClick={() => navigate('/search')}
              className="p-1.5 rounded-full bg-black/30 text-white cursor-pointer"
            >
              <Search className="w-4 h-4" />
            </button>
          </div>
        </div>

        <div className="px-4 -mt-6 relative z-10">
          <h2 className="font-serif-display text-[22px] text-[#F5EBDD] font-semibold">
            Hamilton — The Musical
          </h2>
          <div className="flex items-center gap-1.5 mt-1 text-[12px] text-[#F5EBDD]/90">
            <Star className="w-3.5 h-3.5 text-[#D8AE68] fill-[#D8AE68]" />
            <span className="font-semibold">4.8</span>
            <span className="text-[#F5EBDD]/70">(2,314 sample &amp; critic reviews)</span>
          </div>
        </div>
      </div>

      {/* Rounded Cream Content Sheet */}
      <div className="flex-1 bg-[#F5EBDD] -mt-3 rounded-t-3xl relative z-10 px-4 pt-4 space-y-3.5 w-full">
        {/* Filter Pills */}
        <div className="grid grid-cols-3 gap-2">
          {FILTERS.map((f) => {
            const active = filter === f;
            return (
              <button
                key={f}
                onClick={() => setFilter(f)}
                className={`py-2 rounded-full text-[11.5px] font-medium transition cursor-pointer ${
                  active
                    ? 'bg-[#42101E] text-white'
                    : 'bg-white/80 text-[#291B1C] border border-[#E6D9C8]'
                }`}
              >
                {f}
              </button>
            );
          })}
        </div>

        {/* Review Cards */}
        <div className="space-y-3">
          {filtered.map((rev) => (
            <div
              key={rev.id}
              className="bg-white/85 rounded-2xl p-3.5 border border-[#E6D9C8] shadow-xs"
            >
              <div className="flex items-center justify-between mb-2">
                <div className="flex items-center gap-2.5">
                  <img
                    src={rev.avatar}
                    alt={rev.author}
                    className="w-9 h-9 rounded-full object-cover border border-[#E6D9C8]"
                  />
                  <div>
                    <div className="flex items-center gap-1.5">
                      <p className="text-[13px] font-semibold text-[#291B1C]">{rev.author}</p>
                      <span
                        className={`text-[9px] px-1.5 py-0.5 rounded font-semibold uppercase ${
                          rev.type === 'Critics'
                            ? 'bg-[#42101E] text-white'
                            : 'bg-[#E6D9C8] text-[#291B1C]'
                        }`}
                      >
                        {rev.type === 'Critics' ? 'Editorial' : 'Visitor'}
                      </span>
                    </div>
                    <div className="flex items-center gap-1 text-[11px] text-[#887B70]">
                      <Star className="w-3 h-3 text-[#D8AE68] fill-[#D8AE68]" />
                      <span className="font-medium text-[#291B1C]">{rev.rating.toFixed(1)}</span>
                      <span>•</span>
                      <span>{rev.date}</span>
                    </div>
                  </div>
                </div>
              </div>
              <p className="text-[12px] leading-relaxed text-[#291B1C]/90">{rev.comment}</p>
            </div>
          ))}
        </div>

        {/* Gold Write a Review CTA */}
        <button
          onClick={() => setComposerOpen(true)}
          className="w-full bg-[#D8AE68] hover:bg-[#e1ba78] text-[#291B1C] font-semibold text-[13.5px] py-3.5 rounded-full flex items-center justify-center gap-2 shadow-md transition cursor-pointer"
        >
          <Pencil className="w-4 h-4" />
          <span>Write a Review</span>
        </button>
      </div>

      {/* Review Composer Modal */}
      {composerOpen && (
        <div className="absolute inset-0 bg-black/60 z-50 flex items-center justify-center p-5">
          <form
            onSubmit={handleSubmit}
            className="bg-[#F5EBDD] rounded-2xl p-5 max-w-xs w-full shadow-2xl border border-[#E6D9C8]"
          >
            <div className="flex items-center justify-between mb-3">
              <h3 className="font-serif-display text-lg font-semibold text-[#291B1C]">
                Write a Review
              </h3>
              <button
                type="button"
                onClick={() => setComposerOpen(false)}
                className="p-1 text-[#887B70] cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="flex items-center gap-1.5 mb-3">
              {[1, 2, 3, 4, 5].map((n) => (
                <button
                  key={n}
                  type="button"
                  onClick={() => setRating(n)}
                  className="cursor-pointer"
                >
                  <Star
                    className="w-5 h-5"
                    fill={n <= rating ? '#D8AE68' : 'none'}
                    color="#D8AE68"
                  />
                </button>
              ))}
            </div>
            <textarea
              rows={3}
              value={comment}
              onChange={(e) => setComment(e.target.value)}
              placeholder="Share your Hollywood experience..."
              className="w-full rounded-xl bg-white border border-[#E6D9C8] p-3 text-xs text-[#291B1C] focus:outline-none focus:border-[#42101E] mb-3"
            />
            <button
              type="submit"
              className="w-full py-2.5 rounded-full bg-[#42101E] text-white text-xs font-semibold cursor-pointer"
            >
              Post Review (Demo)
            </button>
          </form>
        </div>
      )}
    </div>
  );
}
