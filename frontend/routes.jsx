import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import App from './App.jsx';
import AddVehiclePage from './components/pages/AddVehiclePage.jsx';
import SearchAndBookPage from './components/pages/SearchAndBookPage.jsx';
import BookingsPage from './components/pages/BookingsPage.jsx';


const AppRoutes = () => (
  <Router>
    <Routes>
      <Route path="/" element={<App />}>
        <Route index element={<SearchAndBookPage />} />
        <Route path="add-vehicle" element={<AddVehiclePage />} />
        <Route path="search" element={<SearchAndBookPage />} />
        <Route path="bookings" element={<BookingsPage />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Route>
    </Routes>
  </Router>
);

export default AppRoutes;
