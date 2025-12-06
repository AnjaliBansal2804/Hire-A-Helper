import React, { useEffect, useState } from 'react'
import Navbar from '../components/navbar';
import NotificationCard from '../components/NotificationCard';

export default function Notifications() {
    const [notifications, setNotifications] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    
    useEffect(() => {
        const fetchNotifications = async () => {
            try {
                const token = localStorage.getItem('token');
                const response = await fetch('http://localhost:5000/api/notifications', {
                    headers: {
                        'Authorization': `Bearer ${token}`,
                    },
                });
                if (!response.ok) throw new Error('Failed to fetch notifications');
                const data = await response.json();
                setNotifications(data);
            } catch (err) {
                setError(err.message);
            } finally {
                setLoading(false);
            }
        };
        fetchNotifications();
    }, []);

    const renderNotificationCard = (notification) => {
      return (
        <NotificationCard
          key={notification._id}
          image={"/images/profile.png"}
          title={notification.body ? 'Notification' : ''}
          username={notification.user_id ? (notification.user_id.firstName || '') : ''}
          description={notification.body || ''}
          time={notification.createdAt ? new Date(notification.createdAt).toLocaleString() : ''}
          status={notification.status || ''}
        />
      );
    };

    return (
        <div className="bg-indigo-100 min-h-screen w-full pt-28 px-4 p-6 md:px-8">
            <Navbar />
            <div className="max-w-5xl mx-auto">
                <h2 className="text-2xl md:text-3xl font-bold text-gray-700 px-4 py-6">
                    Notifications
                </h2>
                {loading && <div className="text-center text-gray-400 py-8">Loading...</div>}
                {error && <div className="text-center text-red-500 py-8">{error}</div>}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-2 gap-6 px-2 md:px-0">
                  {!loading && !error && notifications.length > 0 && notifications.map(renderNotificationCard)}
                  {!loading && !error && notifications.length === 0 && <div className="text-gray-400 col-span-2">No notifications found.</div>}
                </div>
            </div>
        </div>
    );
}