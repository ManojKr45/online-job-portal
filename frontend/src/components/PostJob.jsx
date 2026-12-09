
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "@/lib/axios";
import { useAuth } from "@/context/AuthContext";

const PostJob = () => {
    const { authUser } = useAuth();
    const navigate = useNavigate();

    const [input, setInput] = useState({
        title: "",
        description: "",
        requirements: "",
        salary: "",
        location: "",
        jobType: "",
        experience: "",
        position: "",
    });

    const [loading, setLoading] = useState(false);

    const changeEventHandler = (e) => {
        setInput({
            ...input,
            [e.target.name]: e.target.value,
        });
    };


    const submitHandler = async (e) => {
        e.preventDefault();
    
        try {
            setLoading(true);
    
            const response = await API.post("/job/post", {
                ...input,
                companyId: authUser?.profile?.company?._id,
            });
    
            if (response.data.success) {
                alert("Job posted successfully!");
                navigate("/recruiter/dashboard");
            }
    
        } catch (error) {
            console.error("Error posting job:", error);
    
            alert(
                error.response?.data?.message || "Failed to post job."
            );
        } finally {
            setLoading(false);
        }
    };


    
    return (
        <div className="min-h-screen bg-gray-50 p-6 md:p-10">
            <div className="mx-auto max-w-3xl rounded-xl bg-white p-6 shadow">
                <h1 className="mb-6 text-3xl font-bold">
                    Post a New Job
                </h1>
    
                <form onSubmit={submitHandler} className="space-y-5">
    
                    <div>
                        <label className="mb-2 block font-medium">
                            Job Title
                        </label>
                        <input
                            type="text"
                            name="title"
                            value={input.title}
                            onChange={changeEventHandler}
                            placeholder="e.g. Backend Developer"
                            className="w-full rounded-md border p-3"
                            required
                        />
                    </div>
    
                    <div>
                        <label className="mb-2 block font-medium">
                            Job Description
                        </label>
                        <textarea
                            name="description"
                            value={input.description}
                            onChange={changeEventHandler}
                            placeholder="Describe the job..."
                            className="w-full rounded-md border p-3"
                            rows="4"
                            required
                        />
                    </div>
    
                    <div>
                        <label className="mb-2 block font-medium">
                            Requirements
                        </label>
                        <textarea
                            name="requirements"
                            value={input.requirements}
                            onChange={changeEventHandler}
                            placeholder="React, Node.js, MongoDB"
                            className="w-full rounded-md border p-3"
                            rows="3"
                            required
                        />
                        <p className="mt-1 text-sm text-gray-500">
                            Separate requirements using commas.
                        </p>
                    </div>
    
                    <div className="grid gap-5 md:grid-cols-2">
                        <div>
                            <label className="mb-2 block font-medium">
                                Salary (₹)
                            </label>
                            <input
                                type="number"
                                name="salary"
                                value={input.salary}
                                onChange={changeEventHandler}
                                placeholder="e.g. 25000"
                                className="w-full rounded-md border p-3"
                                required
                            />
                        </div>
    
                        <div>
                            <label className="mb-2 block font-medium">
                                Location
                            </label>
                            <input
                                type="text"
                                name="location"
                                value={input.location}
                                onChange={changeEventHandler}
                                placeholder="e.g. Ranchi"
                                className="w-full rounded-md border p-3"
                                required
                            />
                        </div>
                    </div>
    
                    <div className="grid gap-5 md:grid-cols-2">
                        <div>
                            <label className="mb-2 block font-medium">
                                Job Type
                            </label>
                            <select
                                name="jobType"
                                value={input.jobType}
                                onChange={changeEventHandler}
                                className="w-full rounded-md border p-3"
                                required
                            >
                                <option value="">Select Job Type</option>
                                <option value="Full Time">Full Time</option>
                                <option value="Part Time">Part Time</option>
                                <option value="Internship">Internship</option>
                                <option value="Contract">Contract</option>
                            </select>
                        </div>
    
                        <div>
                            <label className="mb-2 block font-medium">
                                Experience (Years)
                            </label>
                            <input
                                type="number"
                                name="experience"
                                value={input.experience}
                                onChange={changeEventHandler}
                                placeholder="e.g. 1"
                                className="w-full rounded-md border p-3"
                                required
                            />
                        </div>
                    </div>
    
                    <div>
                        <label className="mb-2 block font-medium">
                            Number of Positions
                        </label>
                        <input
                            type="number"
                            name="position"
                            value={input.position}
                            onChange={changeEventHandler}
                            placeholder="e.g. 5"
                            className="w-full rounded-md border p-3"
                            required
                        />
                    </div>
    
            
                    <button
                        type="submit"
                        disabled={loading}
                        className="w-full rounded-md bg-black p-3 font-semibold text-white hover:bg-gray-800 disabled:opacity-50"
                    >
                        {loading ? "Posting..." : "Post Job"}
                    </button>
                        
                </form>
            </div>
        </div>
    );   
};

export default PostJob;
