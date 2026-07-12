import { motion } from 'framer-motion';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

export default function ContactPage() {
  return (
    <div className="min-h-screen bg-navy">
      <Navbar />
      <div className="px-4 py-12 sm:px-6 lg:px-8">
        <div className="max-w-5xl mx-auto card">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
            <p className="text-sm uppercase tracking-[0.3em] text-cyan">Contact</p>
            <h1 className="section-title mt-3">Get in touch</h1>
            <p className="text-gray-400 mt-4 leading-relaxed">
              For questions, support, or partnerships, email us at hello@nexhire.ai.
            </p>
            <p className="text-gray-400 mt-4 leading-relaxed">
              We usually respond within one business day.
            </p>
          </motion.div>
        </div>
      </div>
      <Footer />
    </div>
  );
}
