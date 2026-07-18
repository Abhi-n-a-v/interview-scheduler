import { useState, useEffect } from "react";
import api from "../api/axios";
import toast from "react-hot-toast"

function CandidateForm({ candidate, onSuccess }) {
    const [formData, setFormData] = useState({
        name: "",
        email: "",
        phone_number: "",
        experience: "",
        skills: "",
    });

    useEffect(() => {
        setFormData({
            name: candidate?.name || "",
            email: candidate?.email || "",
            phone_number: candidate?.phone_number || "",
            experience: candidate?.experience || "",
            skills: candidate?.skills?.join(", ") || "",
        });
    }, [candidate]);

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value,
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        const payload = {
            ...formData,
            experience: Number(formData.experience),
            skills: formData.skills
                .split(",")
                .map((skill) => skill.trim())
                .filter(Boolean),
        };

        try {
            if (candidate) {
                await api.put(`candidates/${candidate.id}/`, payload);

                toast.success("Candidate updated successfully!");
            } else {
                await api.post("candidates/", payload);

                toast.success("Candidate added successfully!");
            }

            setFormData({
                name: "",
                email: "",
                phone_number: "",
                experience: "",
                skills: "",
            });

            onSuccess();

        } catch (error) {
            console.error(error);

            const errorMessage =
                error.response?.data?.detail ||
                Object.values(error.response?.data || {})
                    .flat()
                    .join(", ") ||
                (candidate
                    ? "Failed to update candidate."
                    : "Failed to add candidate.");

            toast.error(errorMessage);
        }
    };

    return (
        <form
            onSubmit={handleSubmit}
            className="bg-white p-6 rounded-xl"
        >
            <h2 className="text-2xl font-bold mb-6">
                {candidate ? "Edit Candidate" : "Add Candidate"}
            </h2>

            <div className="grid grid-cols-2 gap-4">

                <input
                    type="text"
                    name="name"
                    placeholder="Name"
                    value={formData.name}
                    onChange={handleChange}
                    className="border rounded-lg p-3"
                    required
                />

                <input
                    type="email"
                    name="email"
                    placeholder="Email"
                    value={formData.email}
                    onChange={handleChange}
                    className="border rounded-lg p-3"
                    required
                />

                <input
                    type="text"
                    name="phone_number"
                    placeholder="Phone Number"
                    value={formData.phone_number}
                    onChange={handleChange}
                    className="border rounded-lg p-3"
                />

                <input
                    type="number"
                    name="experience"
                    placeholder="Experience (Years)"
                    value={formData.experience}
                    onChange={handleChange}
                    className="border rounded-lg p-3"
                    required
                />

            </div>

            <input
                type="text"
                name="skills"
                placeholder="Python, Django, React"
                value={formData.skills}
                onChange={handleChange}
                className="border rounded-lg p-3 w-full mt-4"
            />

            <div className="flex justify-end gap-3 mt-6">

                <button
                    type="button"
                    onClick={onSuccess}
                    className="px-5 py-2 rounded-lg border"
                >
                    Cancel
                </button>

                <button
                    type="submit"
                    className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-lg"
                >
                    {candidate ? "Update Candidate" : "Save Candidate"}
                </button>

            </div>

        </form>
    );
}

export default CandidateForm;