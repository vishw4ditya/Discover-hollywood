import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AppProvider } from './context/AppContext';
import AppShell from './components/layout/AppShell';

import OnboardingWelcome from './pages/Onboarding/OnboardingWelcome';
import OnboardingNewsletter from './pages/Onboarding/OnboardingNewsletter';
import HomePage from './pages/Home/HomePage';
import NewsEditorialPage from './pages/News/NewsEditorialPage';
import ArticleDetailPage from './pages/News/ArticleDetailPage';
import EventsPage from './pages/Events/EventsPage';
import EventDetailPage from './pages/Events/EventDetailPage';
import ReviewsPage from './pages/Reviews/ReviewsPage';
import ArtsCulturePage from './pages/Explore/ArtsCulturePage';
import CategoryDetailPage from './pages/Explore/CategoryDetailPage';
import EatDrinkShopPage from './pages/Dining/EatDrinkShopPage';
import ExploreMapPage from './pages/Map/ExploreMapPage';
import SavedPage from './pages/Saved/SavedPage';
import PlaceDetailPage from './pages/Places/PlaceDetailPage';
import PublicationsPage from './pages/Publications/PublicationsPage';
import ItineraryPage from './pages/Itinerary/ItineraryPage';
import ProfilePage from './pages/Profile/ProfilePage';
import NotificationsPage from './pages/Notifications/NotificationsPage';
import AssistantPage from './pages/Assistant/AssistantPage';
import SearchPage from './pages/Search/SearchPage';

export default function App() {
  return (
    <AppProvider>
      <BrowserRouter>
        <AppShell>
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/onboarding" element={<OnboardingWelcome />} />
            <Route path="/onboarding/newsletter" element={<OnboardingNewsletter />} />
            <Route path="/news" element={<NewsEditorialPage />} />
            <Route path="/news/:id" element={<ArticleDetailPage />} />
            <Route path="/events" element={<EventsPage />} />
            <Route path="/events/:id" element={<EventDetailPage />} />
            <Route path="/reviews" element={<ReviewsPage />} />
            <Route path="/explore" element={<ArtsCulturePage />} />
            <Route path="/explore/:category" element={<CategoryDetailPage />} />
            <Route path="/dining-shop" element={<EatDrinkShopPage />} />
            <Route path="/map" element={<ExploreMapPage />} />
            <Route path="/saved" element={<SavedPage />} />
            <Route path="/place/:id" element={<PlaceDetailPage />} />
            <Route path="/publications" element={<PublicationsPage />} />
            <Route path="/itinerary" element={<ItineraryPage />} />
            <Route path="/profile" element={<ProfilePage />} />
            <Route path="/notifications" element={<NotificationsPage />} />
            <Route path="/assistant" element={<AssistantPage />} />
            <Route path="/search" element={<SearchPage />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </AppShell>
      </BrowserRouter>
    </AppProvider>
  );
}
