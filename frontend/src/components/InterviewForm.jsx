import {useState,useEffect} from "react";
import api from "../api/axios";

function InterviewForm({interview,onSuccess}) {
    const [candidates,setCandidates] = useState([]);
    
    const [formData,setFormData] = useState({
        candidate:"",
        interviewer:"",
        interview_date:"",
        interview_time:"",
        interview_duration:"",
        status:"Scheduled",
        notes:"",
    });

    useEffect(() =>{
        fetchCandidates();
        
        if(interview){
            setFormData({
                candidate:interview.candidate,
                interviewer:interview.interviewer,
                interview_date:interview.interview_date,
                interview_time:interview.interview_time,
                status:interview.status,
                notes:interview.notes,
            });
        }
    },[interview]);

    const fetchCandidates =async () =>{
        try{
            const response =await api.get("candidates/");
            setCandidates(response.data.results);
        }
        catch(error){
            console.error(error);
        }
    };

    const handleChange=(e) =>{
        setFormData({
            ...formData,
            [e.target.name]:e.target.value,
        });
    };

    const handleSubmit = async(e) =>{
        e.preventDefault();

        try{
            if(interview){
                await api.put(
                    `interviews/${interview.id}/`,
                    formData
                );
            }else{
                await api.post(
                    "interviews/",
                    formData
                );
            }
            
            onSuccess();
        }
        catch(error){
            console.log("Status:",error.response?.status);
            console.log("Validation:",error.response?.data);
            console.error(error);
            alert("unable to schedule interview");

        }
    };

    return(
        <form
            onSubmit={handleSubmit}
            className="space-y"
        >
            <h2 className="text-2xl font-bold">
                {interview ? "Edit Interview": "Schedule Interview"}

            </h2>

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

                {candidates.map(candidate =>(
                    <option
                        key={candidate.id}
                        value={candidate.id}
                    >
                        {candidate.name}
                    </option>
                ))}

            </select>

        <input
            type="text"
            name="interviewer"
            placeholder="Interviewer"
            value={formData.interviewer}
            onChange={handleChange}
            className="w-full border rounded-lg p-3"
            required
        />

        <input
            type="date"
            name="interview_date"
            value={formData.interview_date}
            onChange={handleChange}
            className="w-full border rounded-lg p-3"
            required
        />

        <input
            type="time"
            name="interview_time"
            value={formData.interview_time}
            onChange={handleChange}
            className="w-full border rounded-lg p-3"
            required
        />

        <input
            type="number"
            name="interview_duration"
            placeholder="Duration (minutes)"
            value={formData.interview_duration}
            onChange={handleChange}
            className="w-full border rounded-lg p-3"
            required
        />

        <select
            name="status"
            value={formData.status}
            onChange={handleChange}
            className="w-full border rounded-lg p-3"
        >
            <option>Scheduled</option>
            <option>Completed</option>
            <option>Cancelled</option>

        </select>

        <textarea
            name="notes"
            placeholder="Notes"
            rows="3"
            value={formData.notes}
            onChange={handleChange}
            className="w-full border rounded-lg p-3"
        />

        <div className="flex justify-end">
            <button
                type="submit"
                className="bg-blue-600 text-white px-6 py-2 rounded-lg"
            >
                {interview ? "update Interview" : "Schedule Interview"}

            </button>

        </div>



        </form>
    )
}

export default InterviewForm;