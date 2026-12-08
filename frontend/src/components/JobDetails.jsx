
import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import API from "@/lib/axios";

function JobDetails() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [job, setJob] = useState(null);
  const [loading, setLoading] = useState(true);
  const [applying, setApplying] = useState(false);
  const [applyMessage, setApplyMessage] = useState("");

  // Fetch job details
  useEffect(() => {
    const fetchJobDetails = async () => {
      try {
        const response = await API.get(`/job/get/${id}`);

        if (response.data.success) {
          setJob(response.data.job);
        }
      } catch (error) {
        console.error("Error fetching job details:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchJobDetails();
  }, [id]);

  // Apply for job
  const handleApply = async () => {
    try {
      setApplying(true);
      setApplyMessage("");

      const response = await API.post(`/application/apply/${id}`);

      if (response.data.success) {
        setApplyMessage("Application submitted successfully!");
      }
    } catch (error) {
      if (error.response?.status === 401) {
        setApplyMessage("Please login before applying for this job.");
      } else {
        setApplyMessage(
          error.response?.data?.message || "Something went wrong."
        );
      }
    } finally {
      setApplying(false);
    }
  };

  if (loading) {
    return <div className="text-center py-20">Loading job details...</div>;
  }

  if (!job) {
    return <div className="text-center py-20">Job not found.</div>;
  }

  return (
    <div className="min-h-screen bg-gray-50">

      {/* Header */}
      <header className="bg-white border-b">
        <div className="max-w-6xl mx-auto px-6 py-5 flex justify-between items-center">
          <h1
            className="text-2xl font-bold cursor-pointer"
            onClick={() => navigate("/")}
          >
            JobPortal
          </h1>

          <Button variant="outline" onClick={() => navigate("/")}>
            Back to Jobs
          </Button>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-6 py-10">

        {/* Job Heading */}
        <div className="bg-white border rounded-2xl p-8">
          <div className="flex flex-col md:flex-row justify-between gap-6">
            <div>
              <h2 className="text-3xl font-bold">{job.title}</h2>

              <p className="text-gray-500 mt-3">
                {job.company?.name || "Company"}
              </p>

              <div className="flex flex-wrap gap-3 mt-5">
                <span className="bg-gray-100 px-4 py-2 rounded-full text-sm">
                  {job.location}
                </span>

                <span className="bg-gray-100 px-4 py-2 rounded-full text-sm">
                  {job.jobType}
                </span>

                <span className="bg-gray-100 px-4 py-2 rounded-full text-sm">
                  ₹{job.salary}
                </span>
              </div>
            </div>

            <div>
              <Button
                size="lg"
                className="w-full md:w-auto"
                onClick={handleApply}
                disabled={applying}
              >
                {applying ? "Applying..." : "Apply Now"}
              </Button>
            </div>
          </div>

          {applyMessage && (
            <p className="mt-5 text-sm font-medium" role="status">
              {applyMessage}
            </p>
          )}
        </div>

        {/* Job Description */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-8">

          <section className="md:col-span-2 bg-white border rounded-2xl p-8">
            <h3 className="text-xl font-bold">Job Description</h3>

            <p className="text-gray-600 mt-4 leading-7 whitespace-pre-line">
              {job.description}
            </p>

            <div className="mt-8">
              <h3 className="text-xl font-bold">Requirements</h3>

              <ul className="list-disc pl-6 mt-4 space-y-2 text-gray-600">
                {job.requirements?.map((requirement, index) => (
                  <li key={index}>{requirement}</li>
                ))}
              </ul>
            </div>
          </section>

          {/* Job Overview */}
          <aside className="bg-white border rounded-2xl p-8 h-fit">
            <h3 className="text-xl font-bold">Job Overview</h3>

            <div className="mt-6 space-y-5 text-sm">
              <div>
                <p className="text-gray-400">Company</p>
                <p className="font-semibold mt-1">
                  {job.company?.name || "Company"}
                </p>
              </div>

              <div>
                <p className="text-gray-400">Location</p>
                <p className="font-semibold mt-1">{job.location}</p>
              </div>

              <div>
                <p className="text-gray-400">Experience</p>
                <p className="font-semibold mt-1">
                  {job.experienceLevel} years
                </p>
              </div>

              <div>
                <p className="text-gray-400">Salary</p>
                <p className="font-semibold mt-1">₹{job.salary}</p>
              </div>
            </div>
          </aside>

        </div>
      </main>
    </div>
  );
}

export default JobDetails;
