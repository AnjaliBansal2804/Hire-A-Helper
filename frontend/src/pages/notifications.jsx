import React from 'react'
import Navbar from '../components/navbar';
import NotificationCard from '../components/NotificationCard';

const notificationMsg = [
    {
        image: "/images/profile.png",
        title: "Request Update",
        username: "UserName 1",
        description: "accepted your tasks requests.",
        time: "10 hours ago",
        status: "Approved"
    },
    {
        image: "/images/profile.png",
        title: "Request Accepted",
        username: "UserName 1",
        description: "accepted your tasks requests.",
        time: "10 hours ago",
        status: "Approved"
    },
    {
        image: "/images/profile.png",
        title: "Request Update",
        username: "UserName 1",
        description: "accepted your tasks requests.",
        time: "10 hours ago",
        status: "Approved"
    }, {
        image: "/images/profile.png",
        title: "Request Update",
        username: "UserName 1",
        description: "accepted your tasks requests.",
        time: "10 hours ago",
        status: "Rejected"
    }, {
        image: "/images/profile.png",
        title: "Task Update",
        username: "UserName 1",
        description: "accepted your tasks requests.",
        time: "10 hours ago",
        status: "Task Uploaded"
    }, {
        image: "/images/profile.png",
        title: "Task Progress",
        username: "UserName 1",
        description: "accepted your tasks requests.",
        time: "10 hours ago",
        status: "Completed"
    }, {
        image: "/images/profile.png",
        title: "Request Accepted",
        username: "UserName 1",
        description: "accepted your tasks requests.",
        time: "10 hours ago",
        status: "Approved"
    }
];

export default function notifications() {
    return (

        <div className="bg-indigo-100 min-h-screen w-full pt-28 px-4 p-6 md:px-8">
            <Navbar />
            <div className="max-w-5xl mx-auto">
                <h2 className="text-2xl md:text-3xl font-bold text-gray-700 px-4 py-6">
                    Notifications
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-2 gap-6 px-2 md:px-0">
                    {notificationMsg.map((notification, idx) => (
                        <NotificationCard key={idx} {...notification} />
                    ))}
                </div>
            </div>
        </div>

    );
}