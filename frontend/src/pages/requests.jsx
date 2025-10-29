import React, { useState, useMemo } from 'react';
import Navbar from '../components/navbar';
import { Link, useSearchParams } from 'react-router-dom'
import { FaUserCircle } from 'react-icons/fa';

// example data
const initialRequests = [
  { id: 1, name: 'User 1', role: 'Software Developer', message: 'Requesting to Develop a Responsive Website for their business .', avatar: '/images/avatar1.png', status: 'pending' },
  { id: 2, name: 'User 2', role: 'Viewer', message: 'Needs view-only permissions for the Q4 report.', avatar: '/images/avatar2.png', status: 'pending' },
  { id: 3, name: 'User 3', role: 'Contributor', message: 'Wants to contribute to the new marketing project.', avatar: '/images/avatar3.png', status: 'pending' },
  { id: 4, name: 'User 4', role: 'Software Developer', message: 'Requesting to Develop a Responsive Website for their business .', avatar: '/images/avatar4.png', status: 'pending' },
  { id: 5, name: 'User 5', role: 'Software Developer', message: 'Requesting to Develop a Responsive Website for their business .', avatar: '/images/avatar5.png', status: 'pending' },
  { id: 6, name: 'User 6', role: 'Software Developer', message: 'Requesting to Develop a Responsive Website for their business .', avatar: '/images/avatar6.png', status: 'pending' },
];

export default function UserRequestsPage() {
  const [requests, setRequests] = useState(initialRequests);
  const [searchParams] = useSearchParams();

  // update status helpers
  const setStatus = (id, status) =>
    setRequests(prev => prev.map(r => (r.id === id ? { ...r, status } : r)));

  const handleAccept = (id) => setStatus(id, 'accepted');
  const handleReject = (id) => setStatus(id, 'rejected');
  const handlePending = (id) => setStatus(id, 'pending');

 
  const statusFilter = (searchParams.get('status') || '').toLowerCase();
  const visibleRequests = useMemo(() => {
    return ['pending', 'accepted', 'rejected'].includes(statusFilter)
      ? requests.filter(r => r.status === statusFilter)
      : requests;
  }, [requests, statusFilter]);

  return (
    <div className='bg-indigo-100 min-h-screen min-w-full md:min-w-full p-2'>
      <div><Navbar/></div>
      <div className="max-w-4xl mx-auto mt-4 md:mt-6">
        
        <div className="flex items-center justify-between mb-6">
          <h1 className="text-3xl font-bold text-gray-800">Task Request Received</h1>
          <Link
            to="/myrequests"
            className="px-6 py-2 text-sm font-medium text-purple-700 bg-white border border-purple-500 rounded-md hover:bg-purple-50 transition-colors"
          >
            My Requests
          </Link>
        </div>

        {visibleRequests.length > 0 ? (
          <div className="space-y-4">
            {visibleRequests.map((request) => (
              <div key={request.id} className="bg-white p-7 rounded-lg shadow-md border border-gray-200 transition-shadow hover:shadow-lg">
                <div className="flex flex-col sm:flex-row justify-between sm:items-center">
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-full border border-gray-200 bg-indigo-50 flex items-center justify-center">
                      <FaUserCircle className="w-8 h-8 text-indigo-600" />
                    </div>
                    <div>
                      <h2 className="text-xl font-semibold text-gray-900">{request.name}</h2>
                      <p className="text-sm text-indigo-600 font-medium mb-2">{request.role}</p>
                      <p className="text-gray-600">{request.message}</p>
                      <span
                        className={`inline-block mt-2 px-2 py-0.5 text-xs rounded-full border
                          ${request.status === 'pending' ? 'bg-yellow-100 text-yellow-800 border-yellow-200' : ''}
                          ${request.status === 'accepted' ? 'bg-green-100 text-green-800 border-green-200' : ''}
                          ${request.status === 'rejected' ? 'bg-red-100 text-red-800 border-red-200' : ''}`}
                      >
                        {request.status.charAt(0).toUpperCase() + request.status.slice(1)}
                      </span>
                    </div>
                  </div>

                  <div className="flex flex-wrap gap-3 mt-4 sm:mt-0">
                    {request.status === 'pending' && (
                      <>
                        <button
                          onClick={() => handleAccept(request.id)}
                          className="px-4 py-2 text-sm font-medium text-green-700 bg-white border border-green-500 rounded-md hover:bg-green-50"
                        >
                          Accept
                        </button>
                        <button
                          onClick={() => handleReject(request.id)}
                          className="px-4 py-2 text-sm font-medium text-red-700 bg-white border border-red-500 rounded-md hover:bg-red-50"
                        >
                          Reject
                        </button>
                      </>
                    )}

                    {request.status === 'accepted' && (
                      <>
                        <button
                          onClick={() => handlePending(request.id)}
                          className="px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-400 rounded-md hover:bg-gray-50"
                        >
                          Mark Pending
                        </button>
                        <button
                          onClick={() => handleReject(request.id)}
                          className="px-4 py-2 text-sm font-medium text-red-700 bg-white border border-red-500 rounded-md hover:bg-red-50"
                        >
                          Move to Rejected
                        </button>
                      </>
                    )}

                    {request.status === 'rejected' && (
                      <>
                        <button
                          onClick={() => handlePending(request.id)}
                          className="px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-400 rounded-md hover:bg-gray-50"
                        >
                          Mark Pending
                        </button>
                        <button
                          onClick={() => handleAccept(request.id)}
                          className="px-4 py-2 text-sm font-medium text-green-700 bg-white border border-green-500 rounded-md hover:bg-green-50"
                        >
                          Move to Accepted
                        </button>
                      </>
                    )}

                    <Link
                      to="/profile"
                      className="px-4 py-2 text-sm font-medium text-blue-700 bg-white border border-blue-500 rounded-md hover:bg-blue-50"
                    >
                      View Profile
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center bg-white p-8 rounded-lg shadow-md border border-gray-200">
            <h2 className="text-xl font-semibold text-gray-700">No Requests</h2>
            <p className="text-gray-500 mt-2">Try a different filter.</p>
          </div>
        )}
      </div>
    </div>
  );
}
