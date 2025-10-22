import React from 'react'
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
}