import React, { useState, useRef, useEffect } from 'react';
import { Link, NavLink, useNavigate, useLocation } from 'react-router-dom';
import { FiSearch } from 'react-icons/fi';

const Navbar = () => {
  const [reqOpen, setReqOpen] = useState(false);
  const reqRef = useRef(null);
  const navigate = useNavigate();
  const location = useLocation(); 

  useEffect(() => {
    const onDocMouseDown = (e) => {
      if (reqRef.current && !reqRef.current.contains(e.target)) setReqOpen(false);
    };
    document.addEventListener('mousedown', onDocMouseDown);
    return () => document.removeEventListener('mousedown', onDocMouseDown);
  }, []);

  return (
    <nav className="bg-white border-1 border-indigo-400 border-b-2 shadow-md rounded-md">
      
      <div className="flex items-center justify-between px-4 py-2">
        <Link to="/feed">
          <img src="/images/logo.png" className="max-w-[160px] h-auto" alt="logo" />
        </Link>
        <div className="flex items-center space-x-4">
          <Link to="/settings">
            <img src="/images/settingsimage.png" className="w-8 h-8" alt="setting-logo" />
          </Link>
          <Link to="/notifications">
            <img src="/images/notification.png" className="w-8 h-8" alt="notification-logo" />
          </Link>
          <Link to="/profile">
            <img src="/images/profile.png" className="w-8 h-8 rounded-full" alt="profile" />
          </Link>
        </div>
      </div>

   
      <div className="flex flex-col md:flex-row md:items-center md:justify-between px-4 py-2 border-t border-indigo-100 gap-3">
        {/* Nav Links */}
        <div className="flex flex-col md:flex-row gap-2 md:gap-6 text-gray-700 font-semibold text-lg">
          <NavLink
            to="/feed"
            className={({ isActive }) =>
              `px-3 py-1 rounded-md font-mono text-xl transition shadow-md ${
                isActive
                  ? 'bg-purple-500 text-white'
                  : 'bg-purple-500/30 hover:bg-gray-100 hover:text-indigo-900'
              }`
            }
          >
            Feed
          </NavLink>

          <NavLink
            to="/mytasks"
            className={({ isActive }) =>
              `px-3 py-1 rounded-md font-mono text-xl transition shadow-md ${
                isActive
                  ? 'bg-purple-500 text-white'
                  : 'bg-purple-500/30 hover:bg-gray-100 hover:text-indigo-900'
              }`
            }
          >
            My Tasks
          </NavLink>

         
          <div
            ref={reqRef}
            className="relative"
            onMouseEnter={() => setReqOpen(true)}
            onKeyDown={(e) => e.key === 'Escape' && setReqOpen(false)}
          >
            <div className="flex items-center">
              <NavLink
                to="/requests"
                className={({ isActive }) =>
                  `px-3 py-1 rounded-md font-mono text-xl transition shadow-md flex items-center gap-1 ${
                    isActive
                      ? 'bg-purple-500 text-white'
                      : 'bg-purple-500/30 hover:bg-gray-100 hover:text-indigo-900'
                  }`
                }
              >
                Requests
                <span
                  onClick={(e) => {
                    e.preventDefault();
                    setReqOpen((o) => !o);
                  }}
                  className="ml-1 p-1 rounded hover:bg-gray-100"
                  aria-label="Toggle requests menu"
                  aria-haspopup="true"
                  aria-expanded={reqOpen}
                >
                  <svg
                    className="w-4 h-4 opacity-80"
                    viewBox="0 0 20 20"
                    fill="currentColor"
                    aria-hidden="true"
                  >
                    <path
                      fillRule="evenodd"
                      d="M5.23 7.21a.75.75 0 011.06.02L10 10.94l3.71-3.71a.75.75 0 111.06 1.06l-4.24 4.24a.75.75 0 01-1.06 0L5.25 8.29a.75.75 0 01-.02-1.08z"
                      clipRule="evenodd"
                    />
                  </svg>
                </span>
              </NavLink>
            </div>

            {reqOpen && (
              <div className="absolute left-0 top-full mt-2 z-[9999] min-w-48">
                <div className="bg-white border border-indigo-100 rounded-md shadow-lg overflow-hidden">
                  {['All Requests', 'Pending', 'Accepted', 'Rejected'].map((label) => (
                    <button
                      key={label}
                      type="button"
                      onMouseDown={() => {
                        const param = label === 'All Requests' ? '' : `?status=${label.toLowerCase()}`;
                        navigate(`/requests${param}`);
                        setReqOpen(false);
                      }}
                      className="block w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-indigo-50"
                    >
                      {label}
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>

        
        <div className="flex flex-col md:flex-row md:items-center gap-2 md:gap-4 mt-2 md:mt-0 w-full md:w-auto">
          <div className="relative w-full md:w-64">
            <input
              type="text"
              placeholder="Search"
              className="border rounded-full px-5 py-2 w-full border-blue-300 shadow-md focus:outline-none focus:ring-2 focus:ring-purple-400 pr-10"
            />
            <FiSearch className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400" />
          </div>

          
          {location.pathname !== '/addtask' && (
            <Link
              to="/addtask"
              className="text-center bg-purple-600 text-white px-5 py-2 rounded-lg hover:bg-purple-700 transition w-full md:w-auto"
            >
              + Add New Task
            </Link>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
