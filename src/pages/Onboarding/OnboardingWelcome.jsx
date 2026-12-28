import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Star, ArrowRight } from 'lucide-react';
import { motion } from 'framer-motion';

export default function OnboardingWelcome() {
  const navigate = useNavigate();

  return (
    <div className="relative flex-1 min-h-full flex flex-col justify-between bg-[#42101E] text-[#F5EBDD] overflow-hidden">
      {/* Full-screen Hollywood Background Photograph */}
      <img
        src="https://www.discoverhollywood.com/wp-content/uploads/2026/11/Hollywood-Attractions.webp"
        alt="Hollywood Sunset & Sign"
        className="absolute inset-0 w-full h-full object-cover object-center"
      />
      {/* Cinematic Sunset & Deep Burgundy Overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#42101E]/70 via-[#42101E]/45 to-[#290812]/95" />

      {/* Top Bar */}
      <div className="relative z-10 flex items-center justify-end px-4 pt-10 lg:pt-14">
        <button
          onClick={() => navigate('/')}
          className="text-xs font-medium text-[#F5EBDD]/90 hover:text-white px-2 py-1 cursor-pointer"
        >
          Skip
        </button>
      </div>

      {/* Center Brand Logo */}
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="relative z-10 flex flex-col items-center text-center px-6 -mt-6"
      >
        <Star className="w-6 h-6 text-[#D8AE68] fill-[#D8AE68] mb-1.5 drop-shadow" />
        <span className="text-[11px] tracking-[0.28em] uppercase text-[#F5EBDD]/90 font-medium">
          Discover
        </span>
        <h1 className="font-serif-display text-2xl tracking-[0.14em] text-[#F5EBDD] font-semibold">
          HOLLYWOOD
        </h1>
      </motion.div>

      {/* Bottom Headline & CTA */}
      <motion.div
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.1 }}
        className="relative z-10 px-4 pb-10 lg:pb-12 pt-16"
      >
        <h2 className="font-serif-display text-[30px] leading-[1.15] text-[#FFFFFF] font-semibold mb-3">
          Explore Hollywood&apos;s Arts, Culture &amp; Events
        </h2>
        <p className="text-[13px] leading-relaxed text-[#F5EBDD]/85 mb-6 max-w-sm">
          Shows, Events, Dining, Shopping and Stories from the Heart of Hollywood.
        </p>

        {/* Pagination Dots */}
        <div className="flex items-center justify-center gap-1.5 mb-5">
          <span className="w-2 h-2 rounded-full bg-[#FFFFFF]" />
          <span className="w-1.5 h-1.5 rounded-full bg-white/40" />
          <span className="w-1.5 h-1.5 rounded-full bg-white/40" />
        </div>

        <button
          onClick={() => navigate('/onboarding/newsletter')}
          className="w-full bg-[#D8AE68] hover:bg-[#e1ba78] active:scale-[0.99] text-[#291B1C] font-semibold text-sm py-3.5 rounded-full flex items-center justify-center gap-2 shadow-lg transition cursor-pointer"
        >
          <span>Get Started</span>
          <ArrowRight className="w-4 h-4" />
        </button>
      </motion.div>
    </div>
  );
}
