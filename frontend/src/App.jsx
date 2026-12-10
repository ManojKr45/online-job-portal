
import { useEffect, useState } from "react";
import { Routes, Route } from "react-router-dom";
import Navbar from "@/components/Navbar";
import JobCard from "@/components/JobCard";
import JobDetails from "@/components/JobDetails";
import { Button } from "@/components/ui/button";
import Register from "@/components/Register";
import Login from "@/components/Login";
import API from "@/lib/axios";
import StudentDashboard from "@/components/StudentDashboard";
import RecruiterDashboard from "@/components/RecruiterDashboard";
import PostJob from "@/components/PostJob";
import Applicants from "@/components/Applicants";
import Profile from "@/components/Profile";


function App() {
  const [jobs, setJobs] = useState([]);

  // Fetch jobs from backend
  useEffect(() => {
    const fetchJobs = async () => {
      try {
        const response = await API.get("/job/get");

        if (response.data.success) {
          setJobs(response.data.jobs);
        }
      } catch (error) {
        console.error("Error fetching jobs:", error);
      }
    };

    fetchJobs();
  }, []);

  return (
    <Routes>
      {/* Homepage */}
      <Route
        path="/"
        element={
          <div className="min-h-screen bg-white">
            <Navbar />

            {/* Hero Section */}
            <main className="max-w-7xl mx-auto px-6 py-24">
              <div className="max-w-3xl mx-auto text-center">

                <h1 className="text-4xl md:text-6xl font-bold tracking-tight">
                  Find Your <span className="text-primary">Dream Job</span>
                  <br />
                  With Us
                </h1>

                <p className="mt-6 text-lg text-gray-500">
                  Discover thousands of job opportunities.
                  Build your career with the right company.
                </p>

                <div className="mt-10 flex flex-col sm:flex-row gap-3 max-w-2xl mx-auto">
                  <input
                    type="text"
                    placeholder="Job title, skills or company"
                    className="flex-1 border rounded-md px-4 py-3 outline-none focus:ring-2 focus:ring-primary"
                  />

                  <Button size="lg">Search Jobs</Button>
                </div>

                <p className="mt-5 text-sm text-gray-400">
                  Popular: React Developer · Java Developer · Python Developer
                </p>

              </div>
            </main>

            {/* Latest Jobs Section */}
            <section className="max-w-7xl mx-auto px-6 pb-20">

              <div className="flex items-center justify-between mb-8">
                <div>
                  <h2 className="text-3xl font-bold">Latest Jobs</h2>
                  <p className="text-gray-500 mt-2">
                    Explore the latest opportunities.
                  </p>
                </div>

                <Button variant="outline">View All</Button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">

                {jobs.map((job) => (
                  <JobCard
                    key={job._id}
                    id={job._id}
                    title={job.title}
                    company={job.company?.name || "Company"}
                    location={job.location}
                    salary={`₹${job.salary}`}
                    type={job.jobType}
                  />
                ))}

              </div>
            </section>
          </div>
        }
      />

      {/* Job Details Page */}
      <Route path="/job/:id" element={<JobDetails />} />

      {/* Registration Page */}
      <Route path="/register" element={<Register />} />

      {/* Login Page */}
      <Route path="/login" element={<Login />} />

      {/* Student Dashboard */}
      <Route path="/student/dashboard" element={<StudentDashboard />} />

      <Route path="/recruiter/dashboard" element={<RecruiterDashboard />} />
      <Route path="/recruiter/post-job" element={<PostJob />} />
      <Route path="/recruiter/job/:id/applicants" element={<Applicants />}/>
      <Route path="/profile" element={<Profile />} />

    </Routes>
  );
}

export default App;
