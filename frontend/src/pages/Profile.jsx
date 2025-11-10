import React, { useEffect, useState } from 'react';
import Navbar from '../components/navbar';
import { BsPersonWorkspace } from "react-icons/bs";
import { MdWorkHistory, MdContacts, MdEmail, MdModeEdit, MdOutlineLockReset } from "react-icons/md";
import { GiSkills } from "react-icons/gi";
import { IoLogoLinkedin } from "react-icons/io5";
import { IoSettingsSharp } from "react-icons/io5";
import { IoCallSharp, IoLogOut } from "react-icons/io5";

const Profile = () => {
  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const token = localStorage.getItem('token');
        const response = await fetch('http://localhost:5000/api/users/profile', {
          headers: {
            'Authorization': `Bearer ${token}`,
          },
        });
        if (!response.ok) throw new Error('Failed to fetch profile');
        const data = await response.json();
        setProfile(data.user);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };
    fetchProfile();
  }, []);

  return (
    <div className="bg-indigo-100 min-h-screen p-2 pt 28 px-4 sm:p-4 ">
      <Navbar />
      
   
      <div className='flex flex-col md:flex-row md:space-x-4  gap-4 lg:space-x-8 max-w-6xl mx-auto'>
        
        <div className="w-full md:w-1/3 lg:w-1/4 xl:w-2/5 mx-auto md:mx-0 bg-white mt-4 sm:mt-8 shadow-lg rounded px-4 sm:px-6 md:px-8 py-4 border-t-8 border-purple-400">
          <h2 className="text-2xl sm:text-3xl font-semibold text-gray-400 mb-4 text-center font-mono">My Profile</h2>
          {loading && <div className="text-lg text-gray-600">Loading...</div>}
          {error && <div className="text-red-600">{error}</div>}
          {profile && (
            <>
              <div className="flex flex-col items-center gap-3 mb-4">
                <img
                  src="/images/profile.png"
                  alt="profile-pic"
                  className="w-24 h-24 sm:w-28 sm:h-28 rounded-full border-2 border-gray-400 shadow"
                />

                <button className="edit-btn avatar-edit mt-0 bg-gray-100 px-3 py-1 rounded flex items-center gap-2 text-sm hover:bg-gray-200 transition duration-150">Edit <MdModeEdit /> </button>

                <div className="mb-4 mt-1 w-full">
                  <label className="block text-gray-900 text-sm mb-1">Name</label>
                  <input type="email" readOnly className="font-semibold text-gray-700 w-full px-3 py-2 mb-3 bg-indigo-50 rounded-md border-none outline-none" value={profile.firstName + " " + profile.lastName} />

                  <label className="block text-gray-900 text-sm mb-1">Email</label>
                  <input type="email" readOnly className="font-semibold text-gray-700 w-full px-3 py-2 mb-3 bg-indigo-50 rounded-md border-none outline-none" value={profile.email} />

                  <label className="block text-gray-900 text-sm mb-1">Profession</label>
                  <input type="text" value="user profession" readOnly className="font-semibold px-3 py-2 text-gray-700 w-full mb-3 bg-indigo-50 rounded-md border-none outline-none" />

                  <label className="block text-gray-900 text-sm mb-1">Address</label>
                  <input type="email" readOnly className="font-semibold text-gray-700 w-full px-3 py-2 mb-3 bg-indigo-50 rounded-md border-none outline-none" value={"cipara, indonesia"} />

                </div>
                <div className="grid grid-cols-2 gap-4 w-full">
                  <div>
                    <div className="font-mono text-purple-900 text-xs uppercase mb-1">Phone</div>
                    <div className="bg-indigo-50 rounded px-3 py-2 font-semibold text-sm">{profile.phoneNumber}</div>
                  </div>
                  <div>
                    <div className="font-mono text-purple-900 text-xs uppercase mb-1">Joined</div>
                    <div className="bg-indigo-50 rounded px-3 py-2 font-semibold text-sm">{new Date(profile.createdAt).toLocaleDateString()}</div>
                  </div>
                </div>

                <button className="w-full mt-4 bg-blue-100 text-blue-900 border border-blue-700 font-bold px-3 py-2 rounded-md flex items-center gap-2 justify-center hover:bg-blue-200 transition duration-150"><MdOutlineLockReset /> Reset Password</button>
                <button className="w-full bg-red-100 text-red-900 border border-red-700 font-semibold px-3 py-2 rounded-md flex items-center gap-2 justify-center hover:bg-red-200 transition duration-150"> <IoLogOut />Logout</button>

              </div>
            </>
          )}
        </div>
        
         <div className="w-full gap-6 md:w-2/3 lg:w-3/4 xl:w-3/4 mx-auto md:mx-0 bg-white mt-4 sm:mt-8 shadow-lg rounded p-4 sm:p-6 border-t-8 border-purple-400 flex flex-col justify-between">
          <h2 className="text-2xl sm:text-3xl font-semibold text-gray-400 mb-4 sm:mb-6 text-center font-mono">Personal Information</h2>
          
          <div className='flex flex-col space-y-4 md:space-y-6 flex-grow'> 
            
         
            <div className='bg-gray-100 p-4 rounded'>
              <div className="flex items-center justify-between mb-2">
                <div className="flex gap-2 items-center">
                  <BsPersonWorkspace className="h-6 w-6 text-purple-600" />
                  <h2 className="text-xl text-gray-700 font-mono">Intro</h2>
                </div>
                <MdModeEdit className="text-gray-500 cursor-pointer hover:text-purple-600 transition duration-150" />
              </div>
              <p className='text-gray-900 font-light text-sm'>Lorem ipsum dolor sit amet consectetur adipisicing elit. Illum, neque.lorem10 Lorem ipsum dolor sit amet consectetur adipisicing elit. Non, suscipit.</p>
            </div>

          
            <div className='bg-gray-100 p-4 rounded'>
              <div className="flex items-center justify-between mb-2">
                <div className="flex gap-2 items-center">
                  <MdWorkHistory className="w-6 h-6 text-purple-600" />
                  <h2 className="text-xl text-gray-700 font-mono">Work Experience</h2>
                </div>
                <MdModeEdit className="text-gray-500 cursor-pointer hover:text-purple-600 transition duration-150" />
              </div>
              <p className='text-gray-900 font-light text-sm'>Lorem ipsum dolor sit amet consectetur adipisicing elit. Illum, neque.lorem10 Lorem ipsum dolor sit amet consectetur adipisicing elit. Non, suscipit.Lorem ipsum dolor sit amet consectetur adipisicing elit. Illum, neque.lorem10 Lorem ipsum dolor sit amet consectetur adipisicing elit. Non, suscipit.</p>
            </div>

            <div className='bg-gray-100 p-4 rounded'>
              <div className="flex items-center justify-between mb-2">
                <div className="flex gap-2 items-center">
                  <GiSkills className="w-7 h-6 text-purple-600" />
                  <h2 className="text-xl text-gray-700 font-mono">Skills</h2>
                </div>
                <MdModeEdit className="text-gray-500 cursor-pointer hover:text-purple-600 transition duration-150" />
              </div>
              <p className='text-gray-900 font-light text-sm'>Lorem ipsum dolor sit amet consectetur adipisicing elit. Illum, neque.lorem10 Lorem ipsum dolor sit amet consectetur adipisicing elit. Non, suscipit.</p>
            </div>
          </div>

       
          <div className='flex flex-col sm:flex-row items-start sm:items-end justify-between mt-6 p-2 bg-white'>
            
            {/* Contacts */}
            <div className='mb-6 sm:mb-0 xl:w-1/3'>
              <h4 className="text-blue-800 gap-2 text-xl sm:text-xl items-center flex "><MdContacts /> Contacts</h4>
              <div className='items-center text-gray-700 mt-2 flex gap-4 sm:gap-6 '>
                <a href="" ><MdEmail className='text-4xl sm:text-3xl hover:text-blue-500 transition duration-150' /></a>
                <a href=""  ><IoLogoLinkedin className='text-4xl sm:text-3xl hover:text-blue-500 transition duration-150' /></a>
                <a href=""  ><IoCallSharp className='text-4xl sm:text-3xl hover:text-blue-500 transition duration-150' /></a>
              </div>
            </div>
            
            
            <div className='flex gap-4 justify-start sm:justify-end xl:w-2/3'>
              
             
              <div className='xl:w-1/3  h-15 border border-gray-300 p-2 flex flex-col items-center justify-center rounded'>
                <h4 className='text-gray-700 text-sm'>Tasks Posted</h4>
                <span className='text-xl font-bold text-gray-900 mt-1'>4</span>
              </div>
              
              
              <div className='xl:w-1/3  h-15 border border-gray-300 p-3 flex flex-col items-center justify-center rounded'>
                <h4 className='text-gray-700 text-sm'>My Requests </h4>
                <span className='text-xl font-bold text-gray-900 mt-1'>2</span>
              </div>
              
             
              <div className='md:w-22 lg:w-22 xl:w-1/3 h-15 border border-gray-300 p-3 flex flex-col items-center justify-center rounded'>
                <h4 className='text-gray-700 text-sm'>Task Requests</h4>
                <span className='text-xl font-bold text-gray-900 mt-1'>1</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Profile;