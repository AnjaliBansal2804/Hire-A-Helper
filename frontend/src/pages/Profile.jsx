import React, { useEffect, useState } from 'react';
import Navbar from '../components/navbar';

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
    <div className="bg-indigo-100 min-h-screen min-w-full pt-28 px-4 p-2">
      <Navbar />
      <div className="max-w-2xl mx-auto bg-white mt-8 shadow-lg rounded-lg p-8 border-t-8 border-purple-500">
        <h2 className="text-3xl font-bold text-indigo-700 mb-6 text-center font-mono">My Profile</h2>
        {loading && <div className="text-lg text-gray-600">Loading...</div>}
        {error && <div className="text-red-600">{error}</div>}
        {profile && (
          <>
            <div className="flex flex-col items-center gap-4 mb-8">
              <img 
                src="/images/profile.png" 
                alt="profile-pic" 
                className="w-28 h-28 rounded-full border-4 border-purple-200 shadow"
              />
              <div className="text-xl font-semibold text-indigo-900">{profile.firstName} {profile.lastName}</div>
              <div className="text-lg text-gray-700">{profile.email}</div>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div>
                <div className="font-mono text-purple-900 text-sm uppercase">Phone</div>
                <div className="bg-indigo-50 rounded px-3 py-2 font-semibold">{profile.phoneNumber}</div>
              </div>
              <div>
                <div className="font-mono text-purple-900 text-sm uppercase">Joined</div>
                <div className="bg-indigo-50 rounded px-3 py-2 font-semibold">{new Date(profile.createdAt).toLocaleDateString()}</div>
              </div>
              {/* Add more fields as needed */}
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default Profile;
