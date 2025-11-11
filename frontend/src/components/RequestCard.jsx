import React, { useMemo } from 'react';
import { useNavigate } from 'react-router-dom';

export default function RequestCard(props) {
  const {
    image,
    username,
    title,
    role,
    status,
    description,
    location,
    date,
    category,
    onAccept,
    onReject,
    onMarkPending,
    userId,
    showActions = true,
    ...rest
  } = props;

  const navigate = useNavigate();

  const imagesList = [
    '/images/cardimg.png',
    '/images/cardimage2.png',
    '/images/cardimage3.png',
    '/images/cardimage4.png',

  ];

  const chosenImage = useMemo(() => {
    if (image) return image;
    const key = `${username || ''}-${title || ''}`;
    let sum = 0;
    for (let i = 0; i < key.length; i++) sum = (sum * 31 + key.charCodeAt(i)) | 0;
    const idx = Math.abs(sum) % imagesList.length;
    return imagesList[idx];
  }, [image, username, title]);

  const handleShowProfile = () => {
    if (userId) {
      navigate(`/profile/${userId}`);
    } else {
      navigate('/profile');
    }
  };

  return (
    <div 
      className="bg-white rounded-lg shadow-md overflow-hidden border border-gray-200 hover:shadow-lg transition-shadow flex flex-col h-full"
    >
      <div className="relative w-full aspect-[4/3] bg-gray-100 overflow-hidden">
        <img
          src={chosenImage}
          alt={title || 'card image'}
          className="absolute inset-0 w-full h-full object-cover object-center block"
          loading="lazy"
          draggable="false"
          onError={(e) => { e.currentTarget.src = '/images/cardimg.png'; }}
        />
      </div>
      
      <div className="p-4 flex-1 flex flex-col"> 
        <div className="mb-2">
          {category && (
            <span className="inline-block px-2 py-1 text-xs font-medium rounded-md text-indigo-600 bg-blue-200">
              {category}
            </span>
          )}
        </div>
        
        <div className="flex flex-row justify-between items-center mb-2">
          <span className="font-semibold text-lg text-gray-800 truncate">{username}</span>
          <span className={`px-2 py-1 text-xs font-medium rounded-md whitespace-nowrap ml-2 ${
            status === "pending" ? "bg-yellow-100 text-yellow-700" :
            status === "accepted" ? "bg-green-100 text-green-700" : 
            status === "rejected" ? "bg-red-100 text-red-700" :
            "bg-gray-100 text-gray-700"
          }`}>
            {status ? status.charAt(0).toUpperCase() + status.slice(1) : 'Active'}
          </span>
        </div>

        <h3 className='text-indigo-950 font-bold text-xl mb-2 line-clamp-2'>
          {title || role}
        </h3>
        
        <p className='text-sm text-gray-600 mb-3 line-clamp-3 flex-grow'>
          {description}
        </p>

        <div className="mt-auto mb-2">
          <button
            onClick={handleShowProfile}
            className="w-full px-3 py-2 text-sm font-medium text-purple-700 bg-white border border-purple-500 rounded-md hover:bg-purple-50 transition-colors"
          >
            Show Profile
          </button>
        </div>

        {showActions && (
          <div className="mt-2">
            {status === 'pending' && (
              <div className="flex gap-2">
                <button
                  onClick={(e) => { e.stopPropagation(); onAccept && onAccept(); }}
                  className="flex-1 px-3 py-2 text-sm font-medium text-green-700 bg-white border border-green-500 rounded-md hover:bg-green-50"
                >
                  Accept
                </button>
                <button
                  onClick={(e) => { e.stopPropagation(); onReject && onReject(); }}
                  className="flex-1 px-3 py-2 text-sm font-medium text-red-700 bg-white border border-red-500 rounded-md hover:bg-red-50"
                >
                  Reject
                </button>
              </div>
            )}

            {status === 'accepted' && (
              <div className="flex gap-2">
                <button
                  onClick={(e) => { e.stopPropagation(); onMarkPending && onMarkPending(); }}
                  className="flex-1 px-3 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-400 rounded-md hover:bg-gray-50"
                >
                  Mark Pending
                </button>
                <button
                  onClick={(e) => { e.stopPropagation(); onReject && onReject(); }}
                  className="flex-1 px-3 py-2 text-sm font-medium text-red-700 bg-white border border-red-500 rounded-md hover:bg-red-50"
                >
                  Move to Rejected
                </button>
              </div>
            )}

            {status === 'rejected' && (
              <div className="flex gap-2">
                <button
                  onClick={(e) => { e.stopPropagation(); onMarkPending && onMarkPending(); }}
                  className="flex-1 px-3 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-400 rounded-md hover:bg-gray-50"
                >
                  Mark Pending
                </button>
                <button
                  onClick={(e) => { e.stopPropagation(); onAccept && onAccept(); }}
                  className="flex-1 px-3 py-2 text-sm font-medium text-green-700 bg-white border border-green-500 rounded-md hover:bg-green-50"
                >
                  Move to Accepted
                </button>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}