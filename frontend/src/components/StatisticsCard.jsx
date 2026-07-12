import { motion } from 'framer-motion';
import { Briefcase, Users, UserCheck, TrendingUp, Calendar, Award } from 'lucide-react';

const iconMap = {
  totalJobs: Briefcase,
  activeJobs: Calendar,
  totalApplicants: Users,
  shortlisted: UserCheck,
  interviews: TrendingUp,
  hires: Award,
};

const colorMap = {
  totalJobs: 'text-purple-light bg-purple/15',
  activeJobs: 'text-cyan bg-cyan/15',
  totalApplicants: 'text-lime bg-lime/15',
  shortlisted: 'text-cyan bg-cyan/15',
  interviews: 'text-purple-light bg-purple/15',
  hires: 'text-lime bg-lime/15',
};

export default function StatisticsCards({ stats, labels }) {
  return (
    <div className="grid grid-cols-2 lg:grid-cols-3 gap-4">
      {Object.entries(stats).map(([key, value], i) => {
        const Icon = iconMap[key] || Briefcase;
        const colors = colorMap[key] || 'text-white bg-white/10';
        return (
          <motion.div
            key={key}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            className="card !p-5"
          >
            <div className="flex items-center justify-between mb-3">
              <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${colors}`}>
                <Icon className="w-5 h-5" />
              </div>
            </div>
            <p className="text-2xl font-display font-bold text-white">{value}</p>
            <p className="text-sm text-gray-400 mt-1">{labels[key] || key}</p>
          </motion.div>
        );
      })}
    </div>
  );
}
