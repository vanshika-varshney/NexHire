import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { User, MapPin, GraduationCap, ArrowRight } from "lucide-react";
import ATSScoreCard from "../components/ATSScoreCard";
import ResumeUploadCard from "../components/ResumeUploadCard";
import JobCard from "../components/JobCard";
import LoadingSpinner from "../components/LoadingSpinner";
import api from "../services/axios";

export default function StudentDashboard() {
  const [analysis, setAnalysis] = useState(null);
  const [profile, setProfile] = useState(null);
  const [jobs, setJobs] = useState([]);
  const [appliedJobs, setAppliedJobs] = useState([]);
  const [loadingProfile, setLoadingProfile] = useState(true);
  const [loadingJobs, setLoadingJobs] = useState(true);
  const [loadingApplications, setLoadingApplications] = useState(true);

  useEffect(() => {
    const fetchDashboardData = async () => {
      try {
        const [profileRes, jobsRes, applicationsRes] = await Promise.all([
          api.get("/auth/profile"),
          api.get("/jobs"),
          api.get("/applications"),
        ]);

        setProfile(profileRes.data.user || profileRes.data);
        setJobs(jobsRes.data.jobs || []);
        setAppliedJobs(applicationsRes.data.applications || []);
      } catch (error) {
        console.error(error);
      } finally {
        setLoadingProfile(false);
        setLoadingJobs(false);
        setLoadingApplications(false);
      }
    };

    fetchDashboardData();
  }, []);

  const normalizeSkill = (skill = "") => String(skill).trim().toLowerCase();
  const profileSkills = profile?.skills || [];
  const profileSkillSet = new Set(profileSkills.map(normalizeSkill));

  const fallbackRecommended = jobs
    .map((job) => {
      const jobSkills = Array.isArray(job.skills) ? job.skills.map(normalizeSkill) : [];
      const matchedCount = jobSkills.filter((skill) => profileSkillSet.has(skill)).length;
      return {
        ...job,
        matchPercentage: jobSkills.length ? Math.round((matchedCount / jobSkills.length) * 100) : 0,
      };
    })
    .sort((a, b) => b.matchPercentage - a.matchPercentage || a.title.localeCompare(b.title));

  const recommended = (analysis?.recommendedJobs || fallbackRecommended)
    .slice(0, 6)
    .map((job) => ({
      ...job,
      matchScore: job.matchPercentage ?? job.matchScore ?? 0,
    }));
  const userName = profile?.name || "Student";
  const userEmail = profile?.email || "";
  const college = profile?.college || "";
  const branch = profile?.branch || "";
  const year = profile?.year || "";
  const skills = profileSkills;

  return (
    <div className="space-y-8">
      <div>
        <h1 className="section-title">Student Dashboard</h1>
        <p className="text-gray-400 mt-1">Welcome back, {loadingProfile ? "..." : userName}</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="card lg:col-span-1"
        >
          {loadingProfile ? (
            <div className="py-6">
              <LoadingSpinner className="justify-center" />
            </div>
          ) : (
            <>
              <div className="flex items-center gap-4 mb-5">
                <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-purple to-cyan flex items-center justify-center">
                  <User className="w-8 h-8 text-white" />
                </div>
                <div>
                  <h2 className="font-semibold text-white text-lg">{userName}</h2>
                  <p className="text-sm text-gray-400">{userEmail}</p>
                </div>
              </div>
              <div className="space-y-2 text-sm">
                <div className="flex items-center gap-2 text-gray-400">
                  <GraduationCap className="w-4 h-4 text-purple-light" />
                  {college} — {branch}
                </div>
                <div className="flex items-center gap-2 text-gray-400">
                  <MapPin className="w-4 h-4 text-cyan" />
                  Year {year}
                </div>
              </div>
              <div className="flex flex-wrap gap-1.5 mt-4">
                {skills.map((skill) => (
                  <span key={skill} className="badge bg-purple/10 text-purple-light">
                    {skill}
                  </span>
                ))}
              </div>
              <Link
                to="/profile"
                className="btn-secondary w-full mt-5 text-sm !py-2"
              >
                Edit Profile
              </Link>
            </>
          )}
        </motion.div>

        <div className="lg:col-span-2 grid grid-cols-1 sm:grid-cols-2 gap-6">
          <ATSScoreCard score={analysis?.atsScore || 0} />
          <ResumeUploadCard onUpload={(data) => setAnalysis(data)} />
        </div>

        <div className="card sm:col-span-2">
          <h3 className="text-lg font-semibold text-white mb-4">Resume Analysis</h3>

          {analysis ? (
            <>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-5">
                <div>
                  <h4 className="font-medium text-purple mb-2">Matched Skills</h4>
                  <div className="flex flex-wrap gap-2">
                    {analysis.matchedSkills?.length ? (
                      analysis.matchedSkills.map((skill) => (
                        <span key={skill} className="badge bg-lime/10 text-lime">
                          {skill}
                        </span>
                      ))
                    ) : (
                      <span className="text-gray-500">No matched skills detected.</span>
                    )}
                  </div>
                </div>
                <div>
                  <h4 className="font-medium text-red-400 mb-2">Missing Skills</h4>
                  <div className="flex flex-wrap gap-2">
                    {analysis.missingSkills?.length ? (
                      analysis.missingSkills.map((skill) => (
                        <span key={skill} className="badge bg-red-500/10 text-red-400">
                          {skill}
                        </span>
                      ))
                    ) : (
                      <span className="text-gray-500">No missing skills detected.</span>
                    )}
                  </div>
                </div>
              </div>

              <div className="mb-5">
                <h4 className="font-medium text-lime mb-2">Strengths</h4>
                <ul className="list-disc list-inside text-gray-300">
                  {analysis.strengths?.length ? (
                    analysis.strengths.map((item) => <li key={item}>{item}</li>)
                  ) : (
                    <li className="text-gray-500">No strengths identified.</li>
                  )}
                </ul>
              </div>

              <div>
                <h4 className="font-medium text-cyan mb-2">Suggestions</h4>
                <ul className="list-disc list-inside text-gray-300">
                  {analysis.suggestions?.length ? (
                    analysis.suggestions.map((item) => <li key={item}>{item}</li>)
                  ) : (
                    <li className="text-gray-500">No suggestions available yet.</li>
                  )}
                </ul>
              </div>
            </>
          ) : (
            <p className="text-gray-400">Upload a resume to see your ATS score, matched skills, missing skills, strengths and tailored suggestions.</p>
          )}
        </div>
      </div>

      <section>
        <div className="flex items-center justify-between mb-5">
          <h2 className="text-xl font-display font-semibold text-white">Recommended Jobs</h2>
          <Link
            to="/jobs"
            className="text-sm text-purple-light hover:text-purple flex items-center gap-1"
          >
            View All <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        {loadingJobs ? (
          <div className="card flex justify-center py-8">
            <LoadingSpinner />
          </div>
        ) : recommended.length === 0 ? (
          <div className="card text-gray-400">No recommended jobs available right now.</div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {recommended.map((job) => (
              <JobCard key={job._id || job.id} job={job} showMatch />
            ))}
          </div>
        )}
      </section>

      <section>
        <h2 className="text-xl font-display font-semibold text-white mb-5">Applied Jobs</h2>

        {loadingApplications ? (
          <div className="card flex justify-center py-8">
            <LoadingSpinner />
          </div>
        ) : appliedJobs.length === 0 ? (
          <div className="card text-gray-400">You have not applied to any jobs yet.</div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {appliedJobs.map((application) => (
              <JobCard key={application._id} job={application.job} showApply={false} />
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
