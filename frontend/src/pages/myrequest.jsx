import React, { useMemo, useState, useEffect } from 'react';
import Navbar from '../components/navbar';
import RequestCard from '../components/RequestCard';
import { useSearchParams, Link } from 'react-router-dom';

const Myrequests = () => {
  const [searchParams] = useSearchParams();
  const [requests, setRequests] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchSentRequests();
  }, []);

  const fetchSentRequests = async () => {
    try {
      const token = localStorage.getItem('token');
      if (!token) {
        window.location.href = "/signin";
        return;
      }

      const response = await fetch('http://localhost:5000/api/requests/sent/all', {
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
    } finally {
      setLoading(false);
    }
  };

  const statusFilter = (searchParams.get('status') || '').toLowerCase();
  const visibleRequests = useMemo(() => {
    return ['pending', 'accepted', 'rejected'].includes(statusFilter)
      ? requests.filter(r => r.status === statusFilter)
      : requests;
  }, [requests, statusFilter]);

  return (
    <div className="bg-indigo-100 min-h-screen min-w-full pt-24 px-4 p-2 ">
      <Navbar />

      <div className="max-w-6xl mx-auto mt-4 md:mt-6">
        <div className="flex items-center justify-between mb-6">
          <h1 className=" mt-2 text-3xl  font-bold text-gray-700 max-w-7xl">My Requests</h1>
          <Link
            to="/requests"
            className="px-4 py-2 text-sm font-medium text-purple-700 bg-white border border-purple-500 rounded-md hover:bg-purple-50 transition-colors"
          >
            Task Requests
          </Link>
        </div>

        <div className="flex gap-2 mb-4">
          <Link
            to="/myrequests"
            className={`px-3 py-1 rounded-md text-sm ${
              statusFilter === '' ? 'bg-purple-600 text-white' : 'bg-white text-gray-700 border border-gray-300 hover:bg-gray-50'
            }`}
          >
            All
          </Link>
          <Link
            to="/myrequests?status=pending"
            className={`px-3 py-1 rounded-md text-sm ${
              statusFilter === 'pending' ? 'bg-yellow-500 text-white' : 'bg-white text-gray-700 border border-gray-300 hover:bg-gray-50'
            }`}
          >
            Pending
          </Link>
          <Link
            to="/myrequests?status=accepted"
            className={`px-3 py-1 rounded-md text-sm ${
              statusFilter === 'accepted' ? 'bg-green-600 text-white' : 'bg-white text-gray-700 border border-gray-300 hover:bg-gray-50'
            }`}
          >
            Accepted
          </Link>
          <Link
            to="/myrequests?status=rejected"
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
            {visibleRequests.map(request => {
              // Get image from picture or image field, handle empty strings
              const taskImage = (request.task?.picture && request.task.picture.trim()) 
                || (request.task?.image && request.task.image.trim()) 
                || null;
              
              return (
                <RequestCard
                  key={request._id}
                  image={taskImage}
                  username={`${request.task?.user_id?.firstName || ''} ${request.task?.user_id?.lastName || ''}`.trim() || 'Task Owner'}
                  title={request.task?.title || 'Task'}
                  role={request.task?.category || 'N/A'}
                  status={request.status || 'pending'}
                  description={request.task?.description || 'No description'}
                  location={request.task?.location || 'N/A'}
                  date={new Date(request.createdAt || request.task?.createdAt).toLocaleDateString()}
                  category={request.task?.category || 'General'}
                  userId={request.task?.user_id?._id || request.task?.user_id}
                  showActions={false}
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
    </div>
  );
};

export default Myrequests;