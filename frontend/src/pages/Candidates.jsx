import { useEffect, useState } from "react";
import { FaPlus, FaEdit, FaTrash } from "react-icons/fa";

import api from "../api/axios";
import Layout from "../components/Layout";
import CandidateForm from "../components/CandidateForm";
import Modal from "../components/Modal";

function Candidates() {

    const [candidates, setCandidates] = useState([]);
    const [showModal, setShowModal] = useState(false);
    const [selectedCandidate, setSelectedCandidate] = useState(null);
    const [search, setSearch] = useState("");

    useEffect(() => {
        fetchCandidates();
    }, []);

    const fetchCandidates = async () => {
        try {
            const response = await api.get("candidates/");
            setCandidates(response.data.results);
        } catch (error) {
            console.error(error);
        }
    };

    const deleteCandidate = async (id) => {

        if (!window.confirm("Delete this candidate?"))
            return;

        try {

            await api.delete(`candidates/${id}/`);

            fetchCandidates();

        } catch (error) {

            console.error(error);

        }

    };

    const filteredCandidates = candidates.filter(candidate =>
        candidate.name.toLowerCase().includes(search.toLowerCase())
    );

    return (

        <Layout>

            <div className="flex justify-between items-center mb-6">

                <h1 className="text-3xl font-bold">
                    Candidates
                </h1>

                <button
                    onClick={() => {
                        setSelectedCandidate(null);
                        setShowModal(true);
                    }}
                    className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-5 py-2 rounded-lg"
                >
                    <FaPlus />

                    Add Candidate

                </button>

            </div>

            <input
                type="text"
                placeholder="Search candidate..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full md:w-80 border rounded-lg px-4 py-2 mb-5"
            />

            <div className="bg-white rounded-xl shadow overflow-hidden">

                <table className="w-full">

                    <thead className="bg-slate-100">

                        <tr>

                            <th className="p-4 text-left">Name</th>

                            <th className="p-4 text-left">Email</th>

                            <th className="p-4 text-left">Experience</th>

                            <th className="p-4 text-left">Skills</th>

                            <th className="p-4 text-center">Actions</th>

                        </tr>

                    </thead>

                    <tbody>

                        {filteredCandidates.map(candidate => (

                            <tr
                                key={candidate.id}
                                className="border-t hover:bg-slate-50"
                            >

                                <td className="p-4">
                                    {candidate.name}
                                </td>

                                <td className="p-4">
                                    {candidate.email}
                                </td>

                                <td className="p-4">
                                    {candidate.experience} Years
                                </td>

                                <td className="p-4">

                                    <div className="flex flex-wrap gap-2">

                                        {candidate.skills.map((skill, index) => (

                                            <span
                                                key={index}
                                                className="bg-blue-100 text-blue-700 px-2 py-1 rounded-full text-sm"
                                            >
                                                {skill}
                                            </span>

                                        ))}

                                    </div>

                                </td>

                                <td className="p-4">

                                    <div className="flex justify-center gap-5">

                                        <button
                                            onClick={() => {

                                                setSelectedCandidate(candidate);

                                                setShowModal(true);

                                            }}
                                            className="text-blue-600 hover:text-blue-800"
                                        >
                                            <FaEdit />
                                        </button>

                                        <button
                                            onClick={() => deleteCandidate(candidate.id)}
                                            className="text-red-600 hover:text-red-800"
                                        >
                                            <FaTrash />
                                        </button>

                                    </div>

                                </td>

                            </tr>

                        ))}

                    </tbody>

                </table>

            </div>

            {showModal && (

                <Modal
                    onClose={() => setShowModal(false)}
                >

                    <CandidateForm
                        candidate={selectedCandidate}
                        onSuccess={() => {

                            fetchCandidates();

                            setShowModal(false);

                        }}
                    />

                </Modal>

            )}

        </Layout>

    );

}

export default Candidates;