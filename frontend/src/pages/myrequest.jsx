import React, { useMemo, useState } from 'react';
import Navbar from '../components/navbar';
import { useNavigate, useSearchParams, Link } from 'react-router-dom';
import { FaUserCircle } from 'react-icons/fa';

// Demo data (replace with API data later)
const initialMyTasks = [
  { id: 101, title: 'Landing Page Design', workerName: 'Alice Johnson', role: 'UI/UX Designer', status: 'pending', description: 'Design a clean landing page for product X.', workerId: 'u1' },
  { id: 102, title: 'API Integration', workerName: 'Bob Smih', role: 'Backend Developer', status: 'accepted', description: 'Integrate payment API with the backend.', workerId: 'u2' },
  { id: 103, title: 'SEO Audit', workerName: 'Chris Lee', role: 'SEO Specialist', status: 'rejected', description: 'Audit current site SEO and provide report.', workerId: 'u3' },
  { id: 104, title: 'Bug Fix Sprint', workerName: 'Dana White', role: 'Fullstack Dev', status: 'pending', description: 'Fix high-priority bugs from the backlog.', workerId: 'u4' },
];

const Myrequests = () => {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const [tasks] = useState(initialMyTasks);

  // Read ?status=pending|accepted|rejected (default: all)
  const statusFilter = (searchParams.get('status') || '').toLowerCase();
  const visibleTasks = useMemo(() => {
    return ['pending', 'accepted', 'rejected'].includes(statusFilter)
      ? tasks.filter(t => t.status === statusFilter)
      : tasks;
  }, [tasks, statusFilter]);

  // Navigate to your chat/messages route (adjust path as needed)
  const handleContact = (workerId) => {
    navigate(`/messages?to=${workerId}`);
  };

  return (
    <div className="bg-indigo-100 min-h-screen min-w-full p-2">
      <Navbar />

      <div className="max-w-4xl mx-auto mt-4 md:mt-6">
        {/* Header + switch button */}
        <div className="flex items-center justify-between mb-6">
          <h1 className="text-3xl font-bold text-gray-800">My Requests</h1>
          <Link
            to="/requests"
            className="px-4 py-2 text-sm font-medium text-purple-700 bg-white border border-purple-500 rounded-md hover:bg-purple-50 transition-colors"
          >
            Task Requests
          </Link>
        </div>

        {/* Optional filter pills */}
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

        {visibleTasks.length > 0 ? (
          <div className="space-y-4">
            {visibleTasks.map(task => (
              <div
                key={task.id}
                className="bg-white p-6 rounded-lg shadow-md border border-gray-200 transition-shadow hover:shadow-lg"
              >
                <div className="flex flex-col sm:flex-row justify-between sm:items-center">
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-full border border-gray-200 bg-indigo-50 flex items-center justify-center">
                      <FaUserCircle className="w-8 h-8 text-indigo-600" />
                    </div>
                    <div>
                      <h2 className="text-xl font-semibold text-gray-900">{task.title}</h2>
                      <p className="text-sm text-indigo-600 font-medium">{task.workerName} • {task.role}</p>
                      <p className="text-gray-600 mt-1">{task.description}</p>
                      <span
                        className={`inline-block mt-2 px-2 py-0.5 text-xs rounded-full border
                          ${task.status === 'pending' ? 'bg-yellow-100 text-yellow-800 border-yellow-200' : ''}
                          ${task.status === 'accepted' ? 'bg-green-100 text-green-800 border-green-200' : ''}
                          ${task.status === 'rejected' ? 'bg-red-100 text-red-800 border-red-200' : ''}`}
                      >
                        {task.status.charAt(0).toUpperCase() + task.status.slice(1)}
                      </span>
                    </div>
                  </div>
                  <div className="flex flex-wrap gap-3 mt-4 sm:mt-0">
                    <button
                      type="button"
                      onClick={() => handleContact(task.workerId)}
                      className="px-4 py-2 text-sm font-medium text-blue-700 bg-white border border-blue-500 rounded-md hover:bg-blue-50"
                    >
                      Contact Worker
                    </button>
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
};

export default Myrequests;