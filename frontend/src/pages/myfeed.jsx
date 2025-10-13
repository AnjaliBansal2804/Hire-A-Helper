import React from 'react'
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
    <div  className='grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 lg: gap-4 '>
      
    {
      tasks.map((task, idx) =>(
        <FeedCard key={idx} {...task} />
      ))
    }
    </div>
    </div>
  );
}