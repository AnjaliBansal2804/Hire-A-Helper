import React, { useEffect, useState } from 'react';
import Navbar from '../components/navbar';
import FeedCard from '../components/FeedCard';

export default function MyFeed() {
  const [feed, setFeed] = useState([]);
  const [sentRequests, setSentRequests] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const token = localStorage.getItem('token');
        if (!token) {
          window.location.href = "/signin";
          return;
        }

        const feedResponse = await fetch('http://localhost:5000/api/feed', {
          headers: {
            'Authorization': `Bearer ${localStorage.getItem("token")}`,
          },
        });

        if (feedResponse.status === 401) {
          localStorage.removeItem("token");
          window.location.href = "/signin";
          return;
        }

        if (!feedResponse.ok) {
          throw new Error('Failed to fetch feed');
        }

        const feedData = await feedResponse.json();
        const tasks = feedData.tasks || feedData.feed || [];

        const requestsResponse = await fetch('http://localhost:5000/api/requests/sent/all', {
          headers: {
            'Authorization': `Bearer ${token}`,
          },
        });

        if (requestsResponse.ok) {
          const requestsData = await requestsResponse.json();
          setSentRequests(requestsData || []);
        }

        setFeed(tasks);
        
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  const getRequestState = (taskId) => {
    const request = sentRequests.find(r => r.task?._id === taskId || r.task === taskId);
    if (!request) return 'none';
    if (request.status === 'pending') return 'sent';
    return request.status || 'sent';
  };

  const handleSendRequest = async (taskId) => {
    try {
      const token = localStorage.getItem('token');
      if (!token) {
        alert('You must be logged in to send a request.');
        return;
      }

      const response = await fetch(`http://localhost:5000/api/requests/${taskId}`, {
        method: 'POST',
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
        throw new Error(data.message || 'Failed to send request');
      }

      const requestsResponse = await fetch('http://localhost:5000/api/requests/sent/all', {
        headers: {
          'Authorization': `Bearer ${token}`,
        },
      });

      if (requestsResponse.ok) {
        const requestsData = await requestsResponse.json();
        setSentRequests(requestsData || []);
      }

      alert('Request sent successfully!');
    } catch (err) {
      alert(err.message || 'Failed to send request');
    }
  };

  return (
    <div className="bg-indigo-100 min-h-screen min-w-full p-2 pt-32 px-4">
      <Navbar />
      <h2 className="mb-4 mt-2 text-3xl font-bold text-gray-700 px-4">Community Feed</h2>

      {loading && <div className="px-4 text-gray-500">Loading...</div>}
      {error && <div className="px-4 text-red-500">Error: {error}</div>}

      <div className="grid grid-cols-1 sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {feed.length > 0 ? (
          feed.map((post) => (
            <FeedCard
              key={post._id}
              image={post.image || '/images/cardimage2.png'}
              avatar={post.user_id?.avatarUrl || '/images/default-avatar.png'} 
              username={`${post.user_id?.firstName || ''} ${post.user_id?.lastName || ''}`.trim() || 'Unknown User'}
              title={post.title}
              status={post.status}
              description={post.description}
              location={post.user_id?.location || post.location} 
              date={new Date(post.createdAt).toLocaleDateString()}
              requestState={getRequestState(post._id)}
              category={post.category}
              taskId={post._id}
              onSendRequest={handleSendRequest}
            />
          ))
        ) : (
          !loading && <p className="px-4 text-gray-500">No posts found.</p>
        )}
      </div>
    </div>
  );
}
