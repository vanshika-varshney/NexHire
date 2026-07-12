import { motion } from 'framer-motion';
import { GraduationCap, Mail, MapPin, User } from 'lucide-react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { mockUser } from '../data/mockData';

export default function ProfilePage() {
  return (
    <div className="min-h-screen bg-navy">
      <Navbar />
      <div className="px-4 py-10 sm:px-6 lg:px-8">
        <div className="max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="card"
        >
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6">
            <div className="flex items-center gap-4">
              <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-purple to-cyan flex items-center justify-center">
                <User className="w-8 h-8 text-white" />
              </div>
              <div>
                <h1 className="text-2xl font-display font-semibold text-white">{mockUser.name}</h1>
                <p className="text-gray-400">{mockUser.role === 'student' ? 'Student' : 'Recruiter'}</p>
              </div>
            </div>
            <div className="text-sm text-gray-400">
              <span className="badge bg-cyan/10 text-cyan">Profile complete</span>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-8">
            <div className="space-y-4">
              <div className="flex items-center gap-3 text-gray-400">
                <Mail className="w-4 h-4 text-purple-light" />
                {mockUser.email}
              </div>
              <div className="flex items-center gap-3 text-gray-400">
                <GraduationCap className="w-4 h-4 text-purple-light" />
                {mockUser.college} — {mockUser.branch}
              </div>
              <div className="flex items-center gap-3 text-gray-400">
                <MapPin className="w-4 h-4 text-cyan" />
                Year {mockUser.year}
              </div>
            </div>

            <div>
              <h2 className="text-lg font-semibold text-white mb-3">Skills</h2>
              <div className="flex flex-wrap gap-2">
                {mockUser.skills.map((skill) => (
                  <span key={skill} className="badge bg-purple/10 text-purple-light">{skill}</span>
                ))}
              </div>
            </div>
          </div>
        </motion.div>
        </div>
      </div>
      <Footer />
    </div>
  );
}
