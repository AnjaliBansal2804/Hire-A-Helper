import React, { useEffect, useState } from 'react';
import Navbar from '../components/navbar';
import { useNavigate } from 'react-router-dom';
import { BsPersonWorkspace } from "react-icons/bs";
import { MdWorkHistory, MdContacts, MdEmail, MdModeEdit, MdOutlineLockReset } from "react-icons/md";
import { GiSkills } from "react-icons/gi";
import { IoLogoLinkedin } from "react-icons/io5";
import { IoCallSharp, IoLogOut } from "react-icons/io5";

const blinkingCursorStyle = `
  @keyframes cursorBlink {
    0%, 49% { 
      box-shadow: inset -2px 0 0 0 #7c3aed !important;
    }
    50%, 100% { 
      box-shadow: inset -2px 0 0 0 transparent !important;
    }
  }
  .blinking-input {
    border: 2px solid #7c3aed !important;
    box-shadow: inset -2px 0 0 0 #7c3aed !important;
    animation: cursorBlink 1s steps(1, end) infinite !important;
    outline: none !important;
  }
`;

const Profile = () => {
  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [isEditing, setIsEditing] = useState(false);
  const [form, setForm] = useState({});
  const [stats, setStats] = useState({ tasksPosted: 0, sentRequests: 0, receivedRequests: 0 });
  const navigate = useNavigate();

  // Utility functions
  const getInputClass = () => `font-semibold text-gray-700 w-full px-3 py-2 mb-3 bg-indigo-50 rounded-md border-none outline-none ${isEditing ? 'cursor-text hover:bg-indigo-100 transition duration-150 blinking-input' : 'cursor-default'}`;
  const getEditableClass = () => `w-full rounded p-2 ${isEditing ? 'blinking-input cursor-text hover:bg-indigo-100' : ''}`;
  const getIconClass = () => 'text-4xl sm:text-3xl hover:text-blue-500 transition duration-150';
  const getButtonClass = (bgColor) => `px-3 py-1 rounded flex items-center gap-2 text-sm cursor-pointer transition duration-150 ${bgColor}`;

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const token = localStorage.getItem('token');
        const response = await fetch('http://localhost:5000/api/users/profile', {
          headers: { 'Authorization': `Bearer ${token}` },
        });
        if (!response.ok) throw new Error('Failed to fetch profile');
        const data = await response.json();
        setProfile(data.user);
        setForm({
          firstName: data.user.firstName || '',
          lastName: data.user.lastName || '',
          email: data.user.email || '',
          phoneNumber: data.user.phoneNumber || '',
          profession: data.user.profession || '',
          address: data.user.address || '',
          intro: data.user.intro || '',
          skills: (data.user.skills || []).join(', '),
          workExperience: (data.user.workExperience || []).join(', '),
          linkedin: data.user.linkedin || '',
          avatarUrl: '',
        });

        // Fetch stats
        const [taskStatsRes, requestStatsRes] = await Promise.all([
          fetch('http://localhost:5000/api/tasks/stats', { headers: { 'Authorization': `Bearer ${token}` } }),
          fetch('http://localhost:5000/api/requests/stats/all', { headers: { 'Authorization': `Bearer ${token}` } })
        ]);

        if (taskStatsRes.ok) {
          const taskStats = await taskStatsRes.json();
          setStats(prev => ({ ...prev, tasksPosted: taskStats.tasksPosted }));
        }

        if (requestStatsRes.ok) {
          const requestStats = await requestStatsRes.json();
          setStats(prev => ({ ...prev, sentRequests: requestStats.sentRequests, receivedRequests: requestStats.receivedRequests }));
        }
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };
    fetchProfile();
  }, []);

  const handleSave = async () => {
    try {
      const token = localStorage.getItem('token');
      const res = await fetch('http://localhost:5000/api/users/profile', {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`,
        },
        body: JSON.stringify({
          firstName: form.firstName,
          lastName: form.lastName,
          phoneNumber: form.phoneNumber,
          profession: form.profession,
          address: form.address,
          intro: form.intro,
          skills: form.skills,
          workExperience: form.workExperience,
          linkedin: form.linkedin,
        }),
      });
      if (!res.ok) throw new Error('Failed to update profile');
      const updated = await res.json();
      setProfile(updated.user);
      setIsEditing(false);
    } catch (e) {
      alert(e.message || 'Error updating profile');
    }
  };

  const handleCancel = () => {
    setForm({
      firstName: profile.firstName || '',
      lastName: profile.lastName || '',
      email: profile.email || '',
      phoneNumber: profile.phoneNumber || '',
      profession: profile.profession || '',
      address: profile.address || '',
      intro: profile.intro || '',
      skills: (profile.skills || []).join(', '),
      workExperience: (profile.workExperience || []).join(', '),
      linkedin: profile.linkedin || '',
      avatarUrl: '',
    });
    setIsEditing(false);
  };

  const renderSection = (icon, title, placeholder, field, isTextarea = false) => (
    <div className='bg-gray-100 p-4 rounded'>
      <div className="flex items-center justify-between mb-2">
        <div className="flex gap-2 items-center">{icon}<h2 className="text-xl text-gray-700 font-mono">{title}</h2></div>
        <MdModeEdit onClick={()=>{ setIsEditing(true); window.scrollTo({top:0, behavior:'smooth'}); }} className="text-gray-500 cursor-pointer hover:text-purple-600 transition" />
      </div>
      {!isEditing ? (
        <p className='text-gray-900 font-light text-sm'>{form[field] || `No ${title.toLowerCase()} set yet.`}</p>
      ) : (
        isTextarea ? (
          <textarea className={getEditableClass()} value={form[field]} onChange={(e)=>setForm({...form, [field]: e.target.value})} />
        ) : (
          <input className={getEditableClass()} value={form[field]} onChange={(e)=>setForm({...form, [field]: e.target.value})} placeholder={placeholder} />
        )
      )}
    </div>
  );

  return (
    <div className="bg-indigo-100 min-h-screen p-2 pt-28 px-4  ">
      <style>{blinkingCursorStyle}</style>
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
                {!isEditing ? (
                  <button onClick={() => setIsEditing(true)} className={getButtonClass("bg-gray-100 hover:bg-gray-200")}>Edit <MdModeEdit /> </button>
                ) : (
                  <div className="flex gap-2">
                    <button onClick={handleSave} className={getButtonClass("bg-green-100 text-green-900 hover:bg-green-200")}>Save</button>
                    <button onClick={handleCancel} className={getButtonClass("bg-gray-100 hover:bg-gray-200")}>Cancel</button>
                  </div>
                )}

                <div className="mb-4 mt-1 w-full">
                  <label className="block text-gray-900 text-sm mb-1">Name</label>
                  <div className="grid grid-cols-2 gap-2">
                    <input type="text" readOnly={!isEditing} className={getInputClass()} value={form.firstName} onChange={(e)=>setForm({...form, firstName: e.target.value})} />
                    <input type="text" readOnly={!isEditing} className={getInputClass()} value={form.lastName} onChange={(e)=>setForm({...form, lastName: e.target.value})} />
                  </div>
                  <label className="block text-gray-900 text-sm mb-1">Email</label>
                  <input type="email" readOnly className={getInputClass()} value={form.email} />
                  <label className="block text-gray-900 text-sm mb-1">Profession</label>
                  <input type="text" value={form.profession} readOnly={!isEditing} onChange={(e)=>setForm({...form, profession: e.target.value})} className={getInputClass()} />
                  <label className="block text-gray-900 text-sm mb-1">Address</label>
                  <input type="text" readOnly={!isEditing} className={getInputClass()} value={form.address} onChange={(e)=>setForm({...form, address: e.target.value})} />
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

                <button onClick={()=>navigate('/forgot-password')} className="w-full mt-4 bg-blue-100 text-blue-900 border border-blue-700 font-bold px-3 py-2 rounded-md flex items-center gap-2 justify-center hover:bg-blue-200 transition duration-150 cursor-pointer"><MdOutlineLockReset /> Reset Password</button>
                <button onClick={()=>{ localStorage.removeItem('token'); navigate('/signin'); }} className="w-full bg-red-100 text-red-900 border border-red-700 font-semibold px-3 py-2 rounded-md flex items-center gap-2 justify-center hover:bg-red-200 transition duration-150 cursor-pointer"> <IoLogOut />Logout</button>

              </div>
            </>
          )}
        </div>
        
         <div className="w-full gap-6 md:w-2/3 lg:w-3/4 xl:w-3/4 mx-auto md:mx-0 bg-white mt-4 sm:mt-8 shadow-lg rounded p-4 sm:p-6 border-t-8 border-purple-400 flex flex-col justify-between">
          <h2 className="text-2xl sm:text-3xl font-semibold text-gray-400 mb-4 sm:mb-6 text-center font-mono">Personal Information</h2>
          
          <div className='flex flex-col space-y-4 md:space-y-6 flex-grow'> 
            {renderSection(<BsPersonWorkspace className="h-6 w-6 text-purple-600" />, "Intro", "", "intro", true)}
            {renderSection(<MdWorkHistory className="w-6 h-6 text-purple-600" />, "Work Experience", "Comma separated work experience items", "workExperience")}
            {renderSection(<GiSkills className="w-7 h-6 text-purple-600" />, "Skills", "Comma separated skills", "skills")}
          </div>

       
          <div className='flex flex-col sm:flex-row items-start sm:items-end justify-between mt-6 p-2 bg-white'>
            
            {/* Contacts */}
            <div className='mb-6 sm:mb-0 xl:w-1/3'>
              <div className="flex items-center gap-2 mb-3">
                <h4 className="text-blue-800 gap-2 text-xl sm:text-xl items-center flex"><MdContacts /> Contacts</h4>
                {isEditing && <MdModeEdit className="text-gray-500 text-lg" />}
              </div>
              
              {!isEditing ? (
                <div className='items-center text-gray-700 mt-2 flex gap-4 sm:gap-6'>
                  <a href={`mailto:${profile?.email || form.email}?subject=Hire-a-Helper`} title={`Send email to ${profile?.email || form.email}`} className='hover:cursor-pointer'><MdEmail className={getIconClass()} /></a>
                  {form.linkedin && <a href={form.linkedin} target="_blank" rel="noopener noreferrer" title="Visit LinkedIn Profile" className='hover:cursor-pointer'><IoLogoLinkedin className={getIconClass()} /></a>}
                  <a href={`tel:${profile?.phoneNumber || form.phoneNumber}`} title={`Call ${profile?.phoneNumber || form.phoneNumber}`} className='hover:cursor-pointer'><IoCallSharp className={getIconClass()} /></a>
                </div>
              ) : (
                <div className="mt-3">
                  <label className="text-sm text-gray-600 block mb-2">LinkedIn Profile URL:</label>
                  <input type="url" className={getEditableClass()} value={form.linkedin} onChange={(e)=>setForm({...form, linkedin: e.target.value})} placeholder='https://linkedin.com/in/yourprofile' />
                </div>
              )}
            </div>
            
            
            <div className='flex gap-4 justify-start sm:justify-end xl:w-2/3'>
              <div className='xl:w-1/3  h-15 border border-gray-300 p-2 flex flex-col items-center justify-center rounded'>
                <h4 className='text-gray-700 text-sm'>Tasks Posted</h4>
                <span className='text-xl font-bold text-gray-900 mt-1'>{stats.tasksPosted}</span>
              </div>
              <div className='xl:w-1/3  h-15 border border-gray-300 p-3 flex flex-col items-center justify-center rounded'>
                <h4 className='text-gray-700 text-sm'>My Requests </h4>
                <span className='text-xl font-bold text-gray-900 mt-1'>{stats.sentRequests}</span>
              </div>
              <div className='md:w-22 lg:w-22 xl:w-1/3 h-15 border border-gray-300 p-3 flex flex-col items-center justify-center rounded'>
                <h4 className='text-gray-700 text-sm'>Task Requests</h4>
                <span className='text-xl font-bold text-gray-900 mt-1'>{stats.receivedRequests}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Profile;