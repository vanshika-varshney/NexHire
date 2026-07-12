import { motion } from 'framer-motion';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

export default function TermsPage() {
  return (
    <div className="min-h-screen bg-navy">
      <Navbar />
      <div className="px-4 py-12 sm:px-6 lg:px-8">
        <div className="max-w-5xl mx-auto card">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
            <h1 className="section-title mt-3">Terms of Service</h1>
            <p className="text-gray-400 mt-4 leading-relaxed">
              By using NexHire, you agree to use the platform responsibly and not misuse its features, accounts, or uploaded content.
            </p>
            <p className="text-gray-400 mt-4 leading-relaxed">
              We reserve the right to suspend access for abusive or unauthorized activity in accordance with applicable policies.
            </p>
          </motion.div>
        </div>
      </div>
      <Footer />
    </div>
  );
}
