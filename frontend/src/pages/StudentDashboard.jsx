import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { User, MapPin, GraduationCap, ArrowRight } from 'lucide-react';
import ATSScoreCard from '../components/ATSScoreCard';
import ResumeUploadCard from '../components/ResumeUploadCard';
import JobCard from '../components/JobCard';
import { mockUser, mockJobs, mockAppliedJobs, mockResumeAnalysis } from '../data/mockData';

export default function StudentDashboard() {
  const recommended = mockJobs.filter((j) => j.matchScore >= 70).slice(0, 3);

  return (
    <div className="space-y-8">
      <div>
        <h1 className="section-title">Student Dashboard</h1>
        <p className="text-gray-400 mt-1">Welcome back, {mockUser.name}</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Profile Card */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="card lg:col-span-1">
          <div className="flex items-center gap-4 mb-5">
            <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-purple to-cyan flex items-center justify-center">
              <User className="w-8 h-8 text-white" />
            </div>
            <div>
              <h2 className="font-semibold text-white text-lg">{mockUser.name}</h2>
              <p className="text-sm text-gray-400">{mockUser.email}</p>
            </div>
          </div>
          <div className="space-y-2 text-sm">
            <div className="flex items-center gap-2 text-gray-400">
              <GraduationCap className="w-4 h-4 text-purple-light" />
              {mockUser.college} — {mockUser.branch}
            </div>
            <div className="flex items-center gap-2 text-gray-400">
              <MapPin className="w-4 h-4 text-cyan" />
              Year {mockUser.year}
            </div>
          </div>
          <div className="flex flex-wrap gap-1.5 mt-4">
            {mockUser.skills.map((s) => (
              <span key={s} className="badge bg-purple/10 text-purple-light">{s}</span>
            ))}
          </div>
          <Link to="/profile" className="btn-secondary w-full mt-5 text-sm !py-2">
            Edit Profile
          </Link>
        </motion.div>

        <div className="lg:col-span-2 grid grid-cols-1 sm:grid-cols-2 gap-6">
          <ATSScoreCard score={mockResumeAnalysis.atsScore} />
          <ResumeUploadCard />
        </div>
      </div>

      {/* Recommended Jobs */}
      <section>
        <div className="flex items-center justify-between mb-5">
          <h2 className="text-xl font-display font-semibold text-white">Recommended Jobs</h2>
          <Link to="/jobs" className="text-sm text-purple-light hover:text-purple flex items-center gap-1">
            View All <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {recommended.map((job) => (
            <JobCard key={job.id} job={job} showMatch />
          ))}
        </div>
      </section>

      {/* Applied Jobs */}
      <section>
        <h2 className="text-xl font-display font-semibold text-white mb-5">Applied Jobs</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {mockAppliedJobs.map((job) => (
            <JobCard key={job.id} job={job} showApply={false} />
          ))}
        </div>
      </section>
    </div>
  );
}
