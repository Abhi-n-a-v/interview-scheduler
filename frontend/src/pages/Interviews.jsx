import { useEffect, useState } from "react";
import { FaPlus, FaEdit, FaTrash } from "react-icons/fa";

import api from "../api/axios";
import Layout from "../components/Layout";
import Modal from "../components/Modal";
import InterviewForm from "../components/InterviewForm";

function Interviews() {
    const [interviews, setInterviews] = useState([]);
    const [showModal, setShowModal] = useState(false);
    const [selectedInterview, setSelectedInterview] = useState(null);

    useEffect(() => {
        fetchInterviews();
    }, []);

    const fetchInterviews = async () => {
        try {
            const response = await api.get("interviews/");
            setInterviews(response.data.results);
        }
        catch (error) {
            console.error(error);
        }
    };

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

            <div className="flex justify-between items-center mb-6">

                <h1 className="text-3xl font-bold">
                    Interviews
                </h1>

                <button
                    onClick={() => {
                        setSelectedInterview(null);
                        setShowModal(true);
                    }}
                    className="flex items-center gap-2 bg-blue-600 text-white px-5 py-2 rounded-lg "
                >
                    <FaPlus />
                    Schedule Interview
                </button>

            </div>

            <div className="bg-white rounded-xl shadow overflow-hidden">

                <table className="w-full">

                    <thead className="bg-slate-100">

                        <tr>
                            <th className="p-4 text-left">
                                Candidate
                            </th>

                            <th className="p-4 text-left">
                                Interviewer
                            </th>

                            <th className="p-4 text-left">
                                Date
                            </th>

                            <th className="p-4 text-left">
                                Time
                            </th>

                            <th className="p-4 text-left">
                                Status
                            </th>

                            <th className="p-4 text-left">
                                ACtions
                            </th>


                        </tr>

                    </thead>

                    <tbody>
                        {interviews.map(interview => (
                            <tr
                                key={interview.id}
                                className="border-t"
                            >
                                <td className="p-4">
                                    {interview.candidate_details?.name}
                                </td>

                                <td className="p-4">
                                    {interview.interviewer}
                                </td>

                                <td className="p-4">
                                    {interview.interview_date}
                                </td>

                                <td className="p-4">
                                    {interview.interview_time}
                                </td>

                                <td className="p-4">
                                    {interview.status}
                                </td>

                                <td className="p-4">
                                    <div className="flex justify-center gap-4">
                                        <button
                                            onClick={()=>{
                                                setSelectedInterview(interview);
                                                setShowModal(true);
                                            }}
                                            className="text-blue=600"
                                        >
                                            <FaEdit/>
                                        </button>

                                        <button
                                            onClick={()=>deleteInterview(interview.id)}
                                            className="text-red-600"
                                        >
                                            <FaTrash/>

                                        </button>

                                    </div>

                                </td>



                            </tr>
                        ))}

                    </tbody>

                </table>

            </div>

            {showModal &&(
                <Modal
                    onClose={()=>setShowModal(false)}
                >
                    <InterviewForm
                        interview={selectedInterview}
                        onSuccess={()=>{
                            fetchInterviews();
                            setShowModal(false);

                        }}
                    />

                </Modal>
            )}

        </Layout>
    );
}

export default Interviews;