import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  Brain, Target, Zap, BarChart3, Shield, Users,
  ArrowRight, Sparkles, ChevronRight,
} from 'lucide-react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

const features = [
  {
    title: 'AI Resume Scoring',
    description: 'Get actionable ATS insights and personalized recommendations from your resume.',
    icon: 'Brain',
  },
  {
    title: 'Smart Job Matching',
    description: 'Discover opportunities tailored to your skills, experience, and career goals.',
    icon: 'Target',
  },
  {
    title: 'Recruiter-Friendly Workflows',
    description: 'Help hiring teams review applicants faster with a polished, efficient experience.',
    icon: 'Users',
  },
];

const iconMap = { Brain, Target, Zap, BarChart3, Shield, Users };

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: (i) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.1, duration: 0.5 },
  }),
};

export default function LandingPage() {
  return (
    <div className="min-h-screen">
      <Navbar />

      {/* Hero */}
      <section className="relative pt-32 pb-20 overflow-hidden">
        <div className="absolute inset-0 bg-hero-glow" />
        <div className="absolute top-20 left-1/4 w-72 h-72 bg-purple/10 rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-cyan/5 rounded-full blur-3xl" />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-purple/10 border border-purple/20 text-purple-light text-sm mb-8"
          >
            <Sparkles className="w-4 h-4" />
            AI-Powered Hiring Platform
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-4xl sm:text-5xl lg:text-7xl font-display font-bold text-white leading-tight"
          >
            Land Your Dream Job with{' '}
            <span className="bg-gradient-to-r from-purple via-cyan to-lime bg-clip-text text-transparent">
              AI Precision
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="mt-6 text-lg text-gray-400 max-w-2xl mx-auto leading-relaxed"
          >
            NexHire analyzes your resume with AI, scores it for ATS compatibility,
            and matches you to the perfect opportunities. Recruiters find top talent faster.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4"
          >
            <Link to="/register" className="btn-lime text-base !px-8 !py-3">
              Start Free <ArrowRight className="w-5 h-5" />
            </Link>
            <Link to="/resume-analysis" className="btn-secondary text-base !px-8 !py-3">
              Analyze Resume
            </Link>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.6 }}
            className="mt-16 grid grid-cols-3 gap-8 max-w-lg mx-auto"
          >
            {[
              { value: 'AI', label: 'Powered' },
              { value: 'ATS', label: 'Compatibility Check' },
              { value: 'Job', label: 'Recommendations' },
            ].map((stat) => (
              <div key={stat.label}>
                <p className="text-2xl font-display font-bold text-white">{stat.value}</p>
                <p className="text-sm text-gray-500">{stat.label}</p>
              </div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* About */}
      <section id="about" className="py-20 bg-navy-50/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-[1.1fr_0.9fr] gap-10 items-center">
            <div>
              <p className="text-sm uppercase tracking-[0.3em] text-cyan">About NexHire</p>
              <h2 className="section-title mt-3">Built for students, recruiters, and every step in between.</h2>
              <p className="text-gray-400 mt-4 leading-relaxed">
                NexHire brings resume intelligence, smart job matching, and recruiter-friendly workflows into one polished experience. The platform helps candidates stand out while giving hiring teams faster, more accurate screening.
              </p>
            </div>
            <div className="card">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-xl bg-purple/15 flex items-center justify-center">
                  <Sparkles className="w-5 h-5 text-purple-light" />
                </div>
                <div>
                  <h3 className="font-semibold text-white">Why it matters</h3>
                  <p className="text-sm text-gray-400">From first resume upload to final hire.</p>
                </div>
              </div>
              <ul className="space-y-3 text-sm text-gray-400">
                <li className="flex items-start gap-2"><span className="mt-1 h-2 w-2 rounded-full bg-cyan" /> Smart ATS-aware resume scoring</li>
                <li className="flex items-start gap-2"><span className="mt-1 h-2 w-2 rounded-full bg-cyan" /> Personalized job recommendations</li>
                <li className="flex items-start gap-2"><span className="mt-1 h-2 w-2 rounded-full bg-cyan" /> One dashboard for students and recruiters</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section id="features" className="py-20 bg-navy-50/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="section-title">Why NexHire?</h2>
            <p className="text-gray-400 mt-3 max-w-xl mx-auto">
              Everything you need to optimize your resume and find the right job — powered by AI.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((feature, i) => {
              const Icon = iconMap[feature.icon];
              return (
                <motion.div
                  key={feature.title}
                  custom={i}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true }}
                  variants={fadeUp}
                  className="card group"
                >
                  <div className="w-12 h-12 rounded-xl bg-purple/15 flex items-center justify-center mb-4 group-hover:bg-purple/25 transition-colors">
                    <Icon className="w-6 h-6 text-purple-light" />
                  </div>
                  <h3 className="font-semibold text-white text-lg mb-2">{feature.title}</h3>
                  <p className="text-gray-400 text-sm leading-relaxed">{feature.description}</p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="relative rounded-3xl overflow-hidden p-10 md:p-16 text-center"
          >
            <div className="absolute inset-0 bg-gradient-to-br from-purple/20 via-navy-50 to-cyan/10" />
            <div className="absolute inset-0 border border-purple/20 rounded-3xl" />
            <div className="relative">
              <h2 className="text-3xl md:text-4xl font-display font-bold text-white mb-4">
                Ready to Get Hired?
              </h2>
              <p className="text-gray-400 mb-8 max-w-lg mx-auto">
                Join thousands of students who landed their dream jobs with AI-optimized resumes.
              </p>
              <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                <Link to="/register" className="btn-primary !px-8 !py-3">
                  Create Free Account <ChevronRight className="w-5 h-5" />
                </Link>
                <Link to="/jobs" className="btn-secondary !px-8 !py-3">
                  Browse Jobs
                </Link>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
