import { useEffect, useState } from "react";
import Layout from "../components/Layout";
import StatCard from "../components/StatCard";
import api from "../api/axios";

function Dashboard() {

    const [dashboard, setDashboard] = useState(null);

    useEffect(() => {
        fetchDashboard();
    }, []);

    const fetchDashboard = async () => {
        try {
            const response = await api.get("dashboard/");
            console.log(response.data); // Keep this for now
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

            <h1 className="text-3xl font-bold mb-6">
                Dashboard
            </h1>

            <div className="grid grid-cols-5 gap-5">

                <StatCard
                    title="Candidates"
                    value={dashboard.total_candidates}
                />

                <StatCard
                    title="Interviews"
                    value={dashboard.total_interviews}
                />

                <StatCard
                    title="Upcoming"
                    value={dashboard.upcoming_interviews}
                />

                <StatCard
                    title="Completed"
                    value={dashboard.completed_interviews}
                />

                <StatCard
                    title="Cancelled"
                    value={dashboard.cancelled_interviews}
                />

            </div>

            <div className="bg-white rounded-xl shadow mt-8">

                <div className="p-5 border-b">
                    <h2 className="text-xl font-bold">
                        Upcoming Interviews
                    </h2>
                </div>

                <table className="w-full">

                    <thead className="bg-slate-100">

                        <tr>
                            <th className="p-4 text-left">Candidate</th>
                            <th className="p-4 text-left">Interviewer</th>
                            <th className="p-4 text-left">Date</th>
                            <th className="p-4 text-left">Time</th>
                            <th className="p-4 text-left">Status</th>
                        </tr>

                    </thead>

                    <tbody>

                        {upcomingInterviews.length === 0 ? (

                            <tr>
                                <td
                                    colSpan="5"
                                    className="text-center p-6 text-gray-500"
                                >
                                    No upcoming interviews.
                                </td>
                            </tr>

                        ) : (

                            upcomingInterviews.map((interview) => (

                                <tr
                                    key={interview.id}
                                    className="border-t"
                                >

                                    <td className="p-4">
                                        {interview.candidate}
                                    </td>

                                    <td className="p-4">
                                        {interview.interviewer}
                                    </td>

                                    <td className="p-4">
                                        {interview.date}
                                    </td>

                                    <td className="p-4">
                                        {interview.time}
                                    </td>

                                    <td className="p-4">
                                        <span className="bg-yellow-100 text-yellow-700 px-3 py-1 rounded-full">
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