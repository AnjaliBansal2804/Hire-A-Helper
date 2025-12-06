import React, { useState, useMemo, useEffect } from 'react';
import Navbar from '../components/navbar';
import RequestCard from '../components/RequestCard';
import { Link, useSearchParams } from 'react-router-dom';

export default function UserRequestsPage() {
  const [requests, setRequests] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [searchParams] = useSearchParams();

  const [toast, setToast] = useState({ open: false, message: '', type: 'success' });
  const showToast = (message, type = 'success') => setToast({ open: true, message, type });

  useEffect(() => {
    if (!toast.open) return;
    const t = setTimeout(() => setToast(p => ({ ...p, open: false })), 2200);
    return () => clearTimeout(t);
  }, [toast.open]);

  useEffect(() => {
    fetchReceivedRequests();
  }, []);

  const fetchReceivedRequests = async () => {
    try {
      const token = localStorage.getItem('token');
      if (!token) {
        window.location.href = "/signin";
        return;
      }

      const response = await fetch('http://localhost:5000/api/requests/received/all', {
        headers: {
          'Authorization': `Bearer ${token}`,
        },
      });

      if (response.status === 401) {
        localStorage.removeItem("token");
        window.location.href = "/signin";
        return;
      }

      if (!response.ok) {
        throw new Error('Failed to fetch requests');
      }

      const data = await response.json();
      setRequests(data || []);
    } catch (err) {
      setError(err.message);
      showToast(err.message, 'error');
    } finally {
      setLoading(false);
    }
  };

  const handleAccept = async (requestId) => {
    try {
      const token = localStorage.getItem('token');
      const response = await fetch(`http://localhost:5000/api/requests/${requestId}/accept`, {
        method: 'PATCH',
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json',
        },
      });

      if (response.status === 401) {
        localStorage.removeItem("token");
        window.location.href = "/signin";
        return;
      }

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || 'Failed to accept request');
      }

      // Update request status and task status in local state
      setRequests(prev => prev.map(r => {
        if (r._id === requestId) {
          const updatedRequest = { ...r, status: 'accepted' };
          // Update task status if it's included in the response
          if (data.request?.task) {
            updatedRequest.task = { ...r.task, ...data.request.task };
          }
          return updatedRequest;
        }
        return r;
      }));

      const requesterName = requests.find(r => r._id === requestId)?.requester?.firstName || 'Request';
      showToast(`Accepted: ${requesterName}`, 'success');
    } catch (err) {
      showToast(err.message || 'Failed to accept request', 'error');
    }
  };

  const handleReject = async (requestId) => {
    try {
      const token = localStorage.getItem('token');
      const response = await fetch(`http://localhost:5000/api/requests/${requestId}/reject`, {
        method: 'PATCH',
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json',
        },
      });

      if (response.status === 401) {
        localStorage.removeItem("token");
        window.location.href = "/signin";
        return;
      }

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || 'Failed to reject request');
      }

      setRequests(prev => prev.map(r => 
        r._id === requestId ? { ...r, status: 'rejected' } : r
      ));

      const requesterName = requests.find(r => r._id === requestId)?.requester?.firstName || 'Request';
      showToast(`Rejected: ${requesterName}`, 'error');
    } catch (err) {
      showToast(err.message || 'Failed to reject request', 'error');
    }
  };

  const handlePending = async (requestId) => {
    setRequests(prev => prev.map(r => 
      r._id === requestId ? { ...r, status: 'pending' } : r
    ));
    const requesterName = requests.find(r => r._id === requestId)?.requester?.firstName || 'Request';
    showToast(`Marked pending: ${requesterName}`, 'warning');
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

        <div className="flex gap-2 mb-4">
          <Link
            to="/requests"
            className={`px-3 py-1 rounded-md text-sm ${
              statusFilter === '' ? 'bg-purple-600 text-white' : 'bg-white text-gray-700 border border-gray-300 hover:bg-gray-50'
            }`}
          >
            All
          </Link>
          <Link
            to="/requests?status=pending"
            className={`px-3 py-1 rounded-md text-sm ${
              statusFilter === 'pending' ? 'bg-yellow-500 text-white' : 'bg-white text-gray-700 border border-gray-300 hover:bg-gray-50'
            }`}
          >
            Pending
          </Link>
          <Link
            to="/requests?status=accepted"
            className={`px-3 py-1 rounded-md text-sm ${
              statusFilter === 'accepted' ? 'bg-green-600 text-white' : 'bg-white text-gray-700 border border-gray-300 hover:bg-gray-50'
            }`}
          >
            Accepted
          </Link>
          <Link
            to="/requests?status=rejected"
            className={`px-3 py-1 rounded-md text-sm ${
              statusFilter === 'rejected' ? 'bg-red-600 text-white' : 'bg-white text-gray-700 border border-gray-300 hover:bg-gray-50'
            }`}
          >
            Rejected
          </Link>
        </div>

        {loading && <div className="text-center text-gray-500">Loading requests...</div>}
        {error && <div className="text-center text-red-500">Error: {error}</div>}
        
        {!loading && !error && visibleRequests.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {visibleRequests.map((req) => {
              // Get image from picture or image field, handle empty strings
              const taskImage = (req.task?.picture && req.task.picture.trim()) 
                || (req.task?.image && req.task.image.trim()) 
                || null;
              
              return (
                <RequestCard
                  key={req._id}
                  image={taskImage}
                  username={`${req.requester?.firstName || ''} ${req.requester?.lastName || ''}`.trim() || 'Unknown User'}
                  title={req.task?.title || 'Task'}
                  role={req.task?.category || 'N/A'}
                  status={req.status || 'pending'}
                  description={req.task?.description || 'No description'}
                  location={req.task?.location || 'N/A'}
                  date={new Date(req.createdAt || req.task?.createdAt).toLocaleDateString()}
                  category={req.task?.category || 'General'}
                  onAccept={() => handleAccept(req._id)}
                  onReject={() => handleReject(req._id)}
                  onMarkPending={() => handlePending(req._id)}
                  userId={req.requester?._id || req.requester}
                />
              );
            })}
          </div>
        ) : (
          !loading && !error && (
            <div className="text-center bg-white p-8 rounded-lg shadow-md border border-gray-200">
              <h2 className="text-xl font-semibold text-gray-700">No Requests</h2>
              <p className="text-gray-500 mt-2">Try a different filter.</p>
            </div>
          )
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
