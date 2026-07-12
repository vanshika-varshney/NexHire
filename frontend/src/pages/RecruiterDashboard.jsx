import { motion } from 'framer-motion';
import StatisticsCards from '../components/StatisticsCard';
import { mockApplicants, mockRecruiterStats } from '../data/mockData';

const labels = {
  totalJobs: 'Active Jobs',
  activeJobs: 'Live Posts',
  totalApplicants: 'Applicants',
  shortlisted: 'Shortlisted',
  interviews: 'Interviews',
  hires: 'Hires',
};

export default function RecruiterDashboard() {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="section-title">Recruiter Dashboard</h1>
        <p className="text-gray-400 mt-1">Monitor hiring pipelines and applicant engagement.</p>
      </div>

      <StatisticsCards stats={mockRecruiterStats} labels={labels} />

      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="card">
        <h2 className="text-xl font-display font-semibold text-white mb-5">Recent Applicants</h2>
        <div className="space-y-3">
          {mockApplicants.map((applicant) => (
            <div key={applicant.id} className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 rounded-2xl border border-white/10 bg-white/5 p-4">
              <div>
                <p className="font-medium text-white">{applicant.name}</p>
                <p className="text-sm text-gray-400">{applicant.college}</p>
              </div>
              <div className="flex flex-wrap gap-2">
                <span className="badge bg-cyan/10 text-cyan">ATS {applicant.atsScore}</span>
                <span className="badge bg-purple/10 text-purple-light">{applicant.status}</span>
              </div>
            </div>
          ))}
        </div>
      </motion.div>
    </div>
  );
}
