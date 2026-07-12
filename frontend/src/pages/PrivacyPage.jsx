import { motion } from 'framer-motion';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

export default function PrivacyPage() {
  return (
    <div className="min-h-screen bg-navy">
      <Navbar />
      <div className="px-4 py-12 sm:px-6 lg:px-8">
        <div className="max-w-5xl mx-auto card">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
           
            <h1 className="section-title mt-3">Privacy Policy</h1>
            <p className="text-gray-400 mt-4 leading-relaxed">
              We respect your privacy. We only collect the information necessary to provide account access, resume analysis, and job-matching features.
            </p>
            <p className="text-gray-400 mt-4 leading-relaxed">
              Your data is stored securely and is never shared with third parties for marketing purposes without your consent.
            </p>
          </motion.div>
        </div>
      </div>
      <Footer />
    </div>
  );
}
