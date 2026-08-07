import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, Clock, MapPin, Users } from 'lucide-react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import LoadingSpinner from '../components/LoadingSpinner';
import api from '../services/axios';
import { useToast } from '../context/ToastContext';

export default function JobDetailPage() {
  const { id } = useParams();
  const { addToast } = useToast();
  const [job, setJob] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [applied, setApplied] = useState(false);

  useEffect(() => {
    const fetchJob = async () => {
      setLoading(true);
      setError('');
      setApplied(false);

      try {
        const res = await api.get(`/jobs/${id}`);
        setJob(res.data.job || null);
      } catch (err) {
        setError(err.response?.data?.message || 'Unable to load job details.');
      } finally {
        setLoading(false);
      }
    };

    fetchJob();
  }, [id]);

  const handleApply = async () => {
    try {
      const res = await api.post(`/applications/${id}`);
      setApplied(true);
      addToast(res.data.message || 'Application submitted successfully', 'success');
    } catch (err) {
      const message = err.response?.data?.message || 'Unable to apply for this job.';
      addToast(message, 'error');
      if (err.response?.status === 400) {
        setApplied(true);
      }
    }
  };

  const formatPostedDate = (value) => {
    if (!value) return 'Recently posted';
    const date = new Date(value);
    if (Number.isNaN(date.getTime())) return 'Recently posted';
    return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-navy">
        <Navbar />
        <div className="px-4 py-24 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto card flex justify-center py-16">
            <LoadingSpinner />
          </div>
        </div>
        <Footer />
      </div>
    );
  }

  if (error || !job) {
    return (
      <div className="min-h-screen bg-navy">
        <Navbar />
        <div className="px-4 py-24 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto card">
            <h1 className="section-title">Job not found</h1>
            <p className="text-gray-400 mt-2">{error || 'The requested opportunity is unavailable right now.'}</p>
            <Link to="/jobs" className="btn-secondary mt-6 inline-flex items-center gap-2">
              <ArrowLeft className="w-4 h-4" /> Back to jobs
            </Link>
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
        <div className="max-w-5xl mx-auto card">
          <Link to="/jobs" className="inline-flex items-center text-sm text-purple-light hover:text-purple mb-6">
            <ArrowLeft className="w-4 h-4 mr-2" /> Back to jobs
          </Link>

          <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4">
            <div>
              <p className="text-sm uppercase tracking-[0.3em] text-cyan">{job.type}</p>
              <h1 className="text-3xl font-display font-semibold text-white mt-2">{job.title}</h1>
              <p className="text-lg text-gray-400 mt-2">{job.company}</p>
            </div>
            <div className="text-lime font-semibold">{job.salary}</div>
          </div>

          <div className="flex flex-wrap gap-4 text-sm text-gray-500 mt-6">
            <span className="flex items-center gap-2"><MapPin className="w-4 h-4" /> {job.location}</span>
            <span className="flex items-center gap-2"><Clock className="w-4 h-4" /> {formatPostedDate(job.createdAt)}</span>
            <span className="flex items-center gap-2"><Users className="w-4 h-4" /> {job.applicants || 0} applicants</span>
          </div>

          <div className="mt-8 grid grid-cols-1 lg:grid-cols-[1.3fr_0.7fr] gap-8">
            <div>
              <h2 className="text-xl font-semibold text-white mb-3">About the role</h2>
              <p className="text-gray-400 leading-relaxed">{job.description}</p>

              <h2 className="text-xl font-semibold text-white mt-8 mb-3">Requirements</h2>
              <ul className="list-disc list-inside text-gray-400 space-y-2">
                {(job.requirements || []).map((requirement) => (
                  <li key={requirement}>{requirement}</li>
                ))}
              </ul>
            </div>

            <div className="card !p-6">
              <h3 className="text-lg font-semibold text-white">Skills</h3>
              <div className="flex flex-wrap gap-2 mt-4">
                {(job.skills || []).map((skill) => (
                  <span key={skill} className="badge bg-white/5 text-gray-400">{skill}</span>
                ))}
              </div>
              <button
                onClick={handleApply}
                disabled={applied}
                className="btn-primary w-full mt-6 justify-center disabled:opacity-60 disabled:cursor-not-allowed"
              >
                {applied ? 'Applied' : 'Apply Now'}
              </button>
            </div>
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
}
