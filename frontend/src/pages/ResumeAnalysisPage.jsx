import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import ATSScoreCard from '../components/ATSScoreCard';
import ResumeUploadCard from '../components/ResumeUploadCard';
import JobCard from '../components/JobCard';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import LoadingSpinner from '../components/LoadingSpinner';
import api from '../services/axios';

export default function ResumeAnalysisPage() {
  const [analysis, setAnalysis] = useState(null);
  const [jobs, setJobs] = useState([]);
  const [loadingJobs, setLoadingJobs] = useState(true);
  const score = analysis?.atsScore ?? 0;
  const suggestions = analysis?.suggestions ?? [];
  const missingSkills = analysis?.missingSkills ?? [];
  const matchedSkills = analysis?.matchedSkills ?? [];
  const strengths = analysis?.strengths ?? [];

  useEffect(() => {
    const fetchJobs = async () => {
      try {
        const res = await api.get('/jobs');
        setJobs(res.data.jobs || []);
      } finally {
        setLoadingJobs(false);
      }
    };

    fetchJobs();
  }, []);

  const recommended = (analysis?.recommendedJobs || jobs)
    .slice(0, 6)
    .map((job) => ({
      ...job,
      matchScore: job.matchPercentage ?? job.matchScore ?? 0,
    }));

  return (
    <div className="min-h-screen bg-navy">
      <Navbar />
      <div className="px-4 py-10 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto space-y-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="space-y-2"
          >
            <p className="text-sm uppercase tracking-[0.3em] text-cyan">Resume Insights</p>
            <h1 className="section-title">AI Resume Analysis</h1>
            <p className="text-gray-400 max-w-2xl">
              Review your ATS score, missing skills, and personalized recommendations in one place.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-[0.8fr_1.2fr] gap-6">
            <ATSScoreCard score={score} size="lg" label="Current ATS Score" />
            <ResumeUploadCard onUpload={setAnalysis} />
          </div>

          {analysis ? (
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <div className="card">
                <h2 className="text-xl font-display font-semibold text-white mb-4">Suggested improvements</h2>
                <ul className="space-y-3 text-gray-400">
                  {suggestions.length > 0 ? suggestions.map((suggestion) => (
                    <li key={suggestion} className="flex items-start gap-2">
                      <span className="mt-1 h-2.5 w-2.5 rounded-full bg-cyan" />
                      <span>{suggestion}</span>
                    </li>
                  )) : <li className="text-gray-500">No suggestions available yet.</li>}
                </ul>
              </div>

              <div className="card">
                <h2 className="text-xl font-display font-semibold text-white mb-4">Resume insights</h2>
                <div className="space-y-5">
                  <div>
                    <h3 className="text-sm font-semibold uppercase tracking-[0.2em] text-purple mb-2">Matched skills</h3>
                    <div className="flex flex-wrap gap-2">
                      {matchedSkills.length > 0 ? matchedSkills.map((skill) => (
                        <span key={skill} className="badge bg-lime/10 text-lime">{skill}</span>
                      )) : <span className="text-gray-500">No matched skills detected.</span>}
                    </div>
                  </div>

                  <div>
                    <h3 className="text-sm font-semibold uppercase tracking-[0.2em] text-red-400 mb-2">Missing skills</h3>
                    <div className="flex flex-wrap gap-2">
                      {missingSkills.length > 0 ? missingSkills.map((skill) => (
                        <span key={skill} className="badge bg-red-500/10 text-red-400">{skill}</span>
                      )) : <span className="text-gray-500">No missing skills detected.</span>}
                    </div>
                  </div>

                  <div>
                    <h3 className="text-sm font-semibold uppercase tracking-[0.2em] text-lime mb-2">Strengths</h3>
                    <ul className="space-y-2 text-gray-400">
                      {strengths.length > 0 ? strengths.map((strength) => (
                        <li key={strength} className="flex items-start gap-2">
                          <span className="mt-1 h-2.5 w-2.5 rounded-full bg-lime" />
                          <span>{strength}</span>
                        </li>
                      )) : <li className="text-gray-500">No strengths identified.</li>}
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          ) : (
            <div className="card border border-dashed border-white/10 text-gray-400">
              Upload a resume to see your live ATS score, missing skills, strengths, and tailored suggestions.
            </div>
          )}

          <section>
            <h2 className="text-xl font-display font-semibold text-white mb-5">Recommended jobs</h2>
            {loadingJobs ? (
              <div className="card flex justify-center py-8">
                <LoadingSpinner />
              </div>
            ) : recommended.length === 0 ? (
              <div className="card text-gray-400">No jobs available to recommend right now.</div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {recommended.map((job) => (
                  <JobCard key={job._id || job.id} job={job} showMatch />
                ))}
              </div>
            )}
          </section>
        </div>
      </div>
      <Footer />
    </div>
  );
}
