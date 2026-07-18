import { useEffect, useState } from "react";
import { FaPlus, FaEdit, FaTrash, FaHistory } from "react-icons/fa";

import api from "../api/axios";
import Layout from "../components/Layout";
import Modal from "../components/Modal";
import InterviewForm from "../components/InterviewForm";
import ConfirmModal from "../components/ConfirmModal";
import toast from "react-hot-toast";

function Interviews() {
    const [interviews, setInterviews] = useState([]);
    const [showModal, setShowModal] = useState(false);
    const [selectedInterview, setSelectedInterview] = useState(null);
    const [statusFilter, setStatusFilter] = useState("");
    const [showHistory, setShowHistory] = useState(false);
    const [history, setHistory] = useState([]);
    const [showDeleteModal, setShowDeleteModal] = useState(false);
    const [interviewToDelete, setInterviewToDelete] = useState(null);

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

    const deleteInterview = async () => {


        try {
            await api.delete(`interviews/${interviewToDelete}/`);
            toast.success("Interview deleted successully!");
            fetchInterviews();
        }
        catch (error) {
            console.error(error);

            toast.error("Failed to delete interview.");

        }

        setShowDeleteModal(false);
        setInterviewToDelete(null);
    };

    const updateStatus = async (id, status) => {
        try {
            await api.patch(`interviews/${id}/status/`, {
                status,
            });
            toast.success("status updated successfully!");
            fetchInterviews();
        } catch (error) {
            console.error(error);

            const message =
                error.response?.data?.status?.[0] ||
                error.response?.data?.non_field_errors?.[0] ||
                "Unable to update status.";

            toast.error(message);
        }
    }

    return (
        <Layout>

            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-8">

                <div>
                    <h1 className="text-3xl font-bold text-gray-800">
                        Interviews
                    </h1>
                    <p className="text-gray-500 mt-1">

                        Schedule and manage Candidate interviews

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
                                        {new Date(interview.interview_date).toLocaleDateString("en-IN", {
                                            day: "numeric",
                                            month: "short",
                                            year: "numeric",
                                        })}
                                    </td>

                                    <td className="px-6 py-4 text-gray-700">
                                        {new Date(`1970-01-01T${interview.interview_time}`).toLocaleTimeString("en-IN", {
                                            hour: "numeric",
                                            minute: "2-digit",
                                            hour12: true,
                                        })}
                                    </td>

                                    <td className="px-6 py-4 ">
                                        <select
                                            value={interview.status}
                                            disabled={
                                                interview.status === "Completed" ||
                                                interview.status === "Cancelled"
                                            }
                                            onChange={(e) =>
                                                updateStatus(interview.id, e.target.value)
                                            }
                                            className={`px-3 py-1 rounded-full text-xs font-semibold border-none outline-none cursor-pointer ${interview.status === "Scheduled"
                                                ? "bg-yellow-100 text-yellow-700"
                                                : interview.status === "Completed"
                                                    ? "bg-green-100 text-green-700"
                                                    : "bg-red-100 text-red-700"
                                                }`}
                                        >

                                            <option value="Scheduled">Scheduled</option>
                                            <option value="Completed">Completed</option>
                                            <option value="Cancelled">Cancelled</option>
                                        </select>


                                    </td>

                                    <td className="px-6 py-4 text-gray-700">
                                        <div className="flex justify-center gap-4">
                                            <button
                                                onClick={() => {
                                                    setSelectedInterview(interview);
                                                    setShowModal(true);
                                                }}
                                                className="text-blue-600"
                                            >
                                                <FaEdit />
                                            </button>

                                            <button
                                                onClick={() => {
                                                    setInterviewToDelete(interview.id);
                                                    setShowDeleteModal(true);
                                                }}
                                                className="p-2 rounded-lg bg-red-50 text-red-600 hover:bg-red-100 transition"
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

                

                    <div className="border-l-4 border-yellow-400 bg-yellow-50 rounded-lg p-4 mb-4">

                        <div className="flex justify-between items-center">

                            <span className="px-3 py-1 rounded-full bg-yellow-100 text-yellow-700 text-xs font-semibold">
                                Scheduled
                            </span>

                            <span className="text-sm text-gray-500">
                                {new Date(selectedInterview?.interview_date).toLocaleDateString("en-IN", {
                                    day: "numeric",
                                    month: "short",
                                    year: "numeric",
                                })}
                            </span>

                        </div>

                        <p className="text-sm text-gray-600 mt-3">

                            <strong>Scheduled for:</strong>{" "}

                            {new Date(selectedInterview?.interview_date).toLocaleDateString("en-IN", {
                                day: "numeric",
                                month: "short",
                                year: "numeric",
                            })}{" "}
                            at{" "}
                            {new Date(`1970-01-01T${selectedInterview?.interview_time}`).toLocaleTimeString(
                                "en-IN",
                                {
                                    hour: "numeric",
                                    minute: "2-digit",
                                    hour12: true,
                                }
                            )}

                        </p>

                    </div>

                  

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
                                            {new Date(log.changed_at).toLocaleDateString("en-IN",{
                                                day:"numeric",
                                                month:"short",
                                                year:"numeric",
                                            })}
                                        </span>

                                    </div>

                                    <p className="text-sm text-gray-600 mt-3">

                                        <strong>{log.new_status} at:</strong>{" "}

                                        {new Date(log.changed_at).toLocaleString("en-IN",{
                                            day:"numeric",
                                            month:"short",
                                            year:"numeric",
                                            hour:"numeric",
                                            minute:"2-digit",
                                            hour12:true,
                                        })}

                                    </p>

                                </div>

                            ))}

                        </div>

                    )}

                </Modal>
            )}

            {showDeleteModal && (
                <ConfirmModal
                    title="Delete interview"
                    message="Are you sure you want to delete this interview? This action cannot be undone."
                    onConfirm={deleteInterview}
                    onCancel={() => {
                        setShowDeleteModal(false);
                        setInterviewToDelete(null);
                    }}
                />
            )}

        </Layout>
    );
}

export default Interviews;