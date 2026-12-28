import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ChevronLeft, Sparkles, Send } from 'lucide-react';

const SUGGESTIONS = [
  'What can I do in Hollywood today?',
  'Where can I enjoy live music?',
  'Recommend classic restaurants',
  'Create a one-day Hollywood itinerary',
];

function getSimulatedReply(prompt) {
  const q = prompt.toLowerCase();
  if (q.includes('music') || q.includes('jazz')) {
    return 'For live music in Hollywood, check out Catalina Jazz Club (6725 W. Sunset Blvd) featuring Poncho Sanchez, Blue Note Jazz Club for Seth MacFarlane & His Orchestra, or browse vinyl at Amoeba Music (6200 Hollywood Blvd).';
  }
  if (q.includes('restaurant') || q.includes('eat') || q.includes('food') || q.includes('dining')) {
    return 'Top classic dining picks from Discover Hollywood: Musso & Frank Grill (est. 1919 at 6667 Hollywood Blvd), The Cat & Fiddle courtyard pub (742 N Highland Ave), and Miceli’s singing Italian servers (1646 N Las Palmas Ave).';
  }
  if (q.includes('itinerary') || q.includes('one-day')) {
    return 'One-Day Hollywood Itinerary:\n• Morning: Architecture tour at Hollyhock House (Barnsdall Art Park).\n• Afternoon: Crate-digging at Amoeba Music & stroll Hollywood Blvd.\n• Dinner: Classic martinis & steaks at Musso & Frank Grill.\n• Evening: Broadway musical at Hollywood Pantages Theatre.';
  }
  return 'Today in Hollywood (Dec 28), you can catch Hamilton at the Hollywood Pantages Theatre (7:30 PM), enjoy the Hollywood Holiday Concert at the Hollywood Bowl (8:00 PM), or explore the Autry Museum and Hollyhock House.';
}

export default function AssistantPage() {
  const navigate = useNavigate();
  const [messages, setMessages] = useState([
    {
      role: 'assistant',
      text: 'Welcome to the Hollywood AI Guide! Ask me about shows, live music, dining, landmarks, or a custom itinerary.',
    },
  ]);
  const [input, setInput] = useState('');

  const sendMessage = (text) => {
    const clean = text.trim();
    if (!clean) return;
    const reply = getSimulatedReply(clean);
    setMessages((prev) => [
      ...prev,
      { role: 'user', text: clean },
      { role: 'assistant', text: reply },
    ]);
    setInput('');
  };

  return (
    <div className="flex-1 bg-[#F5EBDD] flex flex-col h-full">
      {/* Header */}
      <div className="px-4 pt-3 lg:pt-10 pb-3 bg-[#42101E] text-white flex items-center justify-between shrink-0">
        <button
          onClick={() => navigate(-1)}
          className="p-1.5 -ml-1.5 text-[#F5EBDD] cursor-pointer"
        >
          <ChevronLeft className="w-5 h-5" />
        </button>
        <div className="flex items-center gap-1.5">
          <Sparkles className="w-4 h-4 text-[#D8AE68]" />
          <h1 className="font-serif-display text-[17px] font-semibold">Hollywood AI Guide</h1>
        </div>
        <div className="w-7" />
      </div>

      {/* Chat Messages */}
      <div className="flex-1 overflow-y-auto p-4 space-y-3 no-scrollbar">
        {messages.map((m, idx) => (
          <div
            key={idx}
            className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}
          >
            <div
              className={`max-w-[85%] rounded-2xl px-3.5 py-2.5 text-xs leading-relaxed whitespace-pre-line ${
                m.role === 'user'
                  ? 'bg-[#42101E] text-white rounded-br-sm'
                  : 'bg-white text-[#291B1C] border border-[#E6D9C8] rounded-bl-sm shadow-xs'
              }`}
            >
              {m.text}
            </div>
          </div>
        ))}
      </div>

      {/* Suggested Questions */}
      <div className="px-4 pb-2 flex gap-1.5 overflow-x-auto no-scrollbar shrink-0">
        {SUGGESTIONS.map((s) => (
          <button
            key={s}
            onClick={() => sendMessage(s)}
            className="shrink-0 px-3 py-1.5 rounded-full bg-white border border-[#E6D9C8] text-[10.5px] font-medium text-[#42101E] hover:bg-[#D8AE68]/20 cursor-pointer"
          >
            {s}
          </button>
        ))}
      </div>

      {/* Input Bar */}
      <form
        onSubmit={(e) => {
          e.preventDefault();
          sendMessage(input);
        }}
        className="p-3 bg-[#F5EBDD] border-t border-[#E6D9C8] flex items-center gap-2 shrink-0"
      >
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Ask about Hollywood..."
          className="flex-1 bg-white rounded-full px-4 py-2.5 text-xs text-[#291B1C] border border-[#E6D9C8] focus:outline-none focus:border-[#42101E]"
        />
        <button
          type="submit"
          className="p-2.5 rounded-full bg-[#42101E] text-[#D8AE68] hover:bg-[#65182B] cursor-pointer"
        >
          <Send className="w-4 h-4" />
        </button>
      </form>
    </div>
  );
}
