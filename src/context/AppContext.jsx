import React, { createContext, useContext, useState, useEffect } from 'react';
import { INITIAL_REVIEWS } from '../data/reviews';

const AppContext = createContext(null);

const DEFAULT_SAVED = {
  articles: ['pantages-2027-season'],
  events: ['hamilton-pantages'],
  places: ['musso-frank-grill'],
};

const DEFAULT_ITINERARY = [
  {
    id: 'trip-1',
    title: 'Weekend in Classic Hollywood',
    dates: 'Dec 28 – Dec 29, 2026',
    days: [
      {
        day: 'Day 1 — Dec 28',
        items: [
          { id: 'musso-frank-grill', kind: 'place', title: 'Musso & Frank Grill', time: '5:30 PM', subtitle: 'Pre-show dinner on Hollywood Blvd' },
          { id: 'hamilton-pantages', kind: 'event', title: 'Hamilton — The Musical', time: '7:30 PM', subtitle: 'Hollywood Pantages Theatre' },
        ],
      },
      {
        day: 'Day 2 — Dec 29',
        items: [
          { id: 'hollyhock-house', kind: 'place', title: 'Hollyhock House at Barnsdall Art Park', time: '11:30 AM', subtitle: 'Architecture & Hollywood Sign views' },
          { id: 'amoeba-music', kind: 'place', title: 'Amoeba Music Hollywood', time: '2:30 PM', subtitle: 'Vinyl & film browsing' },
        ],
      },
    ],
  },
];

const DEFAULT_NOTIFICATIONS = [
  {
    id: 'n1',
    title: 'Tonight: Hamilton at Pantages Theatre',
    body: 'Doors open at 6:30 PM. Arrive early for Art Deco lobby photos.',
    time: '2h ago',
    unread: true,
    route: '/events/hamilton-pantages',
  },
  {
    id: 'n2',
    title: 'New Feature: 2027 Pantages Season',
    body: 'Discover the newly announced Broadway shows coming to Hollywood.',
    time: '1d ago',
    unread: true,
    route: '/news/pantages-2027-season',
  },
  {
    id: 'n3',
    title: 'NYE Countdown Comedy Bash',
    body: 'Laugh Factory & Catalina Jazz Club have limited New Year’s Eve seating.',
    time: '2d ago',
    unread: false,
    route: '/events/laugh-factory-nye',
  },
];

export function AppProvider({ children }) {
  const [saved, setSaved] = useState(() => {
    try {
      const raw = localStorage.getItem('dh_saved');
      return raw ? JSON.parse(raw) : DEFAULT_SAVED;
    } catch {
      return DEFAULT_SAVED;
    }
  });

  const [reviews, setReviews] = useState(() => {
    try {
      const raw = localStorage.getItem('dh_reviews');
      return raw ? JSON.parse(raw) : INITIAL_REVIEWS;
    } catch {
      return INITIAL_REVIEWS;
    }
  });

  const [itineraries, setItineraries] = useState(() => {
    try {
      const raw = localStorage.getItem('dh_itineraries');
      return raw ? JSON.parse(raw) : DEFAULT_ITINERARY;
    } catch {
      return DEFAULT_ITINERARY;
    }
  });

  const [newsletterEmail, setNewsletterEmail] = useState(() => {
    return localStorage.getItem('dh_newsletter') || '';
  });

  const [notifications, setNotifications] = useState(DEFAULT_NOTIFICATIONS);

  const [profile, setProfile] = useState(() => {
    try {
      const raw = localStorage.getItem('dh_profile');
      return raw
        ? JSON.parse(raw)
        : {
            name: 'Aditya',
            email: 'visitor@discoverhollywood.com',
            avatar: 'https://www.discoverhollywood.com/wp-content/uploads/2026/11/Harrison-New.jpg',
            interests: ['Theatre', 'Live Music', 'Classic Dining', 'Film History'],
            notificationsEnabled: true,
            locationSharing: true,
          };
    } catch {
      return {
        name: 'Aditya',
        email: 'visitor@discoverhollywood.com',
        avatar: 'https://www.discoverhollywood.com/wp-content/uploads/2026/11/Harrison-New.jpg',
        interests: ['Theatre', 'Live Music', 'Classic Dining', 'Film History'],
        notificationsEnabled: true,
        locationSharing: true,
      };
    }
  });

  useEffect(() => {
    localStorage.setItem('dh_saved', JSON.stringify(saved));
  }, [saved]);

  useEffect(() => {
    localStorage.setItem('dh_reviews', JSON.stringify(reviews));
  }, [reviews]);

  useEffect(() => {
    localStorage.setItem('dh_itineraries', JSON.stringify(itineraries));
  }, [itineraries]);

  useEffect(() => {
    localStorage.setItem('dh_profile', JSON.stringify(profile));
  }, [profile]);

  const toggleSave = (category, id) => {
    setSaved((prev) => {
      const list = prev[category] || [];
      const exists = list.includes(id);
      return {
        ...prev,
        [category]: exists ? list.filter((item) => item !== id) : [id, ...list],
      };
    });
  };

  const isSaved = (category, id) => {
    return (saved[category] || []).includes(id);
  };

  const addReview = (newReview) => {
    setReviews((prev) => [
      {
        id: `rev-${Date.now()}`,
        venueId: newReview.venueId || 'pantages-theatre',
        venueTitle: newReview.venueTitle || 'Hamilton — The Musical',
        type: 'Audience',
        author: profile.name || 'Hollywood Visitor',
        avatar: profile.avatar,
        rating: newReview.rating,
        date: 'Just now',
        comment: newReview.comment,
        isDemo: true,
      },
      ...prev,
    ]);
  };

  const subscribeNewsletter = (email) => {
    setNewsletterEmail(email);
    localStorage.setItem('dh_newsletter', email);
  };

  const markAllNotificationsRead = () => {
    setNotifications((prev) => prev.map((n) => ({ ...n, unread: false })));
  };

  const addToItinerary = (tripId, dayIndex, item) => {
    setItineraries((prev) =>
      prev.map((trip) => {
        if (trip.id !== tripId) return trip;
        const newDays = trip.days.map((d, idx) =>
          idx === dayIndex ? { ...d, items: [...d.items, item] } : d
        );
        return { ...trip, days: newDays };
      })
    );
  };

  return (
    <AppContext.Provider
      value={{
        saved,
        toggleSave,
        isSaved,
        reviews,
        addReview,
        itineraries,
        setItineraries,
        addToItinerary,
        newsletterEmail,
        subscribeNewsletter,
        notifications,
        markAllNotificationsRead,
        profile,
        setProfile,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  return useContext(AppContext);
}
