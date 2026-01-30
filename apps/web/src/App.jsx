import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import MainLayout from './layouts/MainLayout';
import HomePage from './pages/HomePage';
import TourismPage from './pages/TourismPage';
import CulturePage from './pages/CulturePage';
import CulinaryPage from './pages/CulinaryPage';
import EventPage from './pages/EventPage';
import DetailPage from './pages/DetailPage';
import SearchPage from './pages/SearchPage';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<MainLayout />}>
          <Route index element={<HomePage />} />
          <Route path="wisata" element={<TourismPage />} />
          <Route path="budaya" element={<CulturePage />} />
          <Route path="kuliner" element={<CulinaryPage />} />
          <Route path="event" element={<EventPage />} />
          <Route path="detail/:category/:id" element={<DetailPage />} />
          <Route path="search" element={<SearchPage />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
