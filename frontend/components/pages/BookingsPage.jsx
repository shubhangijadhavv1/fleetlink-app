import React, { useEffect, useState } from 'react';
import Button from '../ui/Button.jsx';
import Card from '../ui/Card.jsx';
import NotificationBanner from '../ui/NotificationBanner.jsx';

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:4000/api';

const fetchBookings = async () => {
  const res = await fetch(`${API_BASE_URL}/bookings`);
  if (!res.ok) throw new Error('Failed to fetch bookings');
  return res.json();
};

const deleteBooking = async (id) => {
  const res = await fetch(`${API_BASE_URL}/bookings/${id}`, { method: 'DELETE' });
  if (!res.ok) throw new Error('Failed to cancel booking');
  return res.json();
};

const BookingsPage = () => {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [notification, setNotification] = useState(null);
  const [deletingId, setDeletingId] = useState(null);

  const loadBookings = async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await fetchBookings();
      setBookings(data);
    } catch (err) {
      setError('Could not load bookings.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadBookings();
  }, []);

  const handleDelete = async (id) => {
    setDeletingId(id);
    try {
      await deleteBooking(id);
      setNotification({ message: 'Booking cancelled successfully.', type: 'success' });
      setBookings((prev) => prev.filter((b) => b.id !== id));
    } catch (err) {
      setNotification({ message: 'Failed to cancel booking.', type: 'error' });
    } finally {
      setDeletingId(null);
    }
  };

  return (
    <div className="max-w-5xl mx-auto py-8 px-2 sm:px-0">
      <h2 className="text-3xl font-bold mb-6 text-slate-800">My Bookings</h2>
      {notification && (
        <NotificationBanner
          message={notification.message}
          type={notification.type}
          onClose={() => setNotification(null)}
        />
      )}
      <Card>
        {loading ? (
          <div className="py-12 text-center text-slate-500">Loading bookings...</div>
        ) : error ? (
          <div className="py-12 text-center text-red-500">{error}</div>
        ) : bookings.length === 0 ? (
          <div className="py-12 text-center text-slate-400">No bookings found.</div>
        ) : (
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-slate-200 rounded-lg shadow-sm bg-gradient-to-br from-white to-slate-50">
              <thead className="bg-slate-100 sticky top-0 z-10">
                <tr>
                  <th className="px-4 py-3 text-left text-xs font-bold text-indigo-700 tracking-wider uppercase">Vehicle</th>
                  <th className="px-4 py-3 text-left text-xs font-bold text-indigo-700 tracking-wider uppercase">From</th>
                  <th className="px-4 py-3 text-left text-xs font-bold text-indigo-700 tracking-wider uppercase">To</th>
                  <th className="px-4 py-3 text-left text-xs font-bold text-indigo-700 tracking-wider uppercase">Start</th>
                  <th className="px-4 py-3 text-left text-xs font-bold text-indigo-700 tracking-wider uppercase">End</th>
                  <th className="px-4 py-3 text-left text-xs font-bold text-indigo-700 tracking-wider uppercase">Action</th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-slate-100">
                {bookings?.map((b) => (
                  <tr
                    key={b.id}
                    className="hover:bg-indigo-50/60 transition group"
                  >
                    <td className="px-4 py-3 font-semibold text-slate-800 group-hover:text-indigo-700 transition-all">
                      <span className="inline-block max-w-[120px] truncate align-middle" title={b.vehicleId}>{b.vehicleName}</span>
                    </td>
                    <td className="px-4 py-3 text-slate-700">{b.fromPincode}</td>
                    <td className="px-4 py-3 text-slate-700">{b.toPincode}</td>
                    <td className="px-4 py-3 whitespace-nowrap text-slate-600 text-xs">
                      {new Date(b.startTime).toLocaleString()}
                    </td>
                    <td className="px-4 py-3 whitespace-nowrap text-slate-600 text-xs">
                      {new Date(b.endTime).toLocaleString()}
                    </td>
                    <td className="px-4 py-3">
                      <Button
                        variant="danger"
                        size="sm"
                        disabled={deletingId === b.id}
                        onClick={() => handleDelete(b.id)}
                        className="w-full sm:w-auto"
                      >
                        {deletingId === b.id ? 'Cancelling...' : 'Cancel'}
                      </Button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
            <style>{`
              @media (max-width: 640px) {
                table, thead, tbody, th, td, tr { display: block; }
                thead tr { position: absolute; top: -9999px; left: -9999px; }
                tr { margin-bottom: 1rem; border-radius: 0.5rem; box-shadow: 0 1px 3px 0 #0001; background: #fff; }
                td { border: none; position: relative; padding-left: 50%; min-height: 40px; }
                td:before {
                  position: absolute;
                  top: 0;
                  left: 0;
                  width: 45%;
                  padding-left: 1rem;
                  white-space: nowrap;
                  font-weight: 600;
                  color: #6366f1;
                  font-size: 0.85rem;
                  content: attr(data-label);
                }
              }
            `}</style>
          </div>
        )}
      </Card>
    </div>
  );
};

export default BookingsPage;
