import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { User, Mail, Lock, GraduationCap, Eye, EyeOff } from 'lucide-react';
import { useToast } from '../context/ToastContext';
import LoadingSpinner from '../components/LoadingSpinner';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import api from '../services/axios';

export default function RegisterPage() {
  const [form, setForm] = useState({
    name: '', email: '', password: '', college: '', branch: '', year: '',
  });
  const [role, setRole] = useState('student');
  const [showPass, setShowPass] = useState(false);
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const { addToast } = useToast();

  const update = (field) => (e) => setForm({ ...form, [field]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.password) {
      addToast('Please fill in required fields', 'error');
      return;
    }

    setLoading(true);

    try {
      const payload = {
        ...form,
        year: Number(form.year),
      };

      const res = await api.post('/auth/register', payload);
      const { token, user } = res.data;

      localStorage.setItem('nexhire_token', token);
      localStorage.setItem('nexhire_user', JSON.stringify({ ...user, role }));
      addToast('Account created successfully!', 'success');
      navigate(role === 'recruiter' ? '/dashboard/recruiter' : '/dashboard/student');
    } catch (err) {
      addToast(err.response?.data?.message || 'Unable to create account right now', 'error');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-navy">
      <Navbar />
      <div className="flex items-center justify-center px-4 py-16 bg-hero-glow">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="w-full max-w-lg"
        >
          <div className="text-center mb-8">
            <h1 className="text-3xl font-display font-bold text-white">Join NexHire</h1>
            <p className="text-gray-400 mt-2">Create your account and start your journey</p>
          </div>

          <div className="card">
            <div className="flex rounded-xl bg-navy-100 p-1 mb-6">
              {['student', 'recruiter'].map((r) => (
                <button
                  key={r}
                  onClick={() => setRole(r)}
                  className={`flex-1 py-2 rounded-lg text-sm font-medium capitalize transition-all ${
                    role === r ? 'bg-purple text-white shadow-glow' : 'text-gray-400 hover:text-white'
                  }`}
                >
                  {r}
                </button>
              ))}
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="label">Full Name *</label>
                  <div className="relative">
                    <User className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500" />
                    <input value={form.name} onChange={update('name')} className="input-field !pl-10" placeholder="John Doe" />
                  </div>
                </div>
                <div>
                  <label className="label">Email *</label>
                  <div className="relative">
                    <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500" />
                    <input type="email" value={form.email} onChange={update('email')} className="input-field !pl-10" placeholder="you@example.com" />
                  </div>
                </div>
              </div>

              <div>
                <label className="label">Password *</label>
                <div className="relative">
                  <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500" />
                  <input
                    type={showPass ? 'text' : 'password'}
                    value={form.password}
                    onChange={update('password')}
                    className="input-field !pl-10 !pr-10"
                    placeholder="••••••••"
                  />
                  <button type="button" onClick={() => setShowPass(!showPass)} className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500">
                    {showPass ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
              </div>

              {role === 'student' && (
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div>
                    <label className="label">College</label>
                    <div className="relative">
                      <GraduationCap className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500" />
                      <input value={form.college} onChange={update('college')} className="input-field !pl-10" placeholder="IIT Delhi" />
                    </div>
                  </div>
                  <div>
                    <label className="label">Branch</label>
                    <input value={form.branch} onChange={update('branch')} className="input-field" placeholder="CSE" />
                  </div>
                  <div>
                    <label className="label">Year</label>
                    <select value={form.year} onChange={update('year')} className="input-field">
                      <option value="">Select</option>
                      {[1, 2, 3, 4].map((y) => (
                        <option key={y} value={y}>{y}{y === 1 ? 'st' : y === 2 ? 'nd' : y === 3 ? 'rd' : 'th'} Year</option>
                      ))}
                    </select>
                  </div>
                </div>
              )}

              <button type="submit" disabled={loading} className="btn-lime w-full !py-3 mt-2">
                {loading ? <LoadingSpinner size="sm" /> : 'Create Account'}
              </button>
            </form>

            <p className="text-center text-sm text-gray-400 mt-6">
              Already have an account?{' '}
              <Link to="/login" className="text-purple-light hover:text-purple font-medium">Login</Link>
            </p>
          </div>
        </motion.div>
      </div>
      <Footer />
    </div>
  );
}
