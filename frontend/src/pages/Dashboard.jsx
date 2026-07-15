import { useEffect, useState } from "react";
import Layout from "../components/Layout";
import StatCard from "../components/StatCard";
import api from "../api/axios";

import{
    FaUsers,
    FaCalendarAlt,
    FaClock,
    FaCheckCircle,
    FaTimesCircle,
} from "react-icons/fa"

function Dashboard() {

    const [dashboard, setDashboard] = useState(null);

    useEffect(() => {
        fetchDashboard();
    }, []);

    const fetchDashboard = async () => {
        try {
            const response = await api.get("dashboard/");
            setDashboard(response.data);
        } catch (error) {
            console.error(error);
        }
    };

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

            <div className="mb-8">
                <h1 className="text-3xl font-bold text-gray-800">
                    Dashboard
                </h1>

                <p className="text-gray-500 mt-1">
                    Overview of Candidates and Interview Schedules.

                </p>

            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-5 gap-6">

                <StatCard
                    title="Candidates"
                    value={dashboard.total_candidates}
                    icon={<FaUsers/>}
                />

                <StatCard
                    title="Interviews"
                    value={dashboard.total_interviews}
                    icon={<FaCalendarAlt/>}
                />

                <StatCard
                    title="Upcoming"
                    value={dashboard.upcoming_interviews}
                    icon={<FaClock/>}
                />

                <StatCard
                    title="Completed"
                    value={dashboard.completed_interviews}
                    icon={<FaCheckCircle/>}
                />

                <StatCard
                    title="Cancelled"
                    value={dashboard.cancelled_interviews}
                    icon={<FaTimesCircle/>}
                />

            </div>

            <div className="bg-white rounded-xl border border-gray-200 shadow-sm mt-8 overflow-hidden">

                <div className="p-5 border-b">
                    <h2 className="text-xl font-bold">
                        Upcoming Interviews
                    </h2>
                </div>

                <table className="w-full">

                    <thead className="bg-gray-50">

                        <tr>
                            <th className="px-6 py-4 text-left text-sm font-semibold text-gray-600">Candidate</th>
                            <th className="px-6 py-4 text-left text-sm font-semibold text-gray-600">Interviewer</th>
                            <th className="px-6 py-4 text-left text-sm font-semibold text-gray-600">Date</th>
                            <th className="px-6 py-4 text-left text-sm font-semibold text-gray-600">Time</th>
                            <th className="px-6 py-4 text-left text-sm font-semibold text-gray-600">Status</th>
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
                                        {interview.date}
                                    </td>

                                    <td className="px-6 py-4 text-gray-700">
                                        {interview.time}
                                    </td>

                                    <td className="px-6 py-4 text-gray-700">
                                        <span
                                            className={`px-3 py-1 rounded-full text-xs font-semibold ${
                                                interview.status === "Scheduled"
                                                ? "bg-yellow-100 text-yellow-700"
                                                :interview.status ==="Completed"
                                                ? "bg-green-100 text-green-700"
                                                :"bg-red-100 text-red-700"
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