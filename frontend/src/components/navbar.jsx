import React from 'react';
import { Link, NavLink } from 'react-router-dom';
import { FiSearch } from 'react-icons/fi';

const Navbar = () => {
  return (
    <nav className="bg-white border-1 border-indigo-400 border-b-2 shadow-md rounded-md">
      {/* Top Row Logo and Icons */}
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

      {/* Bottom Row navigation links and Search bar, Add Task button */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between px-4 py-2 border-t border-indigo-100 gap-3">
        {/* Nav Links */}
        <div className="flex flex-col md:flex-row gap-2 md:gap-6 text-gray-700 font-semibold text-lg">

          <NavLink
            to="/feed"
            className={({ isActive }) =>`px-3 py-1 rounded-md font-mono text-xl transition shadow-md ${
                isActive? 'bg-purple-500 text-white' : 'bg-purple-500/30 hover:bg-gray-100 hover:text-indigo-900' }`
            }
          >
            Feed
          </NavLink>

          <NavLink
            to="/mytasks"
            className={({ isActive }) =>`px-3 py-1 rounded-md font-mono text-xl transition shadow-md ${
                isActive? 'bg-purple-500 text-white' : 'bg-purple-500/30 hover:bg-gray-100 hover:text-indigo-900' }`
            }
          >
            My Tasks
          </NavLink>
          <NavLink
            to="/requests"
            className={({ isActive }) =>`px-3 py-1 rounded-md font-mono text-xl transition shadow-md ${
                isActive? 'bg-blue-100 text-indigo-700' : 'bg-purple-500/30 hover:bg-gray-100 hover:text-indigo-900' }`
            }
          >
            Requests
          </NavLink>
        </div>
        {/* Search bar and Add task button */}
        <div className="flex flex-col md:flex-row md:items-center gap-2 md:gap-4 mt-2 md:mt-0 w-full md:w-auto">
          <div className="relative w-full md:w-64">
            <input
              type="text"
              placeholder="Search"
              className="border rounded-full px-5 py-2 w-full border-blue-300 shadow-md focus:outline-none focus:ring-2 focus:ring-purple-400 pr-10"
            />
            <FiSearch className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400" />
          </div>

          {/* *** MODIFIED BUTTON TO LINK *** */}
          <Link
            to="/addtask"
            className="text-center bg-purple-600 text-white px-5 py-2 rounded-lg hover:bg-purple-700 transition w-full md:w-auto"
          >
            + Add New Task
          </Link>

        </div>
      </div>
    </nav>
  );
};

export default Navbar;