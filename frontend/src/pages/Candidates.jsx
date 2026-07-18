import { useEffect, useState } from "react";
import { FaPlus, FaEdit, FaTrash } from "react-icons/fa";

import api from "../api/axios";
import Layout from "../components/Layout";
import CandidateForm from "../components/CandidateForm";
import Modal from "../components/Modal";
import ConfirmModal from "../components/ConfirmModal";
import toast from "react-hot-toast";

function Candidates() {

    const [candidates, setCandidates] = useState([]);
    const [showModal, setShowModal] = useState(false);
    const [selectedCandidate, setSelectedCandidate] = useState(null);
    const [search, setSearch] = useState("");
    const [skill, setSkill] = useState("");
    const [skills, setSkills] = useState([])
    const [experience, setExperience] = useState("");
    const [showDeleteModal, setShowDeleteModal] = useState(false);
    const [candidateToDelete, setCandidateToDelete] = useState(null);

    const fetchSkills = async () => {
        try {
            const response = await api.get("candidates/skills/");
            setSkills(response.data);
        }
        catch (error) {
            console.error(error);
        }
    };



    useEffect(() => {
        fetchCandidates();
    }, [skill, experience]);

    useEffect(() => {
        fetchSkills();
    }, []);

    const fetchCandidates = async () => {
        try {
            let url = "candidates/?";

            if (skill) {
                url += `skill=${skill}&`;
            }

            if (experience) {
                url += `experience_gt=${experience}&`;
            }
            const response = await api.get(url);

            setCandidates(response.data.results);
        } catch (error) {
            console.error(error);
        }
    };

    const deleteCandidate = async (id) => {

        try {
            await api.delete(`candidates/${candidateToDelete}/`);

            toast.success("candidate deleted successfully!");

            fetchCandidates();

        } catch (error) {
            console.error(error);

            toast.error("Failed to delete candidate.");
        }

        setShowDeleteModal(false);

    };

    const filteredCandidates = candidates.filter(candidate =>
        candidate.name.toLowerCase().includes(search.toLowerCase())
    );

    return (

        <Layout>

            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-8">

                <div>
                    <h1 className="text-3xl font-bold text-gray-800">
                        Candidates
                    </h1>

                    <p className="text-gray-500 mt-1">
                        Manage candidate profiles and information.

                    </p>

                </div>

                <button
                    onClick={() => {
                        setSelectedCandidate(null);
                        setShowModal(true);
                    }}
                    className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-5 py-2.5 rounded-lg font-medium transition"
                >
                    <FaPlus />

                    Add Candidate

                </button>

            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">

                <input
                    type="text"
                    placeholder="search Candidate..."
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    className="border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                />

                <select
                    value={skill}
                    onChange={(e) => setSkill(e.target.value)}
                    className="border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                    <option value="">All Skills</option>

                    {skills.map((skill) => (
                        <option
                            key={skill}
                            value={skill}
                        >
                            {skill
                                .split(" ")
                                .map(
                                    (word) =>
                                        word.charAt(0).toUpperCase() +
                                        word.slice(1)
                                )
                                .join(" ")
                            }

                        </option>
                    ))}
                </select>

                <select
                    value={experience}
                    onChange={(e) => setExperience(e.target.value)}
                    className="border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                    <option value="">All Experience</option>
                    <option value="0">0 years</option>
                    <option value="1">1+ years</option>
                    <option value="3">3+ years</option>
                    <option value="5">5+ years</option>
                    <option value="10">10+ years</option>

                </select>

            </div>

            <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden mt-2">

                <table className="min-w-full">

                    <thead className="bg-gray-50">

                        <tr>

                            <th className="px-6 py-4 text-left text-sm font-semibold text-gray-600">Name</th>

                            <th className="px-6 py-4 text-left text-sm font-semibold text-gray-600">Email</th>

                            <th className="px-6 py-4 text-left text-sm font-semibold text-gray-600">Experience</th>

                            <th className="px-6 py-4 text-left text-sm font-semibold text-gray-600">Skills</th>

                            <th className="px-6 py-4 text-left text-sm font-semibold text-gray-600">Actions</th>

                        </tr>

                    </thead>

                    <tbody>

                        {filteredCandidates.length === 0 ? (
                            <tr>
                                <td
                                    colSpan="5"
                                    className="text-center py-10 text-gray-500"
                                >
                                    No Candidates Found
                                </td>
                            </tr>
                        ) : (

                            filteredCandidates.map(candidate => (

                                <tr
                                    key={candidate.id}
                                    className="border-t hover:bg-gray-50 transition"
                                >

                                    <td className="px-6 py-4 text-gray-700">
                                        {candidate.name}
                                    </td>

                                    <td className="px-6 py-4 text-gray-700">
                                        {candidate.email}
                                    </td>

                                    <td className="px-6 py-4 text-gray-700">
                                        {candidate.experience} Years
                                    </td>

                                    <td className="px-6 py-4 text-gray-700">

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

                                    <td className="px-6 py-4 text-gray-700">

                                        <div className="flex justify-center gap-3">

                                            <button
                                                onClick={() => {

                                                    setSelectedCandidate(candidate);

                                                    setShowModal(true);

                                                }}
                                                className="p-2 rounded-lg bg-blue-50 text-blue-600 hover:bg-blue-100 transition"
                                            >
                                                <FaEdit />
                                            </button>

                                            <button
                                                onClick={() => {
                                                 

                                                    setCandidateToDelete(candidate.id);
                                                    setShowDeleteModal(true);
                                                }}
                                                className="p-2 rounded-lg bg-red-50 text-red-600 hover:bg-red-100 transition"
                                            >
                                                <FaTrash />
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

                    <CandidateForm
                        candidate={selectedCandidate}
                        onSuccess={() => {

                            fetchCandidates();
                            fetchSkills();
                            setShowModal(false);

                        }}
                    />

                </Modal>

            )}
            {showDeleteModal && (
                <ConfirmModal
                    title="Delete Candidate"
                    message="Are you sure you want to delete this candidate? This action cannot be undone."
                    onConfirm={deleteCandidate}
                    onCancel={() => setShowDeleteModal(false)}
                />
            )}

        </Layout>

    );

}

export default Candidates;