import React from 'react'

const statusColor = {
  Approved: 'bg-green-100 text-green-700',
  Accepted: 'bg-green-100 text-green-700',
  Rejected: 'bg-red-100 text-red-700',
  Completed: 'bg-blue-100 text-blue-700',
  'Task Uploaded': 'bg-indigo-100 text-indigo-700',
  Pending: 'bg-yellow-100 text-yellow-700',
  Default: 'bg-gray-100 text-gray-700'
};

const NotificationCard = ({
    image,
    title,
    username,
    description,
    time,
    status
}) => {
  return (
    
    <div className="bg-white flex flex-col md:flex-row shadow-md hover:shadow-xl transition-shadow duration-200 overflow-hidden rounded-lg p-4 min-h-[120px] w-full">
      <div className="flex items-center justify-center md:justify-start md:items-start mb-4 md:mb-0 md:mr-6">
        <img className="w-16 h-16 rounded-full border border-indigo-500 object-cover" src={image} alt="Profile" />
      </div>
      <div className="flex-1 flex flex-col justify-between">
        <div>
          <h2 className="text-lg md:text-xl font-semibold mb-0.5 text-gray-800">{title}</h2>
          <div className="flex flex-wrap items-center gap-1 mb-0.5">
            <span className="text-sm text-gray-500">{username}</span>
            <span className="mx-1 text-gray-400">•</span>
            <span className="text-sm text-gray-700">{description}</span>
          </div>
        </div>
        <div className="flex items-center justify-between mt-3">
          <span className="text-xs text-gray-400">{time}</span>
          <span className={`px-3 py-1 rounded-full text-xs font-medium ${statusColor[status] || statusColor.Default}`}>
            {status}
          </span>
        </div>
      </div>
    </div>
  );
}

export default NotificationCard