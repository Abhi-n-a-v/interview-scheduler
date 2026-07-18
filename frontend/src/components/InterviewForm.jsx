import { useState, useEffect } from "react";
import api from "../api/axios";
import toast from "react-hot-toast";

function InterviewForm({ interview, onSuccess }) {
    const [candidates, setCandidates] = useState([]);

    const [formData, setFormData] = useState({
        candidate: "",
        interviewer: "",
        interview_date: "",
        interview_time: "",
        interview_duration: "",
        status: "Scheduled",
        notes: "",
    });

    const [loading, setLoading] = useState(false);

    useEffect(() => {
        fetchCandidates();

        if (interview) {
            setFormData({
                candidate: interview.candidate,
                interviewer: interview.interviewer,
                interview_date: interview.interview_date,
                interview_time: interview.interview_time,
                interview_duration: interview.interview_duration,
                status: interview.status,
                notes: interview.notes,
            });
        }
    }, [interview]);

    const fetchCandidates = async () => {
        try {
            const response = await api.get("candidates/");
            setCandidates(response.data.results);
        }
        catch (error) {
            console.error(error);
        }
    };

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value,
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        setLoading(true)

        try {
            if (interview) {
                await api.put(
                    `interviews/${interview.id}/`,
                    formData
                );
            } else {
                await api.post(
                    "interviews/",
                    formData
                );
            }

            toast.success(
                interview ? "Interview updated successfully !" : "Interview scheduled successfully"
            );
            onSuccess();
        }
        catch (error) {
            console.error(error);

            const data = error.response?.data;

            const message =
                data?.non_field_errors?.[0] ||
                data?.candidate?.[0] ||
                data?.interviewer?.[0] ||
                data?.interview_date?.[0] ||
                data?.interview_duration?.[0] ||
                data?.status?.[0] ||
                "Unable to save interview.";

            toast.error(message);
        } finally {
            setLoading(false);
        }

    };

   

    return (
        <form
            onSubmit={handleSubmit}
            className="space-y-5"
        >
            <div>
                <h2 className="text-2xl font-bold text-gray-800">
                    {interview ? "Edit Interview" : "Schedule Interview"}

                </h2>

                <p className="text-gray-500 mt-1">
                    Fill in the Interview details below

                </p>

            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">

                <div>


                    <div className="md:col-span-2">
                        <label className="block text-sm font-medium text-gray-700 mb-2">

                            Candidate

                        </label>
                        <select
                            name="candidate"
                            value={formData.candidate}
                            onChange={handleChange}
                            className="w-full border rounded-lg p-3"
                            required
                        >
                            <option value="">
                                Select Candidate
                            </option>

                            {candidates.map(candidate => (
                                <option
                                    key={candidate.id}
                                    value={candidate.id}
                                >
                                    {candidate.name}
                                </option>
                            ))}

                        </select>

                    </div>

                </div>

                <div>
                    <label>
                        Interviewer
                    </label>
                    <input
                        type="text"
                        name="interviewer"
                        placeholder=" Enter Interviewer name"
                        value={formData.interviewer}
                        onChange={handleChange}
                        className="w-full border border-gray-300 rounded-lg px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-blue-500"
                        required
                    />
                </div>

                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                        Interview Date
                    </label>


                    <input
                        type="date"
                        name="interview_date"
                        value={formData.interview_date}
                        onChange={handleChange}
                        min={new Date().toISOString().split("T")[0]}
                        className="w-full border border-gray-300 rounded-lg px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-blue-500"
                        required
                    />
                </div>

                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                        Interview Time
                    </label>

                    <input
                        type="time"
                        name="interview_time"
                        value={formData.interview_time}
                        onChange={handleChange}
                        className="w-full border border-gray-300 rounded-lg px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-blue-500"
                        required
                    />
                </div>

                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                        Duration(minutes)
                    </label>

                    <input
                        type="number"
                        name="interview_duration"
                        placeholder="Duration (minutes)"
                        value={formData.interview_duration}
                        onChange={handleChange}
                        className="w-full border border-gray-300 rounded-lg px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-blue-500"
                        required
                    />
                </div>

                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                        Status
                    </label>
                    <select
                        name="status"
                        value={formData.status}
                        onChange={handleChange}
                        className="w-full border border-gray-300 rounded-lg px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-blue-500">
                        <option>Scheduled</option>
                        <option>Completed</option>
                        <option>Cancelled</option>

                    </select>

                </div>

                <div className="md:col-span-2">

                    <label className="block text-sm font-medium text-gray-700 mb-2">
                        Notes
                    </label>

                    <textarea
                        name="notes"
                        placeholder="Additional notes(optional)"
                        rows="3"
                        value={formData.notes}
                        onChange={handleChange}
                        className="w-full border border-gray-300 rounded-lg px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />

                </div>

            </div>

            <div className="md:col-span-2 flex justify-end pt-2">
                <button
                    type="submit"
                    disabled={loading}
                    className={`px-6 py-2.5 rounded-lg text-white font-medium transition ${loading
                            ? "bg-gray-400 cursor-not-allowed"
                            : "bg-blue-600 hover:bg-blue-700"
                        }`}
                >
                    {loading
                        ? "saving..."
                        : interview
                            ? "update Interview"
                            : "Schedule Interview"

                    }

                </button>

            </div>



        </form>
    )
}

export default InterviewForm;