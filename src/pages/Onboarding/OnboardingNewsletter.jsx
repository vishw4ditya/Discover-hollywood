import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Check, ArrowRight } from 'lucide-react';
import { motion } from 'framer-motion';
import { useApp } from '../../context/AppContext';

const BENEFITS = [
  'Upcoming Shows & Events',
  'Curated Articles & Reviews',
  'Dining, Shopping & Local Highlights',
];

export default function OnboardingNewsletter() {
  const navigate = useNavigate();
  const { subscribeNewsletter, newsletterEmail } = useApp();
  const [email, setEmail] = useState(newsletterEmail || '');
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!email.trim() || !email.includes('@')) {
      setError('Please enter a valid email address.');
      return;
    }
    setError('');
    subscribeNewsletter(email.trim());
    setSubmitted(true);
    setTimeout(() => navigate('/'), 900);
  };

  return (
    <div className="relative flex-1 min-h-full flex flex-col justify-between bg-[#42101E] text-[#F5EBDD] overflow-hidden">
      {/* Full-screen Hollywood Destination Photograph */}
      <img
        src="https://www.discoverhollywood.com/wp-content/uploads/2026/11/Hollywood-Pantages-Theatre.webp"
        alt="Hollywood Boulevard Theatre"
        className="absolute inset-0 w-full h-full object-cover object-center"
      />
      {/* Deep Burgundy Cinematic Overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#42101E]/60 via-[#42101E]/85 to-[#2D0813]/98" />

      {/* Top Skip */}
      <div className="relative z-10 flex items-center justify-end px-4 pt-10 lg:pt-14">
        <button
          onClick={() => navigate('/')}
          className="text-xs font-medium text-[#F5EBDD]/90 hover:text-white px-2 py-1 cursor-pointer"
        >
          Skip
        </button>
      </div>

      {/* Main Content */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45 }}
        className="relative z-10 px-4 pb-10 lg:pb-12 mt-auto"
      >
        <h1 className="font-serif-display text-[32px] leading-[1.12] text-white text-center font-semibold mb-3">
          Stay in the
          <br />
          Hollywood Loop
        </h1>
        <p className="text-[13px] leading-relaxed text-[#F5EBDD]/85 text-center mb-7 max-w-xs mx-auto">
          Subscribe to our E-News for exclusive updates, event alerts, and insider stories.
        </p>

        {/* Three Benefit Statements */}
        <div className="space-y-3 mb-7 max-w-xs mx-auto">
          {BENEFITS.map((b) => (
            <div key={b} className="flex items-center gap-3 text-[13px] text-[#F5EBDD]">
              <Check className="w-4 h-4 text-[#D8AE68] shrink-0" strokeWidth={2.5} />
              <span>{b}</span>
            </div>
          ))}
        </div>

        {/* Email Subscription Form */}
        <form onSubmit={handleSubmit} className="mb-6">
          <div className="flex items-center bg-[#F5EBDD] rounded-xl p-1 pl-4 shadow-lg">
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter your email address"
              className="flex-1 bg-transparent text-[#291B1C] placeholder-[#887B70] text-xs py-2.5 focus:outline-none"
            />
            <button
              type="submit"
              className="bg-[#65182B] hover:bg-[#42101E] text-white p-2.5 rounded-lg transition cursor-pointer"
              aria-label="Subscribe"
            >
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
          {error && <p className="text-[11px] text-[#D8AE68] mt-1.5 text-center">{error}</p>}
          {submitted && (
            <p className="text-[11px] text-[#D8AE68] mt-1.5 text-center font-medium">
              Welcome to Discover Hollywood E-News!
            </p>
          )}
        </form>

        {/* Pagination Dots */}
        <div className="flex items-center justify-center gap-1.5">
          <span className="w-1.5 h-1.5 rounded-full bg-white/40" />
          <span className="w-2 h-2 rounded-full bg-[#FFFFFF]" />
          <span className="w-1.5 h-1.5 rounded-full bg-white/40" />
        </div>
      </motion.div>
    </div>
  );
}
