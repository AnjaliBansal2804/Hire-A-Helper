import React, { useMemo, useState } from 'react';
import Navbar from '../components/navbar';
import RequestCard from '../components/RequestCard';
import { useSearchParams, Link } from 'react-router-dom';

// Demo data 
const initialMyTasks = [
  { id: 101, title: 'Landing Page Design', workerName: 'Alice Johnson', role: 'UI/UX Designer', status: 'pending', description: 'Design a clean landing page for product X.', workerId: 'u1' },
  { id: 102, title: 'API Integration', workerName: 'Bob Smih', role: 'Backend Developer', status: 'accepted', description: 'Integrate payment API with the backend.', workerId: 'u2' },
  { id: 103, title: 'SEO Audit', workerName: 'Chris Lee', role: 'SEO Specialist', status: 'rejected', description: 'Audit current site SEO and provide report.', workerId: 'u3' },
  { id: 104, title: 'Bug Fix Sprint', workerName: 'Dana White', role: 'Fullstack Dev', status: 'pending', description: 'Fix high-priority bugs from the backlog.', workerId: 'u4' },
];

const Myrequests = () => {
  const [searchParams] = useSearchParams();
  const [tasks, setTasks] = useState(initialMyTasks);

  const setStatus = (id, status) =>
    setTasks(prev => prev.map(t => (t.id === id ? { ...t, status } : t)));

  const handleAccept = (id) => setStatus(id, 'accepted');
  const handleReject = (id) => setStatus(id, 'rejected');
  const handlePending = (id) => setStatus(id, 'pending');

  const statusFilter = (searchParams.get('status') || '').toLowerCase();
  const visibleTasks = useMemo(() => {
    return ['pending', 'accepted', 'rejected'].includes(statusFilter)
      ? tasks.filter(t => t.status === statusFilter)
      : tasks;
  }, [tasks, statusFilter]);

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

        {visibleTasks.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {visibleTasks.map(task => (
              <RequestCard
                key={task.id}
                username={task.workerName}
                title={task.title}
                role={task.role}
                status={task.status}
                description={task.description}
                location={task.location}
                date={task.date}
                category={task.category}
                onAccept={() => handleAccept(task.id)}
                onReject={() => handleReject(task.id)}
                onMarkPending={() => handlePending(task.id)}
                userId={task.workerId}
                showActions={false}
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
    </div>
  );
};

export default Myrequests;