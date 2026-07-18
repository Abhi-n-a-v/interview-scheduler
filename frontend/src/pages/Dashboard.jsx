import { useEffect, useState } from "react";
import Layout from "../components/Layout";
import StatCard from "../components/StatCard";
import api from "../api/axios";

import {
    FaUsers,
    FaCalendarAlt,
    FaClock,
    FaCheckCircle,
    FaTimesCircle,
    FaBell,
    FaTrash
} from "react-icons/fa";

function Dashboard() {
    const [dashboard, setDashboard] = useState(null);
    const [notifications, setNotifications] = useState([]);
    const [showNotifications, setShowNotifications] = useState(false);
    const [notificationCount, setNotificationCount] = useState(0);
    const fetchDashboard = async () => {
        try {
            const response = await api.get("dashboard/");
            setDashboard(response.data);

        } catch (error) {
            console.error(error);
        }
    };

    const fetchNotifications = async () => {
        try {
            const response = await api.get("/notifications/");



            setNotifications(response.data.results || []);
            setNotificationCount(response.data.count);
        } catch (error) {
            console.error(error);
        }
    };

    const deleteNotification = async (id) => {
        try {
            await api.delete(`/notifications/${id}/`);
            fetchNotifications();
        } catch (error) {
            console.error(error);
        }
    }

    useEffect(() => {
        fetchDashboard();
        fetchNotifications();

        const interval = setInterval(() => {
            fetchNotifications();
        }, 5000);

        return () => clearInterval(interval);
    }, []);

    if (!dashboard) {
        return (
            <Layout>
                <h1 className="text-2xl font-bold">Loading...</h1>
            </Layout>
        );
    }

    const upcomingInterviews = dashboard.upcoming_interview_list || [];

    return (
        <Layout>
            {/* Header */}
            <div className="mb-8 flex justify-between items-center">
                <div>
                    <h1 className="text-3xl font-bold text-gray-800">
                        Dashboard
                    </h1>

                    <p className="text-gray-500 mt-1">
                        Overview of Candidates and Interview Schedules.
                    </p>
                </div>


                <div className="relative">
                    <button
                        onClick={() =>
                            setShowNotifications(!showNotifications)
                        }
                        className="relative p-2 rounded-full hover:bg-gray-100 transition"
                    >
                        <FaBell className="text-2xl text-gray-700" />

                        {notificationCount > 0 && (
                            <span
                                className="absolute -top-2 -right-2
                                bg-red-500 text-white rounded-full
                                w-5 h-5 flex items-center justify-center
                                text-xs"
                            >
                                {notificationCount}
                            </span>
                        )}
                    </button>

                    {showNotifications && (
                        <div
                            className="absolute right-0 mt-3 w-96
                            bg-white rounded-xl shadow-xl border z-50"
                        >
                            <div className="p-4 border-b">
                                <h2 className="font-bold text-lg">
                                    Notifications
                                </h2>
                            </div>

                            <div className="max-h-96 overflow-y-auto">
                                {notifications.length === 0 ? (
                                    <div className="p-4 text-gray-500">
                                        No notifications
                                    </div>
                                ) : (

                                    notifications
                                        .slice(0, 5)
                                        .map((notification) => (
                                            <div
                                                key={notification.id}
                                                className="p-4 border-b hover:bg-gray-50"
                                            >
                                                <div className="flex justify-between items-start gap-4">
                                                    <div className="flex-1">
                                                        <p className="font-medium">{notification.message}</p>

                                                        <span className="text-xs text-gray-500">
                                                            {new Date(notification.sent_at).toLocaleDateString("en-IN", {
                                                                day: "numeric",
                                                                month: "short",
                                                                year: "numeric",
                                                            })}{" "}
                                                            •{" "}
                                                            {new Date(notification.sent_at).toLocaleTimeString("en-IN", {
                                                                hour: "numeric",
                                                                minute: "2-digit",
                                                                hour12: true,
                                                            })}
                                                        </span>

                                                        <span
                                                            className={`inline-block mt-2 px-2 py-1 rounded-full text-xs ${notification.status === "SUCCESS"
                                                                ? "bg-green-100 text-green-700"
                                                                : "bg-red-100 text-red-700"
                                                                }`}
                                                        >
                                                            {notification.status}
                                                        </span>
                                                    </div>

                                                    <button
                                                        onClick={() => deleteNotification(notification.id)}
                                                        className="flex-shrink-0 bg-red-500 text-white px-2 py-1 rounded"
                                                    >
                                                        Delete
                                                    </button>
                                                </div>
                                            </div>
                                        ))
                                )}
                            </div>
                        </div>
                    )}
                </div>
            </div>


            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-5 gap-6">
                <StatCard
                    title="Candidates"
                    value={dashboard.total_candidates}
                    icon={<FaUsers />}
                />

                <StatCard
                    title="Interviews"
                    value={dashboard.total_interviews}
                    icon={<FaCalendarAlt />}
                />

                <StatCard
                    title="Upcoming"
                    value={dashboard.upcoming_interviews}
                    icon={<FaClock />}
                />

                <StatCard
                    title="Completed"
                    value={dashboard.completed_interviews}
                    icon={<FaCheckCircle />}
                />

                <StatCard
                    title="Cancelled"
                    value={dashboard.cancelled_interviews}
                    icon={<FaTimesCircle />}
                />
            </div>

            {/* Upcoming Interviews */}
            <div className="bg-white rounded-xl border border-gray-200 shadow-sm mt-8 overflow-hidden">
                <div className="p-5 border-b">
                    <h2 className="text-xl font-bold">
                        Upcoming Interviews
                    </h2>
                </div>

                <table className="w-full">
                    <thead className="bg-gray-50">
                        <tr>
                            <th className="px-6 py-4 text-left text-sm font-semibold text-gray-600">
                                Candidate
                            </th>
                            <th className="px-6 py-4 text-left text-sm font-semibold text-gray-600">
                                Interviewer
                            </th>
                            <th className="px-6 py-4 text-left text-sm font-semibold text-gray-600">
                                Date
                            </th>
                            <th className="px-6 py-4 text-left text-sm font-semibold text-gray-600">
                                Time
                            </th>
                            <th className="px-6 py-4 text-left text-sm font-semibold text-gray-600">
                                Status
                            </th>
                        </tr>
                    </thead>

                    <tbody>
                        {upcomingInterviews.length === 0 ? (
                            <tr>
                                <td
                                    colSpan="5"
                                    className="text-center p-6 text-gray-500"
                                >
                                    No upcoming interviews scheduled
                                </td>
                            </tr>
                        ) : (
                            upcomingInterviews.map((interview) => (
                                <tr
                                    key={interview.id}
                                    className="border-t hover:bg-gray-50 transition"
                                >
                                    <td className="px-6 py-4 text-gray-700">
                                        {interview.candidate}
                                    </td>

                                    <td className="px-6 py-4 text-gray-700">
                                        {interview.interviewer}
                                    </td>

                                    <td className="px-6 py-4 text-gray-700">
                                        {new Date(interview.date).toLocaleDateString("en-IN", {
                                            day: "numeric",
                                            month: "short",
                                            year: "numeric",
                                        })}
                                    </td>

                                    <td className="px-6 py-4 text-gray-700">
                                        {new Date(`1970-01-01T${interview.time}`).toLocaleTimeString("en-IN", {
                                            hour: "numeric",
                                            minute: "2-digit",
                                            hour12: true,
                                        })}
                                    </td>

                                    <td className="px-6 py-4 text-gray-700">
                                        <span
                                            className={`px-3 py-1 rounded-full text-xs font-semibold ${interview.status ===
                                                "Scheduled"
                                                ? "bg-yellow-100 text-yellow-700"
                                                : interview.status ===
                                                    "Completed"
                                                    ? "bg-green-100 text-green-700"
                                                    : "bg-red-100 text-red-700"
                                                }`}
                                        >
                                            {interview.status}
                                        </span>
                                    </td>
                                </tr>
                            ))
                        )}
                    </tbody>
                </table>
            </div>
        </Layout>
    );
}

export default Dashboard;