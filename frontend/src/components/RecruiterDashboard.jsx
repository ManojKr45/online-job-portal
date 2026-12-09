import { useEffect, useState } from "react";
import API from "@/lib/axios";
import React from "react";
import { useAuth } from "@/context/AuthContext";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";

const RecruiterDashboard = () => {
    const { authUser } = useAuth();
    const navigate = useNavigate();
    const [jobs, setJobs] = useState([]);
    const [loading, setLoading] = useState(true);
    
    useEffect(() => {
        const fetchRecruiterJobs = async () => {
            try {
                const response = await API.get("/job/getadminjobs");
    
                if (response.data.success) {
                    setJobs(response.data.jobs);
                }
            } catch (error) {
                console.error("Error fetching recruiter jobs:", error);
            } finally {
                setLoading(false);
            }
        };
    
        fetchRecruiterJobs();
    }, []);

    return (
        <div className="min-h-screen bg-gray-50 p-8">
            <h1 className="text-3xl font-bold">
                Recruiter Dashboard
            </h1>

            <p className="mt-2 text-gray-600">
                Welcome, {authUser?.fullname}
            </p>

            <button
                onClick={() => navigate("/recruiter/post-job")}
                className="mt-6 rounded-md bg-black px-6 py-3 font-semibold text-white hover:bg-gray-800"
            >
                + Post New Job
            </button>

            <div className="mt-6 rounded-xl bg-white p-6 shadow">
                <h2 className="text-xl font-semibold">
                    Company Details
                </h2>

                <p className="mt-3">
                    Company: {authUser?.profile?.company?.name || "No company linked"}
                </p>
            </div>

            <div className="mt-8">
                <h2 className="mb-4 text-2xl font-bold">
                    My Posted Jobs
                </h2>
            
                {loading ? (
                    <p>Loading jobs...</p>
                ) : jobs.length === 0 ? (
                    <div className="rounded-xl bg-white p-6 shadow">
                        <p className="text-gray-500">
                            You haven't posted any jobs yet.
                        </p>
                    </div>
                ) : (
                    <div className="grid gap-4 md:grid-cols-2">
                        {jobs.map((job) => (
                            <div
                                key={job._id}
                                className="rounded-xl bg-white p-6 shadow"
                            >
                                <h3 className="text-xl font-semibold">
                                    {job.title}
                                </h3>
            
                                <p className="mt-2 text-gray-600">
                                    {job.location}
                                </p>
            
                                <p className="mt-2">
                                    Salary: ₹{job.salary}
                                </p>
            
                                <p className="mt-1">
                                    Job Type: {job.jobType}
                                </p>
            
                                <p className="mt-1">
                                    Positions: {job.position}
                                </p>
                                <Button
                                    onClick={() =>
                                        navigate(`/recruiter/job/${job._id}/applicants`)
                                    }
                                >
                                    View Applicants ({job.applications?.length || 0})
                                </Button>
                            </div>
                        ))}
                    </div>
                )}
            </div>

        </div>

        
    );
};

export default RecruiterDashboard;
