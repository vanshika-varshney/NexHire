import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { GraduationCap, Mail, MapPin, User } from 'lucide-react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import LoadingSpinner from '../components/LoadingSpinner';
import { useToast } from '../context/ToastContext';
import api from '../services/axios';

export default function ProfilePage() {
  const { addToast } = useToast();
  const [profile, setProfile] = useState(null);
  const [form, setForm] = useState({ name: '', college: '', branch: '', year: '' });
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const res = await api.get('/auth/profile');
        const user = res.data.user || res.data;
        setProfile(user);
        setForm({
          name: user.name || '',
          college: user.college || '',
          branch: user.branch || '',
          year: user.year || '',
        });
      } catch (err) {
        addToast(err.response?.data?.message || 'Unable to load profile', 'error');
      } finally {
        setLoading(false);
      }
    };

    fetchProfile();
  }, [addToast]);

  const handleChange = (field) => (e) => {
    setForm((prev) => ({ ...prev, [field]: e.target.value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);

    try {
      const res = await api.put('/auth/profile', {
        ...form,
        year: Number(form.year),
      });
      const user = res.data.user || res.data;
      setProfile(user);
      addToast('Profile updated successfully', 'success');
    } catch (err) {
      addToast(err.response?.data?.message || 'Unable to update profile', 'error');
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-navy">
        <Navbar />
        <div className="px-4 py-10 sm:px-6 lg:px-8">
          <div className="max-w-5xl mx-auto card flex justify-center py-16">
            <LoadingSpinner />
          </div>
        </div>
        <Footer />
      </div>
    );
  }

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
                  <h1 className="text-2xl font-display font-semibold text-white">{profile?.name}</h1>
                  <p className="text-gray-400">{profile?.role === 'student' ? 'Student' : 'Recruiter'}</p>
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
                  {profile?.email}
                </div>
                <div className="flex items-center gap-3 text-gray-400">
                  <GraduationCap className="w-4 h-4 text-purple-light" />
                  {profile?.college} — {profile?.branch}
                </div>
                <div className="flex items-center gap-3 text-gray-400">
                  <MapPin className="w-4 h-4 text-cyan" />
                  Year {profile?.year}
                </div>
              </div>

              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label className="label">Name</label>
                  <input value={form.name} onChange={handleChange('name')} className="input-field" />
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="label">College</label>
                    <input value={form.college} onChange={handleChange('college')} className="input-field" />
                  </div>
                  <div>
                    <label className="label">Branch</label>
                    <input value={form.branch} onChange={handleChange('branch')} className="input-field" />
                  </div>
                </div>
                <div>
                  <label className="label">Year</label>
                  <input type="number" min="1" max="4" value={form.year} onChange={handleChange('year')} className="input-field" />
                </div>
                <button type="submit" disabled={saving} className="btn-primary w-full !py-3">
                  {saving ? <LoadingSpinner size="sm" /> : 'Save Changes'}
                </button>
              </form>
            </div>
          </motion.div>
        </div>
      </div>
      <Footer />
    </div>
  );
}
