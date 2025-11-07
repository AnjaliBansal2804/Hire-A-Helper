import React, { useState, useMemo, useEffect } from "react";
import Navbar from "../components/navbar";
import { Link, useSearchParams } from "react-router-dom";
import { FaUserCircle } from "react-icons/fa";

const API_BASE = "http://localhost:5000/api/requests";

export default function UserRequestsPage() {
  const [requests, setRequests] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [searchParams] = useSearchParams();
  const token = localStorage.getItem("token");

  useEffect(() => {
    const fetchRequests = async () => {
      try {
        const res = await fetch(`${API_BASE}/received/all`, {
          headers: { Authorization: `Bearer ${token}` },
        });

        if (res.status === 401) {
          localStorage.removeItem("token");
          window.location.href = "/signin";
          return;
        }

        if (!res.ok) throw new Error("Failed to load requests");

        const data = await res.json();
        setRequests(Array.isArray(data) ? data : []);
      } catch (err) {
        setError(err.message || "Something went wrong");
      } finally {
        setLoading(false);
      }
    };

    if (token) {
      fetchRequests();
    }
  }, [token]);

  const updateRequestStatus = async (requestId, action) => {
    try {
      const res = await fetch(`${API_BASE}/${requestId}/${action}`, {
        method: "PATCH",
        headers: { Authorization: `Bearer ${token}` },
      });

      if (res.status === 401) {
        localStorage.removeItem("token");
        window.location.href = "/signin";
        return;
      }

      if (!res.ok) throw new Error(`Failed to ${action} request`);

      const { request } = await res.json();
      if (request) {
        setRequests(prev =>
          prev.map(item => (item._id === request._id ? request : item))
        );
      }
    } catch (err) {
      alert(err.message || "Action failed");
    }
  };

  const handleAccept = id => updateRequestStatus(id, "accept");
  const handleReject = id => updateRequestStatus(id, "reject");
  const handlePending = id =>
    setRequests(prev =>
      prev.map(item => (item._id === id ? { ...item, status: "pending" } : item))
    );

  const statusFilter = (searchParams.get("status") || "").toLowerCase();
  const visibleRequests = useMemo(() => {
    const allowed = ["pending", "accepted", "rejected"];
    return allowed.includes(statusFilter)
      ? requests.filter(r => r.status === statusFilter)
      : requests;
  }, [requests, statusFilter]);

  const renderStatusBadgeClasses = status => {
    if (status === "accepted") return "bg-green-100 text-green-800 border-green-200";
    if (status === "rejected") return "bg-red-100 text-red-800 border-red-200";
    return "bg-yellow-100 text-yellow-800 border-yellow-200";
  };

  return (
    <div className="bg-indigo-100 min-h-screen min-w-full md:min-w-full p-2">
      <div><Navbar /></div>
      <div className="max-w-4xl mx-auto mt-4 md:mt-6">
        <div className="flex items-center justify-between mb-6">
          <h1 className="text-3xl font-bold text-gray-800">Task Request Received</h1>
          <Link
            to="/myrequests"
            className="px-6 py-2 text-sm font-medium text-purple-700 bg-white border border-purple-500 rounded-md hover:bg-purple-50 transition-colors"
          >
            My Requests
          </Link>
        </div>

        {loading ? (
          <div className="text-center bg-white p-8 rounded-lg shadow-md border border-gray-200">
            <p className="text-gray-600">Loading...</p>
          </div>
        ) : error ? (
          <div className="text-center bg-white p-8 rounded-lg shadow-md border border-red-200">
            <p className="text-red-600">{error}</p>
          </div>
        ) : visibleRequests.length > 0 ? (
          <div className="space-y-4">
            {visibleRequests.map(request => {
              const status = request.status || "pending";
              const requesterName = [
                request.requester?.firstName,
                request.requester?.lastName,
              ]
                .filter(Boolean)
                .join(" ") || "Unknown User";
              const taskTitle = request.task?.title || "Task";
              const taskDescription = request.task?.description;

              return (
                <div
                  key={request._id}
                  className="bg-white p-7 rounded-lg shadow-md border border-gray-200 transition-shadow hover:shadow-lg"
                >
                  <div className="flex flex-col sm:flex-row justify-between sm:items-center">
                    <div className="flex items-start gap-4">
                      <div className="w-12 h-12 rounded-full border border-gray-200 bg-indigo-50 flex items-center justify-center">
                        <FaUserCircle className="w-8 h-8 text-indigo-600" />
                      </div>
                      <div>
                        <h2 className="text-xl font-semibold text-gray-900">{requesterName}</h2>
                        <p className="text-sm text-indigo-600 font-medium mb-2">
                          {request.requester?.role || "Requester"}
                        </p>
                        <p className="text-gray-600">{taskTitle}</p>
                        {taskDescription && (
                          <p className="text-gray-500 text-sm mt-1">{taskDescription}</p>
                        )}
                        <span
                          className={`inline-block mt-2 px-2 py-0.5 text-xs rounded-full border ${renderStatusBadgeClasses(status)}`}
                        >
                          {status.charAt(0).toUpperCase() + status.slice(1)}
                        </span>
                      </div>
                    </div>

                    <div className="flex flex-wrap gap-3 mt-4 sm:mt-0">
                      {status === "pending" && (
                        <>
                          <button
                            onClick={() => handleAccept(request._id)}
                            className="px-4 py-2 text-sm font-medium text-green-700 bg-white border border-green-500 rounded-md hover:bg-green-50"
                          >
                            Accept
                          </button>
                          <button
                            onClick={() => handleReject(request._id)}
                            className="px-4 py-2 text-sm font-medium text-red-700 bg-white border border-red-500 rounded-md hover:bg-red-50"
                          >
                            Reject
                          </button>
                        </>
                      )}

                      {status === "accepted" && (
                        <>
                          <button
                            onClick={() => handlePending(request._id)}
                            className="px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-400 rounded-md hover:bg-gray-50"
                          >
                            Mark Pending
                          </button>
                          <button
                            onClick={() => handleReject(request._id)}
                            className="px-4 py-2 text-sm font-medium text-red-700 bg-white border border-red-500 rounded-md hover:bg-red-50"
                          >
                            Move to Rejected
                          </button>
                        </>
                      )}

                      {status === "rejected" && (
                        <>
                          <button
                            onClick={() => handlePending(request._id)}
                            className="px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-400 rounded-md hover:bg-gray-50"
                          >
                            Mark Pending
                          </button>
                          <button
                            onClick={() => handleAccept(request._id)}
                            className="px-4 py-2 text-sm font-medium text-green-700 bg-white border border-green-500 rounded-md hover:bg-green-50"
                          >
                            Move to Accepted
                          </button>
                        </>
                      )}

                      <Link
                        to={`/profile/${request.requester?._id || ""}`}
                        className="px-4 py-2 text-sm font-medium text-blue-700 bg-white border border-blue-500 rounded-md hover:bg-blue-50"
                      >
                        View Profile
                      </Link>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        ) : (
          <div className="text-center bg-white p-8 rounded-lg shadow-md border border-gray-200">
            <h2 className="text-xl font-semibold text-gray-700">No Requests</h2>
            <p className="text-gray-500 mt-2">Try a different filter.</p>
          </div>
        )}
      </div>
    </div>
  );
}
