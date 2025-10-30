import React, { useEffect, useState } from 'react';
import Navbar from '../components/navbar';
import MyTaskCard from '../components/mytaskcard';

export default function MyTasks() {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchTasks = async () => {
      try {
        const token = localStorage.getItem('token'); // get auth token
        const response = await fetch('http://localhost:5000/api/tasks/my', {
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
          throw new Error('Failed to fetch tasks');
        }

        const data = await response.json();
        setTasks(data.tasks || []); // adjust key if backend sends differently
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchTasks();
  }, []);

  return (
    <div className="bg-indigo-100 min-h-screen min-w-full p-2">
      <Navbar />
      <h2 className="mb-2 mt-2 text-3xl font-bold text-gray-700 px-4">My Tasks</h2>

      {loading && <div className="px-4 text-gray-500">Loading...</div>}
      {error && <div className="px-4 text-red-500">Error: {error}</div>}

      <div className="grid grid-cols-1 sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-4">
        {tasks.length > 0 ? (
          tasks.map((task, idx) => (
            <MyTaskCard
              key={idx}
              image={task.image || '/images/cardimage3.png'}
              title={task.title}
              status={task.status}
              description={task.description}
              location={task.location}
              date={new Date(task.date).toLocaleDateString()}
              category={task.category}
            />
          ))
        ) : (
          !loading && <p className="px-4 text-gray-500">No tasks found.</p>
        )}
      </div>
    </div>
  );
}


/*import React, { useEffect, useState } from 'react';
import Navbar from '../components/navbar';
import MyTaskCard from '../components/mytaskcard';

const tasks = [
   // Example data 

   {
      image: "/images/cardimage2.png",
      title: "Sowing Seeds",
      status: "Completed",
      description: "Looking for someone to help paint bedroom walls.",
      location: "Sector 25, Delhi",
      date: "15 OCt",
      category: "Home"
   },
   {
      image: "/images/cardimage3.png",
      title: "Interior Designing",
      status: "Active",
      description: "Looking for someone to help paint bedroom walls.",
      location: "Sector 25, Delhi",
      date: "15 OCt",
      category: "Paint"
   },
   {
      image: "/images/cardimage4.png",
      title: "Furniture Making",
      status: "Active",
      description: "Looking for someone to help paint bedroom walls.",
      location: "Sector 25, Delhi",
      date: "15 OCt",
      category: "Home"
   },
   {
      image: "/images/cardimage2.png",
      title: "Gardening",
      status: "Active",
      description: "Looking for someone to help paint bedroom walls.",
      location: "Sector 25, Delhi",
      date: "15 OCt",
      category: "Home"
   },
   {
      image: "/images/cardimage4.png",
      username: "Username6",
      title: "Furniture Shifting",
      status: "Active",
      description: "Looking for someone to help paint bedroom walls.",
      location: "Sector 25, Delhi",
      date: "15 OCt",
      category: "Home"
   },
   {
      image: "/images/cardimage3.png",
      title: "Home Decoration",
      status: "Active",
      description: "Looking for someone to help paint bedroom walls.",
      location: "Sector 25, Delhi",
      date: "15 OCt",
      category: "Home"
   },

];

export default function MyTasks() {
   return (
      <div className='bg-indigo-100 min-h-screen min-w-full md:min-w-full p-2'>
         {<Navbar />}
         <h2 className='mb-2 mt-2 text-3xl font-bold text-gray-700 px-4'>My Tasks</h2>
         <div className='grid grid-cols-1 sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-2 lg: gap-6 lg:max-h-[440px] sm:max-h-[650px]  bg-violet-200 p-5 rounded-2xl overflow-y-scroll  overflow-x-hidden border-1 border-violet-300'>
            {
               tasks.map((task, idx) => (
                  <MyTaskCard key={idx} {...task} />
               ))
            }
         </div>
      </div>
   )
}*/