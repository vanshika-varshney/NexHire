import { motion } from 'framer-motion';
import ATSScoreCard from '../components/ATSScoreCard';
import ResumeUploadCard from '../components/ResumeUploadCard';
import JobCard from '../components/JobCard';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { mockJobs, mockResumeAnalysis } from '../data/mockData';

export default function ResumeAnalysisPage() {
  const recommended = mockJobs.filter((job) => job.matchScore >= 70).slice(0, 2);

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
          <ATSScoreCard score={mockResumeAnalysis.atsScore} size="lg" label="Current ATS Score" />
          <ResumeUploadCard />
        </div>

        <div className="card">
          <h2 className="text-xl font-display font-semibold text-white mb-4">Suggested improvements</h2>
          <ul className="space-y-3 text-gray-400">
            {mockResumeAnalysis.suggestions.map((suggestion) => (
              <li key={suggestion} className="flex items-start gap-2">
                <span className="mt-1 h-2.5 w-2.5 rounded-full bg-cyan" />
                <span>{suggestion}</span>
              </li>
            ))}
          </ul>
        </div>

        <section>
          <h2 className="text-xl font-display font-semibold text-white mb-5">Recommended jobs</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {recommended.map((job) => (
              <JobCard key={job.id} job={job} showMatch />
            ))}
          </div>
        </section>
        </div>
      </div>
      <Footer />
    </div>
  );
}
