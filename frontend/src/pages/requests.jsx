import React, { useState, useMemo, useEffect } from 'react';
import Navbar from '../components/navbar';
import RequestCard from '../components/RequestCard';
import { Link, useSearchParams } from 'react-router-dom';

// example data
const initialRequests = [
  { id: 1, name: 'User 1', role: 'Software Developer', message: 'Requesting to Develop a Responsive Website for their business.', image: '/images/img1.png', status: 'pending', category: 'Development', location: 'New York, NY', date: '2024-11-15' },
  { id: 2, name: 'User 2', role: 'Viewer', message: 'Needs view-only permissions for the Q4 report.', image: '/images/cardimage2.png', status: 'pending', category: 'Admin', location: 'Los Angeles, CA', date: '2024-11-16' },
  { id: 3, name: 'User 3', role: 'Contributor', message: 'Wants to contribute to the new marketing project.', image: '/images/cardimage3.png', status: 'pending', category: 'Marketing', location: 'Chicago, IL', date: '2024-11-17' },
  { id: 4, name: 'User 4', role: 'Software Developer', message: 'Requesting to Develop a Responsive Website for their business.', image: '/images/cardimage4.png', status: 'pending', category: 'Development', location: 'Houston, TX', date: '2024-11-18' },
  { id: 5, name: 'User 5', role: 'Software Developer', message: 'Requesting to Develop a Responsive Website for their business.', image: '/images/cardimg.png', status: 'pending', category: 'Development', location: 'Phoenix, AZ', date: '2024-11-19' },
  { id: 6, name: 'User 6', role: 'Software Developer', message: 'Requesting to Develop a Responsive Website for their business.', image: '/images/cardimage2.png', status: 'pending', category: 'Development', location: 'Philadelphia, PA', date: '2024-11-20' },
];

export default function UserRequestsPage() {
  const [requests, setRequests] = useState(initialRequests);
  const [searchParams] = useSearchParams();

  const [toast, setToast] = useState({ open: false, message: '', type: 'success' });
  const showToast = (message, type = 'success') => setToast({ open: true, message, type });

  useEffect(() => {
    if (!toast.open) return;
    const t = setTimeout(() => setToast(p => ({ ...p, open: false })), 2200);
    return () => clearTimeout(t);
  }, [toast.open]);

  const getReq = (id) => requests.find(r => r.id === id);

  const setStatus = (id, status) =>
    setRequests(prev => prev.map(r => (r.id === id ? { ...r, status } : r)));

  const handleAccept = (id) => {
    const name = getReq(id)?.name || 'Request';
    setStatus(id, 'accepted');
    showToast(`Accepted: ${name}`, 'success');
  };

  const handleReject = (id) => {
    const name = getReq(id)?.name || 'Request';
    setStatus(id, 'rejected');
    showToast(`Rejected: ${name}`, 'error');
  };

  const handlePending = (id) => {
    const name = getReq(id)?.name || 'Request';
    setStatus(id, 'pending');
    showToast(`Marked pending: ${name}`, 'warning');
  };

  const statusFilter = (searchParams.get('status') || '').toLowerCase();
  const visibleRequests = useMemo(() => {
    return ['pending', 'accepted', 'rejected'].includes(statusFilter)
      ? requests.filter(r => r.status === statusFilter)
      : requests;
  }, [requests, statusFilter]);

  return (
    <div className='bg-indigo-100 min-h-screen min-w-full md:min-w-full pt-24 px-2 p-2'>
      <div><Navbar/></div>
      <div className="max-w-6xl mx-auto mt-4 md:mt-6">
        <div className="flex items-center justify-between mb-6">
          <h1 className=" mt-2 text-3xl  font-bold text-gray-700 max-w-7xl ">Task Requests Received</h1>
          <Link
            to="/myrequests"
            className="px-6 py-2 text-sm font-medium text-purple-700 bg-white border border-purple-500 rounded-md hover:bg-purple-50 transition-colors"
          >
            My Requests
          </Link>
        </div>

        {visibleRequests.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {visibleRequests.map((req) => (
              <RequestCard
                key={req.id}
                image={req.image}
                username={req.name}
                title={req.role}
                status={req.status}
                description={req.message}
                location={req.location}
                date={new Date(req.date).toLocaleDateString()}
                category={req.category}
                onAccept={() => handleAccept(req.id)}
                onReject={() => handleReject(req.id)}
                onMarkPending={() => handlePending(req.id)}
                userId={req.id || req.id || req.id}
              />
            ))}
          </div>
        ) : (
          <div className="text-center bg-white p-8 rounded-lg shadow-md border border-gray-200">
            <h2 className="text-xl font-semibold text-gray-700">No Requests</h2>
            <p className="text-gray-500 mt-2">Try a different filter.</p>
          </div>
        )}
      </div>

      {toast.open && (
        <div
          className={`fixed top-6 left-1/2 -translate-x-1/2 z-[9999] rounded-lg shadow-xl border
                      px-6 py-4 flex items-center gap-4 text-base md:text-lg
                      max-w-[92vw] md:max-w-2xl w-auto
            ${toast.type === 'success' ? 'bg-green-50 border-green-300 text-green-800' :
              toast.type === 'error' ? 'bg-red-50 border-red-300 text-red-800' :
              'bg-yellow-50 border-yellow-300 text-yellow-800'}`}
          role="status"
          aria-live="polite"
        >
          <span className="font-medium">{toast.message}</span>
          <button
            onClick={() => setToast(p => ({ ...p, open: false }))}
            className="ml-2 text-sm px-3 py-1 rounded-md border bg-white/40 hover:bg-white/60 transition"
          >
            Close
          </button>
        </div>
      )}
    </div>
  );
}
