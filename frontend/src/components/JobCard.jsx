import { Link } from 'react-router-dom';
import { MapPin, Clock, Users, ArrowRight } from 'lucide-react';
import { motion } from 'framer-motion';

export default function JobCard({ job, showApply = true, showMatch = false }) {
  const typeColors = {
    'Full-time': 'bg-purple/15 text-purple-light',
    Internship: 'bg-cyan/15 text-cyan',
    Contract: 'bg-lime/15 text-lime',
  };

  return (
    <motion.div
      whileHover={{ y: -4 }}
      className="card group cursor-pointer"
    >
      <div className="flex items-start justify-between mb-3">
        <div>
          <h3 className="font-semibold text-white group-hover:text-purple-light transition-colors">
            {job.title}
          </h3>
          <p className="text-sm text-gray-400 mt-0.5">{job.company}</p>
        </div>
        <span className={`badge ${typeColors[job.type] || 'bg-white/10 text-gray-300'}`}>
          {job.type}
        </span>
      </div>

      <div className="flex flex-wrap gap-3 text-xs text-gray-500 mb-4">
        <span className="flex items-center gap-1">
          <MapPin className="w-3.5 h-3.5" /> {job.location}
        </span>
        <span className="flex items-center gap-1">
          <Clock className="w-3.5 h-3.5" /> {job.posted}
        </span>
        {job.applicants && (
          <span className="flex items-center gap-1">
            <Users className="w-3.5 h-3.5" /> {job.applicants} applicants
          </span>
        )}
      </div>

      <div className="flex flex-wrap gap-1.5 mb-4">
        {job.skills.slice(0, 4).map((skill) => (
          <span key={skill} className="badge bg-white/5 text-gray-400">
            {skill}
          </span>
        ))}
      </div>

      <div className="flex items-center justify-between pt-3 border-t border-white/5">
        <span className="text-sm font-semibold text-lime">{job.salary}</span>
        <div className="flex items-center gap-2">
          {showMatch && job.matchScore && (
            <span className="text-xs text-cyan font-medium">{job.matchScore}% match</span>
          )}
          {showApply ? (
            <Link
              to={`/jobs/${job.id}`}
              className="flex items-center gap-1 text-sm text-purple-light hover:text-purple font-medium transition-colors"
            >
              View <ArrowRight className="w-4 h-4" />
            </Link>
          ) : job.status && (
            <span className={`badge ${
              job.status === 'Shortlisted' ? 'bg-lime/15 text-lime' :
              job.status === 'Under Review' ? 'bg-cyan/15 text-cyan' :
              'bg-white/10 text-gray-400'
            }`}>
              {job.status}
            </span>
          )}
        </div>
      </div>
    </motion.div>
  );
}
