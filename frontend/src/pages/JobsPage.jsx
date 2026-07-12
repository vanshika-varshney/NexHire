import { motion } from 'framer-motion';
import JobCard from '../components/JobCard';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { mockJobs } from '../data/mockData';

export default function JobsPage() {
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
          <p className="text-sm uppercase tracking-[0.3em] text-cyan">Opportunities</p>
          <h1 className="section-title mt-2">Browse Jobs</h1>
          <p className="text-gray-400 mt-3 max-w-2xl">
            Explore curated opportunities matched to your skills and experience.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
          {mockJobs.map((job) => (
            <JobCard key={job.id} job={job} showMatch />
          ))}
        </div>
        </div>
      </div>
      <Footer />
    </div>
  );
}
