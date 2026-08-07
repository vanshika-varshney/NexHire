import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import JobCard from "../components/JobCard";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import LoadingSpinner from "../components/LoadingSpinner";
import api from "../services/axios";

export default function JobsPage() {
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    fetchJobs();
  }, []);

  const fetchJobs = async () => {
    setLoading(true);
    setError("");

    try {
      const res = await api.get("/jobs");
      setJobs(res.data.jobs || []);
    } catch (err) {
      setError(err.response?.data?.message || "Unable to load jobs right now.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-navy">
      <Navbar />

      <div className="px-4 py-10 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-8"
          >
            <p className="text-sm uppercase tracking-[0.3em] text-cyan">
              Opportunities
            </p>

            <h1 className="section-title mt-2">
              Browse Jobs
            </h1>

            <p className="text-gray-400 mt-3 max-w-2xl">
              Explore curated opportunities matched to your skills and experience.
            </p>
          </motion.div>

          {loading ? (
            <div className="card flex justify-center py-10">
              <LoadingSpinner />
            </div>
          ) : error ? (
            <div className="card text-gray-400">{error}</div>
          ) : jobs.length === 0 ? (
            <div className="card text-gray-400">No jobs are available right now.</div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
              {jobs.map((job) => (
                <JobCard
                  key={job._id || job.id}
                  job={job}
                  showMatch
                />
              ))}
            </div>
          )}
        </div>
      </div>

      <Footer />
    </div>
  );
}