
import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import API from "@/lib/axios";

const Applicants = () => {
    const { id } = useParams();

    const [job, setJob] = useState(null);
    const [loading, setLoading] = useState(true);
    const updateApplicationStatus = async (applicationId, status) => {
    try {
        const response = await API.post(
            `/application/status/${applicationId}/update`,
            { status }
        );

        if (response.data.success) {
            setJob((prevJob) => ({
                ...prevJob,
                applications: prevJob.applications.map((application) =>
                    application._id === applicationId
                        ? { ...application, status }
                        : application
                ),
            }));

            alert(`Application ${status} successfully!`);
        }
    } catch (error) {
        console.error("Error updating status:", error);
        alert(error.response?.data?.message || "Failed to update status.");
    }
};

    useEffect(() => {
        const fetchApplicants = async () => {
            try {
                const response = await API.get(
                    `/application/${id}/applicants`
                );

                if (response.data.success) {
                    setJob(response.data.job);
                }
            } catch (error) {
                console.error("Error fetching applicants:", error);
            } finally {
                setLoading(false);
            }
        };

        fetchApplicants();
    }, [id]);

    if (loading) {
        return <div className="p-8">Loading applicants...</div>;
    }

    if (!job) {
        return <div className="p-8">Unable to load job details.</div>;
    }

    return (
        <div className="min-h-screen bg-gray-50 p-8">
            <h1 className="text-3xl font-bold">
                Applicants
            </h1>

            <h2 className="mt-3 text-xl">
                Job: {job.title}
            </h2>

            <p className="mt-2 text-gray-600">
                Total Applications: {job.applications?.length || 0}
            </p>
            <div className="mt-6 space-y-4">
                {job.applications?.length > 0 ? (
                    job.applications.map((application) => (
                        <div
                            key={application._id}
                            className="rounded-lg border bg-white p-5 shadow-sm"
                        >
                            <h3 className="text-lg font-semibold">
                                {application.applicant?.fullname}
                            </h3>
            
                            <p className="text-gray-600">
                                Email: {application.applicant?.email}
                            </p>
            
                            <p className="text-gray-600">
                                Phone: {application.applicant?.phoneNumber}
                            </p>
            
                            <p className="mt-2">
                                Status:{" "}
                                <span className="font-semibold capitalize">
                                    {application.status}
                                </span>
                            </p>
            
                            {application.applicant?.profile?.resume && (
                                <a
                                    href={application.applicant.profile.resume}
                                    target="_blank"
                                    rel="noreferrer"
                                    className="mt-3 inline-block text-blue-600 underline"
                                >
                                    View Resume
                                </a>
                            )}
                            <div className="mt-4 flex gap-3">
                                <button
                                    onClick={() =>
                                        updateApplicationStatus(application._id, "accepted")
                                    }
                                    disabled={application.status === "accepted"}
                                    className="rounded-lg bg-green-600 px-4 py-2 text-white hover:bg-green-700 disabled:cursor-not-allowed disabled:opacity-50"
                                >
                                    Accept
                                </button>
                            
                                <button
                                    onClick={() =>
                                        updateApplicationStatus(application._id, "rejected")
                                    }
                                    disabled={application.status === "rejected"}
                                    className="rounded-lg bg-red-600 px-4 py-2 text-white hover:bg-red-700 disabled:cursor-not-allowed disabled:opacity-50"
                                >
                                    Reject
                                </button>
                            </div>
                        </div>
                    ))
                ) : (
                    <p className="mt-4 text-gray-500">
                        No applicants have applied for this job yet.
                    </p>
                )}
            </div>
        </div>
    );
};

export default Applicants;
