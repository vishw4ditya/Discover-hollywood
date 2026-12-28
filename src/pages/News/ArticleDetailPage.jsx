import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ChevronLeft, Bookmark, Share2, Calendar, ExternalLink } from 'lucide-react';
import { ARTICLES } from '../../data/articles';
import { useApp } from '../../context/AppContext';

export default function ArticleDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { isSaved, toggleSave } = useApp();
  const [copied, setCopied] = useState(false);

  const article = ARTICLES.find((a) => a.id === id) || ARTICLES[0];
  const saved = isSaved('articles', article.id);
  const related = ARTICLES.filter((a) => a.id !== article.id).slice(0, 3);

  const handleShare = () => {
    if (navigator.clipboard) navigator.clipboard.writeText(window.location.href).catch(() => {});
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };

  return (
    <div className="flex-1 bg-[#F5EBDD] pb-8">
      <div className="relative h-[230px] md:h-[300px] overflow-hidden">
        <img src={article.image} alt={article.title} className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-b from-black/50 via-transparent to-[#F5EBDD]" />
        <div className="absolute top-3 lg:top-10 left-4 right-4 flex items-center justify-between">
          <button
            onClick={() => navigate(-1)}
            className="p-2 rounded-full bg-black/40 text-white cursor-pointer"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
          <div className="flex items-center gap-2">
            <button
              onClick={handleShare}
              className="p-2 rounded-full bg-black/40 text-white cursor-pointer"
            >
              <Share2 className="w-4 h-4" />
            </button>
            <button
              onClick={() => toggleSave('articles', article.id)}
              className="p-2 rounded-full bg-black/40 text-white cursor-pointer"
            >
              <Bookmark
                className="w-4 h-4"
                fill={saved ? '#D8AE68' : 'none'}
                color={saved ? '#D8AE68' : '#FFFFFF'}
              />
            </button>
          </div>
        </div>
        {copied && (
          <span className="absolute top-14 right-4 bg-[#D8AE68] text-[#291B1C] text-[10px] font-semibold px-2.5 py-1 rounded-full">
            Link copied
          </span>
        )}
      </div>

      <div className="px-4 -mt-6 relative z-10 w-full">
        <span className="inline-block bg-[#42101E] text-white text-[9.5px] font-semibold tracking-wider uppercase px-2.5 py-0.5 rounded mb-2">
          {article.badge}
        </span>
        <h1 className="font-serif-display text-[24px] leading-[1.18] text-[#291B1C] font-semibold mb-2">
          {article.title}
        </h1>
        <div className="flex items-center gap-2 text-[11px] text-[#887B70] mb-4 pb-3 border-b border-[#E6D9C8]">
          <Calendar className="w-3.5 h-3.5" />
          <span>{article.date}</span>
          <span>•</span>
          <span>{article.readTime}</span>
          <span>•</span>
          <span>{article.author}</span>
        </div>

        <p className="text-[13.5px] leading-relaxed text-[#291B1C] font-medium mb-3">
          {article.excerpt}
        </p>
        <p className="text-[13px] leading-relaxed text-[#291B1C]/85 mb-5">{article.content}</p>

        <a
          href={article.url}
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#42101E] text-white text-xs font-medium mb-6"
        >
          <span>Read Original on DiscoverHollywood.com</span>
          <ExternalLink className="w-3.5 h-3.5" />
        </a>

        <h3 className="font-serif-display text-[17px] font-semibold text-[#291B1C] mb-2.5">
          Related Stories
        </h3>
        <div className="space-y-2.5">
          {related.map((r) => (
            <div
              key={r.id}
              onClick={() => navigate(`/news/${r.id}`)}
              className="flex items-center gap-3 bg-white/80 rounded-xl p-2 border border-[#E6D9C8] cursor-pointer"
            >
              <img
                src={r.image}
                alt={r.title}
                className="w-16 h-14 rounded-lg object-cover shrink-0"
              />
              <div className="min-w-0">
                <h4 className="font-serif-display text-[13px] font-semibold text-[#291B1C] line-clamp-2">
                  {r.title}
                </h4>
                <p className="text-[10.5px] text-[#887B70] mt-0.5">{r.readTime}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
