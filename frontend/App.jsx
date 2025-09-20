import React, { useState, useCallback } from 'react';
import { Link, Outlet, useLocation } from 'react-router-dom';
import NotificationBanner from './components/ui/NotificationBanner.jsx';

const App = () => {
  const [notification, setNotification] = useState(null);
  const location = useLocation();

  const showNotification = useCallback((message, type) => {
    setNotification({ message, type });
    setTimeout(() => {
      setNotification(null);
    }, 5000);
  }, []);

  const navLinks = [
    { to: '/search', label: 'Search & Book', icon: <SearchIcon /> },
    { to: '/add-vehicle', label: 'Add Vehicle', icon: <PlusIcon /> },
    { to: '/bookings', label: 'Bookings', icon: <BookingsIcon /> },
  ];

  return (
    <div className="min-h-screen bg-slate-100 flex flex-col items-center">
      <header className="w-full bg-white shadow-sm">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-4">
            <div className="flex items-center gap-3">
              <span className="text-3xl">🚚</span>
              <h1 className="text-2xl font-bold text-slate-800">
                Fleet<span className="text-indigo-600">Link</span>
              </h1>
            </div>
            <nav className="flex items-center gap-2 p-1 bg-slate-100 rounded-lg">
              {navLinks.map((link) => (
                <Link
                  key={link.to}
                  to={link.to}
                  className={`flex items-center gap-2 px-4 py-2 rounded-md transition-colors text-sm font-medium ${
                    location.pathname === link.to
                      ? 'bg-indigo-600 text-white shadow-sm'
                      : 'text-slate-600 hover:bg-slate-200'
                  }`}
                >
                  {link.icon}
                  {link.label}
                </Link>
              ))}
            </nav>
          </div>
        </div>
      </header>

      <main className="container mx-auto p-4 sm:p-6 lg:p-8 flex-grow w-full">
        {notification && (
          <NotificationBanner
            message={notification.message}
            type={notification.type}
            onClose={() => setNotification(null)}
          />
        )}
        <Outlet context={{ showNotification }} />
      </main>

      <footer className="w-full py-4 text-center text-sm text-slate-500">
        <p>&copy; {new Date().getFullYear()} FleetLink. All rights reserved.</p>
      </footer>
    </div>
  );
};
const BookingsIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
  </svg>
);

const SearchIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
  </svg>
);

const PlusIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
  </svg>
);

export default App;