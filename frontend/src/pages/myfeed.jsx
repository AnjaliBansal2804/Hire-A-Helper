import React, { useEffect, useState } from 'react';
import Navbar from '../components/navbar';
import FeedCard from '../components/Feedcard';

export default function MyFeed() {
  const [feed, setFeed] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchFeed = async () => {
      try {
        const token = localStorage.getItem('token');
        const response = await fetch('http://localhost:5000/api/feed', {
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
          throw new Error('Failed to fetch feed');
        }

        const data = await response.json();
        setFeed(data.tasks || data.feed || []);
        // adjust if backend response uses another key
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchFeed();
  }, []);

  return (
    <div className="bg-indigo-100 min-h-screen min-w-full p-2">
      <Navbar />
      <h2 className="mb-2 mt-2 text-3xl font-bold text-gray-700 px-4">Community Feed</h2>

      {loading && <div className="px-4 text-gray-500">Loading...</div>}
      {error && <div className="px-4 text-red-500">Error: {error}</div>}

      <div className="grid grid-cols-1 sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {feed.length > 0 ? (
          feed.map((post, idx) => (
            <FeedCard
              key={idx}
              image={post.picture || '/images/cardimage2.png'}
              username={post.user_id || 'User'}
              title={post.title}
              status={post.status}
              description={post.description}
              location={post.location}
              date={new Date(post.date).toLocaleDateString()}
              requestState={post.requestState || 'none'}
              category={post.category}
            />
          ))
        ) : (
          !loading && <p className="px-4 text-gray-500">No posts found.</p>
        )}
      </div>
    </div>
  );
}
/*import React from 'react'
import FeedCard from '../components/FeedCard';
import Navbar from '../components/navbar'; // This contains the working button

const tasks = [
  // Example data 
  {
    image: "/images/cardimg.png",
    username: "Username1",
    title: "Painting Walls",
    status: "Active",
    description: "Looking for someone to help paint bedroom walls.",
    location: "Sector 25, Delhi",
    date:"15 OCt",
    requestState: "none",
    category : "Home"
  },
  {
    image: "/images/cardimage2.png",
    username: "Username2",
    title: "Painting Walls",
    status: "Completed",
    description: "Looking for someone to help paint bedroom walls.",
    location: "Sector 25, Delhi",
    date:"15 OCt",
    requestState: "none",
    category : "Home"
  },
  {
    image: "/images/cardimage3.png",
    username: "Username3",
    title: "Painting Walls",
    status: "Active",
    description: "Looking for someone to help paint bedroom walls.",
    location: "Sector 25, Delhi",
    date:"15 OCt",
    requestState: "sent",
    category : "Paint"
  },
  {
    image: "/images/cardimage4.png",
    username: "Username4",
    title: "Painting Walls",
    status: "Active",
    description: "Looking for someone to help paint bedroom walls.",
    location: "Sector 25, Delhi",
    date:"15 OCt",
    requestState: "completed",
    category : "Home"
  },
  {
    image: "/images/cardimage2.png",
    username: "Username5",
    title: "Painting Walls",
    status: "Active",
    description: "Looking for someone to help paint bedroom walls.",
    location: "Sector 25, Delhi",
    date:"15 OCt",
    requestState: "none",
    category : "Home"
  },
  {
    image: "/images/cardimage4.png",
    username: "Username6",
    title: "Painting Walls",
    status: "Active",
    description: "Looking for someone to help paint bedroom walls.",
    location: "Sector 25, Delhi",
    date:"15 OCt",
    requestState: "none",
    category : "Home"
  },
  {
    image: "/images/cardimage3.png",
    username: "Username7",
    title: "Painting Walls",
    status: "Active",
    description: "Looking for someone to help paint bedroom walls.",
    location: "Sector 25, Delhi",
    date:"15 OCt",
    requestState: "none",
    category : "Home"
  },

];

export default function MyFeed()  {
  return (
    <div className='bg-indigo-100 min-h-screen min-w-full md:min-w-full p-2'>
     <div><Navbar/></div>
    <h2 className='mb-2 text-3xl font-bold text-gray-700 px-4'>Feed</h2>
    <div className='grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 lg: gap-4 '>
    {
      tasks.map((task, idx) =>(
        <FeedCard key={idx} {...task} />
      ))
    }
    </div>
    </div>
  );
}*/