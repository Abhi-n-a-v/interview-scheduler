import { useEffect, useState } from "react";
import { FaPlus, FaEdit, FaTrash, FaHistory } from "react-icons/fa";

import api from "../api/axios";
import Layout from "../components/Layout";
import Modal from "../components/Modal";
import InterviewForm from "../components/InterviewForm";


function Interviews() {
    const [interviews, setInterviews] = useState([]);
    const [showModal, setShowModal] = useState(false);
    const [selectedInterview, setSelectedInterview] = useState(null);
    const [statusFilter, setStatusFilter] = useState("");
    const [showHistory, setShowHistory] = useState(false);
    const [history, setHistory] = useState([]);

    useEffect(() => {
        fetchInterviews();
    }, [statusFilter]);

    const fetchInterviews = async () => {
        try {
            const params = new URLSearchParams();

            if (statusFilter) {
                params.append("status", statusFilter);
            }
            const response = await api.get(
                `interviews/?${params.toString()}`
            )
            setInterviews(response.data.results);
        }
        catch (error) {
            console.error(error);
        }
    };

    const fetchHistory = async (id) => {

        console.log("Fetching history for interview:", id)
        try {
            const response = await api.get(
                `interviews/${id}/audit/`
            );
            console.log(response.data);
            setHistory(response.data);
            setShowHistory(true);

        }
        catch (error) {
            console.error(error);
        }
    }

    const deleteInterview = async (id) => {
        if (!window.confirm("delete this interview?"))
            return;

        try {
            await api.delete(`interviews/${id}/`);
            fetchInterviews();
        }
        catch (error) {
            console.error(error);

        }
    };

    return (
        <Layout>

            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-8">

                <div>
                    <h1 className="text-3xl font-bold text-gray-800">
                        Interviews
                    </h1>
                    <p className="text-gray-500 mt-1">

                        Schedule anf manage Candidate interviews

                    </p>

                </div>

                <button
                    onClick={() => {
                        setSelectedInterview(null);
                        setShowModal(true);
                    }}
                    className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-5 py-2.5 rounded-lg font-medium transition "
                >
                    <FaPlus />
                    Schedule Interview
                </button>

            </div>

            <div className="flex justify-end mb-6">

                <select
                    value={statusFilter}
                    onChange={(e) => setStatusFilter(e.target.value)}
                    className="border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                    <option value="">All  status</option>
                    <option value="Scheduled">Scheduled</option>
                    <option value="Completed">Completed</option>
                    <option value="Cancelled">Cancelled</option>

                </select>

            </div>

            <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden">

                <table className="min-w-full">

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

                            <th className="px-6 py-4 text-left text-sm font-semibold text-gray-600">
                                Actions
                            </th>


                        </tr>

                    </thead>

                    <tbody>
                        {interviews.length === 0 ? (
                            <tr>
                                <td
                                    colSpan="6"
                                    className="text-center py-10 text-gray-500"
                                >
                                    No interviews Scheduled
                                </td>

                            </tr>
                        ) : (
                            interviews.map(interview => (
                                <tr
                                    key={interview.id}
                                    className="border-t hover:bg-gray-50 transition"
                                >
                                    <td className="px-6 py-4 text-gray-700">
                                        {interview.candidate_details?.name}
                                    </td>

                                    <td className="px-6 py-4 text-gray-700">
                                        {interview.interviewer}
                                    </td>

                                    <td className="px-6 py-4 text-gray-700">
                                        {interview.interview_date}
                                    </td>

                                    <td className="px-6 py-4 text-gray-700">
                                        {interview.interview_time}
                                    </td>

                                    <td className="px-6 py-4 ">
                                        <span
                                            className={`px-3 py-1 rounded-full text-xs font-semibold ${interview.status === "Scheduled"
                                                ? "bg-yellow-100 text-yellow-700"
                                                : interview.status === "Completed"
                                                    ? "bg-green-100 text-green-700"
                                                    : "bg-red-100 text-red-700"

                                                }`}
                                        >
                                            {interview.status}
                                        </span>


                                    </td>

                                    <td className="px-6 py-4 text-gray-700">
                                        <div className="flex justify-center gap-4">
                                            <button
                                                onClick={() => {
                                                    setSelectedInterview(interview);
                                                    setShowModal(true);
                                                }}
                                                className="text-blue=600"
                                            >
                                                <FaEdit />
                                            </button>

                                            <button
                                                onClick={() => deleteInterview(interview.id)}
                                                className="text-red-600"
                                            >
                                                <FaTrash />

                                            </button>

                                            <button
                                                onClick={() => {
                                                    setSelectedInterview(interview);
                                                    fetchHistory(interview.id);
                                                }}
                                                className="p-2 rounded-lg bg-gray-100 text-gray-700 hover:bg-gray-200 transition"
                                            >
                                                <FaHistory />
                                            </button>

                                        </div>

                                    </td>



                                </tr>
                            ))
                        )}


                    </tbody>

                </table>

            </div>

            {showModal && (
                <Modal
                    onClose={() => setShowModal(false)}
                >
                    <InterviewForm
                        interview={selectedInterview}
                        onSuccess={() => {
                            fetchInterviews();
                            setShowModal(false);

                        }}
                    />

                </Modal>
            )}
            {showHistory && (
                <Modal onClose={() => setShowHistory(false)}>

                    <h2 className="text-2xl font-bold text-gray-800">
                        {selectedInterview?.candidate_details?.name}
                    </h2>

                    <p className="text-gray-500 mb-6">
                        Interview Timeline
                    </p>

                    {/* Scheduled Event */}

                    <div className="border-l-4 border-yellow-400 bg-yellow-50 rounded-lg p-4 mb-4">

                        <div className="flex justify-between items-center">

                            <span className="px-3 py-1 rounded-full bg-yellow-100 text-yellow-700 text-xs font-semibold">
                                Scheduled
                            </span>

                            <span className="text-sm text-gray-500">
                                {selectedInterview?.interview_date}
                            </span>

                        </div>

                        <p className="text-sm text-gray-600 mt-3">

                            <strong>Scheduled for:</strong>{" "}

                            {selectedInterview?.interview_date}{" "}
                            at{" "}
                            {selectedInterview?.interview_time}

                        </p>

                    </div>

                    {/* Audit History */}

                    {history.length === 0 ? (

                        <div className="text-center py-6 text-gray-500">
                            This interview has not changed status yet.
                        </div>

                    ) : (

                        <div className="space-y-4">

                            {history.map((log) => (

                                <div
                                    key={log.id}
                                    className={`border-l-4 rounded-lg p-4 ${log.new_status === "Completed"
                                            ? "border-green-500 bg-green-50"
                                            : "border-red-500 bg-red-50"
                                        }`}
                                >

                                    <div className="flex justify-between items-center">

                                        <div className="flex items-center gap-3">

                                            <span
                                                className={`px-3 py-1 rounded-full text-xs font-semibold ${log.new_status === "Completed"
                                                        ? "bg-green-100 text-green-700"
                                                        : "bg-red-100 text-red-700"
                                                    }`}
                                            >
                                                {log.new_status}
                                            </span>

                                            <span className="text-gray-500">
                                                from {log.old_status}
                                            </span>

                                        </div>

                                        <span className="text-sm text-gray-500">
                                            {new Date(log.changed_at).toLocaleDateString()}
                                        </span>

                                    </div>

                                    <p className="text-sm text-gray-600 mt-3">

                                        <strong>{log.new_status} at:</strong>{" "}

                                        {new Date(log.changed_at).toLocaleString()}

                                    </p>

                                </div>

                            ))}

                        </div>

                    )}

                </Modal>
            )}

        </Layout>
    );
}

export default Interviews;