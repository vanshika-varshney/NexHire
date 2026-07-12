import { motion } from 'framer-motion';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-navy">
      <Navbar />
      <div className="px-4 py-12 sm:px-6 lg:px-8">
        <div className="max-w-5xl mx-auto card">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
            <p className="text-sm uppercase tracking-[0.3em] text-cyan">About Us</p>
            <h1 className="section-title mt-3">A smarter bridge between students and recruiters</h1>
            <p className="text-gray-400 mt-4 leading-relaxed">
              NexHire was built to make hiring faster, fairer, and more transparent. Students can upload resumes and receive AI-driven feedback, while recruiters can discover better matches with less manual work.
            </p>
            <p className="text-gray-400 mt-4 leading-relaxed">
              Our goal is simple: turn resume screening into a guided, intelligent process that helps people move forward with confidence.
            </p>
          </motion.div>
        </div>
      </div>
      <Footer />
    </div>
  );
}
