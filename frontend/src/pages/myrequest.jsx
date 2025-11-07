import React, { useEffect, useMemo, useState } from "react";
import Navbar from "../components/navbar";
import { useNavigate, useSearchParams, Link } from "react-router-dom";
import { FaUserCircle } from "react-icons/fa";

const API_BASE = "http://localhost:5000/api/requests";

const Myrequests = () => {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const [requests, setRequests] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const token = localStorage.getItem("token");

  useEffect(() => {
    const fetchRequests = async () => {
      try {
        const res = await fetch(`${API_BASE}/sent/all`, {
          headers: { Authorization: `Bearer ${token}` },
        });

        if (res.status === 401) {
          localStorage.removeItem("token");
          window.location.href = "/signin";
          return;
        }

        if (!res.ok) throw new Error("Failed to load sent requests");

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

  const statusFilter = (searchParams.get("status") || "").toLowerCase();
  const visibleRequests = useMemo(() => {
    const allowed = ["pending", "accepted", "rejected"];
    return allowed.includes(statusFilter)
      ? requests.filter(r => r.status === statusFilter)
      : requests;
  }, [requests, statusFilter]);

  const handleContact = ownerId => {
    const id = (ownerId ?? "").toString().trim();
    if (!id) return;
    navigate(`/profile?userId=${encodeURIComponent(id)}`);
  };

  const renderStatusBadgeClasses = status => {
    if (status === "accepted") return "bg-green-100 text-green-800 border-green-200";
    if (status === "rejected") return "bg-red-100 text-red-800 border-red-200";
    return "bg-yellow-100 text-yellow-800 border-yellow-200";
  };

  return (
    <div className="bg-indigo-100 min-h-screen min-w-full p-2">
      <Navbar />

      <div className="max-w-4xl mx-auto mt-4 md:mt-6">
        <div className="flex items-center justify-between mb-6">
          <h1 className="text-3xl font-bold text-gray-800">My Requests</h1>
          <Link
            to="/requests"
            className="px-4 py-2 text-sm font-medium text-purple-700 bg-white border border-purple-500 rounded-md hover:bg-purple-50 transition-colors"
          >
            Task Requests
          </Link>
        </div>

        <div className="flex gap-2 mb-4">
          <Link
            to="/myrequests"
            className={`px-3 py-1 rounded-md text-sm ${
              statusFilter === ""
                ? "bg-purple-600 text-white"
                : "bg-white text-gray-700 border border-gray-300 hover:bg-gray-50"
            }`}
          >
            All
          </Link>
          <Link
            to="/myrequests?status=pending"
            className={`px-3 py-1 rounded-md text-sm ${
              statusFilter === "pending"
                ? "bg-yellow-500 text-white"
                : "bg-white text-gray-700 border border-gray-300 hover:bg-gray-50"
            }`}
          >
            Pending
          </Link>
          <Link
            to="/myrequests?status=accepted"
            className={`px-3 py-1 rounded-md text-sm ${
              statusFilter === "accepted"
                ? "bg-green-600 text-white"
                : "bg-white text-gray-700 border border-gray-300 hover:bg-gray-50"
            }`}
          >
            Accepted
          </Link>
          <Link
            to="/myrequests?status=rejected"
            className={`px-3 py-1 rounded-md text-sm ${
              statusFilter === "rejected"
                ? "bg-red-600 text-white"
                : "bg-white text-gray-700 border border-gray-300 hover:bg-gray-50"
            }`}
          >
            Rejected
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
              const task = request.task || {};
              const ownerRaw = task.user_id;
              const ownerId = typeof ownerRaw === "string" ? ownerRaw : ownerRaw?._id;
              const ownerFirst = typeof ownerRaw === "object" ? ownerRaw?.firstName : undefined;
              const ownerLast = typeof ownerRaw === "object" ? ownerRaw?.lastName : undefined;
              const ownerRole = typeof ownerRaw === "object" ? ownerRaw?.role : undefined;
              const ownerName = [ownerFirst, ownerLast].filter(Boolean).join(" ") || "Task Owner";

              return (
                <div
                  key={request._id}
                  className="bg-white p-6 rounded-lg shadow-md border border-gray-200 transition-shadow hover:shadow-lg"
                >
                  <div className="flex flex-col sm:flex-row justify-between sm:items-center">
                    <div className="flex items-start gap-4">
                      <div className="w-12 h-12 rounded-full border border-gray-200 bg-indigo-50 flex items-center justify-center">
                        <FaUserCircle className="w-8 h-8 text-indigo-600" />
                      </div>
                      <div>
                        <h2 className="text-xl font-semibold text-gray-900">{task.title || "Task"}</h2>
                        <p className="text-sm text-indigo-600 font-medium">
                          {ownerName} • {ownerRole || "Owner"}
                        </p>
                        <p className="text-gray-600 mt-1">{task.description || "No description provided."}</p>
                        <span
                          className={`inline-block mt-2 px-2 py-0.5 text-xs rounded-full border ${renderStatusBadgeClasses(status)}`}
                        >
                          {status.charAt(0).toUpperCase() + status.slice(1)}
                        </span>
                      </div>
                    </div>
                    <div className="flex flex-wrap gap-3 mt-4 sm:mt-0">
                      {ownerId ? (
                        <Link
                          to={`/profile?userId=${encodeURIComponent(ownerId)}`}
                          className="px-4 py-2 text-sm font-medium text-blue-700 bg-white border border-blue-500 rounded-md hover:bg-blue-50"
                        >
                          Contact Owner
                        </Link>
                      ) : (
                        <button
                          type="button"
                          className="px-4 py-2 text-sm font-medium text-gray-400 bg-white border border-gray-300 rounded-md cursor-not-allowed"
                          disabled
                          title="Owner id not provided by server"
                        >
                          Contact Owner
                        </button>
                      )}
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
};

export default Myrequests;
