import React from 'react'

const BASE_URL = "http://localhost:5000";

const FeedCard = ({
    image,
    avatar,
    username,
    title,
    status,
    description,
    location,
    date,
    requestState,
    category,
    taskId,
    onSendRequest
}) => {
  return (
    <div className='bg-white shadow-md rounded-lg overflow-hidden transition-transform hover:scale-105 m-2 flex flex-col'>
      
      {/* Task Image */}
      <img src={image ? `${BASE_URL}${image}` : "/default.jpg"} alt={title} className="object-cover h-40 w-full" />

      <div className="p-3 flex flex-col flex-1">

        {/* Category */}
        <span className="px-2 py-0.5 text-xs rounded-md text-indigo-600 bg-blue-200 self-start">{category}</span>

        {/* User Info */}
        <div className="flex items-center mt-2 mb-2">
          <img 
            src={avatar} 
            alt={username} 
            className="w-10 h-10 rounded-full object-cover border-2 border-indigo-200 mr-3"
          />
          <div className="flex flex-col">
            <span className="font-semibold text-gray-800">{username}</span>
            <span className="text-xs text-gray-500 bg-gray-100 px-2 py-0.5 rounded-full flex items-center">
              📍 {location}
            </span>
          </div>
          <span className={`ml-auto px-2 py-1 text-xs rounded-md font-semibold ${
            status === "open" ? "bg-green-100 text-green-700" : 
            status === "in-progress" ? "bg-yellow-100 text-yellow-700" : 
            status === "completed" ? "bg-red-100 text-red-700" : "bg-gray-100 text-gray-700"
          }`}>
            {status}
          </span>
        </div>

        {/* Task Info */}
        <div className='text-indigo-950 font-bold text-xl'>{title}</div>
        <div className='text-gray-600 text-sm mt-1 line-clamp-3'>{description}</div>

        {/* Task Meta */}
        <div className='text-xs text-gray-400 mt-2 flex justify-between'>
          <span>📅 {date}</span>
        </div>

        {/* Request Button */}
        <div className='mt-4'>
          {requestState === "none" && (
            <button 
              onClick={(e) => {
                e.stopPropagation();
                if (onSendRequest && taskId) {
                  onSendRequest(taskId);
                }
              }}
              className="w-full rounded px-2 py-1 text-white bg-teal-600 transition hover:bg-teal-700"
            >
              Send Request
            </button>
          )}
          {requestState === "sent" && (
            <button className="w-full rounded px-2 py-1 text-white bg-orange-400 transition hover:bg-orange-600 cursor-not-allowed" disabled>Request Sent</button>
          )}
          {requestState === "accepted" && (
            <button className="w-full rounded px-2 py-1 text-white bg-green-500 transition cursor-not-allowed" disabled>Request Accepted</button>
          )}
          {requestState === "rejected" && (
            <button className="w-full rounded px-2 py-1 text-white bg-red-400 transition cursor-not-allowed" disabled>Request Rejected</button>
          )}
          {requestState === "completed" && (
            <button className="w-full rounded px-2 py-1 text-white bg-red-500 transition cursor-not-allowed" disabled>Completed</button>
          )}
        </div>

      </div>
    </div>
  )
}

export default FeedCard

