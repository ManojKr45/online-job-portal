
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { useAuth } from "@/context/AuthContext";
import API from "@/lib/axios";
import Navbar from "@/components/Navbar";

function StudentDashboard() {
    const { authUser, loading: authLoading } = useAuth();

    const [applications, setApplications] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        if (authLoading) return;

        if (!authUser) {
            setLoading(false);
            return;
        }

        const fetchApplications = async () => {
            try {
                const response = await API.get("/application/get");

                if (response.data.success) {
                    setApplications(response.data.application || []);
                }
            } catch (error) {
                setError(
                    error.response?.data?.message ||
                    "Unable to fetch your applications."
                );
            } finally {
                setLoading(false);
            }
        };

        fetchApplications();
    }, [authUser, authLoading]);

    const getStatusStyle = (status) => {
        switch (status) {
            case "accepted":
                return "bg-green-100 text-green-700";
            case "rejected":
                return "bg-red-100 text-red-700";
            default:
                return "bg-yellow-100 text-yellow-700";
        }
    };

    return (
        <>
            <Navbar />

            <div className="min-h-screen bg-gray-50 px-4 py-10">
                <div className="max-w-6xl mx-auto">

                    <h1 className="text-3xl font-bold mb-2">
                        Student Dashboard
                    </h1>

                    <p className="text-gray-600 mb-8">
                        Welcome, {authUser?.fullname || "Student"}
                    </p>

                    <div className="bg-white rounded-xl shadow-sm p-6 mb-8">
                        <h2 className="text-xl font-semibold mb-2">
                            My Applications
                        </h2>

                        <p className="text-gray-500">
                            Track the jobs you have applied for and check
                            their application status.
                        </p>
                    </div>

                    {authLoading || loading ? (
                        <p className="text-center py-10">
                            Loading applications...
                        </p>
                    ) : !authUser ? (
                        <div className="text-center bg-white rounded-xl p-10">
                            <p className="mb-4">
                                Please log in to view your dashboard.
                            </p>
                            <Link
                                to="/login"
                                className="text-blue-600 font-semibold"
                            >
                                Login
                            </Link>
                        </div>
                    ) : authUser.role !== "student" ? (
                        <p className="text-center py-10 text-red-600">
                            This dashboard is only for students.
                        </p>
                    ) : error ? (
                        <p className="text-center py-10 text-red-600">
                            {error}
                        </p>
                    ) : applications.length === 0 ? (
                        <div className="bg-white rounded-xl p-10 text-center">
                            <h3 className="text-xl font-semibold mb-2">
                                No Applications Yet
                            </h3>
                            <p className="text-gray-500 mb-4">
                                You haven't applied for any jobs yet.
                            </p>
                            <Link
                                to="/"
                                className="text-blue-600 font-semibold"
                            >
                                Browse Jobs
                            </Link>
                        </div>
                    ) : (
                        <div className="grid gap-5">
                            {applications.map((application) => (
                                <div
                                    key={application._id}
                                    className="bg-white rounded-xl shadow-sm p-6"
                                >
                                    <div className="flex flex-col md:flex-row md:justify-between gap-4">

                                        <div>
                                            <h3 className="text-xl font-semibold">
                                                {application.job?.title || "Job unavailable"}
                                            </h3>

                                            <p className="text-gray-600 mt-1">
                                                {application.job?.company?.name || "Company unavailable"}
                                            </p>

                                            <p className="text-gray-500 text-sm mt-2">
                                                {application.job?.location || "Location not available"}
                                            </p>

                                            <p className="text-gray-500 text-sm mt-2">
                                                Applied on:{" "}
                                                {new Date(
                                                    application.createdAt
                                                ).toLocaleDateString()}
                                            </p>
                                        </div>

                                        <div>
                                            <span
                                                className={`px-4 py-2 rounded-full text-sm font-medium capitalize ${getStatusStyle(application.status)}`}
                                            >
                                                {application.status}
                                            </span>
                                        </div>

                                    </div>
                                </div>
                            ))}
                        </div>
                    )}

                </div>
            </div>
        </>
    );
}

export default StudentDashboard;
