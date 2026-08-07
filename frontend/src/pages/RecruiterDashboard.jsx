import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Plus, Pencil, Trash2 } from 'lucide-react';
import StatisticsCards from '../components/StatisticsCard';
import LoadingSpinner from '../components/LoadingSpinner';
import api from '../services/axios';
import { useToast } from '../context/ToastContext';

const labels = {
  totalJobs: 'Active Jobs',
  activeJobs: 'Live Posts',
  totalApplicants: 'Applicants',
  shortlisted: 'Shortlisted',
  interviews: 'Interviews',
  hires: 'Hires',
};

export default function RecruiterDashboard() {
  const { addToast } = useToast();
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [showForm, setShowForm] = useState(false);
  const [editingJob, setEditingJob] = useState(null);
  const [submitting, setSubmitting] = useState(false);
  const [form, setForm] = useState({
    title: '',
    company: '',
    location: '',
    salary: '',
    type: 'Full-time',
    description: '',
    requirements: '',
    skills: '',
    deadline: '',
  });

  const fetchRecruiterData = async () => {
    try {
      const res = await api.get('/jobs/my/jobs');
      setJobs(res.data.jobs || res.data || []);
    } catch (err) {
      setError(err.response?.data?.message || 'Unable to load recruiter data.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchRecruiterData();
  }, []);

  const resetForm = () => {
    setForm({
      title: '',
      company: '',
      location: '',
      salary: '',
      type: 'Full-time',
      description: '',
      requirements: '',
      skills: '',
      deadline: '',
    });
    setEditingJob(null);
    setShowForm(false);
  };

  const openCreateForm = () => {
    resetForm();
    setShowForm(true);
  };

  const openEditForm = (job) => {
    setEditingJob(job);
    setForm({
      title: job.title || '',
      company: job.company || '',
      location: job.location || '',
      salary: job.salary || '',
      type: job.type || 'Full-time',
      description: job.description || '',
      requirements: (job.requirements || []).join('\n'),
      skills: (job.skills || []).join(', '),
      deadline: job.deadline ? job.deadline.slice(0, 10) : '',
    });
    setShowForm(true);
  };

  const handleChange = (field) => (e) => {
    setForm((prev) => ({ ...prev, [field]: e.target.value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);

    const payload = {
      ...form,
      requirements: form.requirements.split('\n').map((item) => item.trim()).filter(Boolean),
      skills: form.skills.split(',').map((item) => item.trim()).filter(Boolean),
    };

    try {
      if (editingJob) {
        await api.put(`/jobs/${editingJob._id || editingJob.id}`, payload);
        addToast('Job updated successfully', 'success');
      } else {
        await api.post('/jobs/create', payload);
        addToast('Job created successfully', 'success');
      }
      await fetchRecruiterData();
      resetForm();
    } catch (err) {
      addToast(err.response?.data?.message || 'Unable to save job', 'error');
    } finally {
      setSubmitting(false);
    }
  };

  const handleDelete = async (job) => {
    try {
      await api.delete(`/jobs/${job._id || job.id}`);
      addToast('Job deleted successfully', 'success');
      await fetchRecruiterData();
    } catch (err) {
      addToast(err.response?.data?.message || 'Unable to delete job', 'error');
    }
  };

  const stats = {
    totalJobs: jobs.length,
    activeJobs: jobs.length,
    totalApplicants: jobs.reduce((sum, job) => sum + (job.applicants || 0), 0),
    shortlisted: 0,
    interviews: 0,
    hires: 0,
  };

  return (
    <div className="space-y-8">
      <div>
        <h1 className="section-title">Recruiter Dashboard</h1>
        <p className="text-gray-400 mt-1">Monitor hiring pipelines and applicant engagement.</p>
      </div>

      {loading ? (
        <div className="card flex justify-center py-10">
          <LoadingSpinner />
        </div>
      ) : error ? (
        <div className="card text-gray-400">{error}</div>
      ) : (
        <>
          <StatisticsCards stats={stats} labels={labels} />

          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="card">
            <div className="flex items-center justify-between mb-5">
              <h2 className="text-xl font-display font-semibold text-white">Your Jobs</h2>
              <button onClick={openCreateForm} className="btn-primary !py-2 !px-4 flex items-center gap-2">
                <Plus className="w-4 h-4" /> Create Job
              </button>
            </div>

            {showForm && (
              <form onSubmit={handleSubmit} className="mb-6 space-y-4 rounded-2xl border border-white/10 bg-white/5 p-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="label">Title</label>
                    <input value={form.title} onChange={handleChange('title')} className="input-field" required />
                  </div>
                  <div>
                    <label className="label">Company</label>
                    <input value={form.company} onChange={handleChange('company')} className="input-field" required />
                  </div>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="label">Location</label>
                    <input value={form.location} onChange={handleChange('location')} className="input-field" required />
                  </div>
                  <div>
                    <label className="label">Salary</label>
                    <input value={form.salary} onChange={handleChange('salary')} className="input-field" required />
                  </div>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="label">Type</label>
                    <select value={form.type} onChange={handleChange('type')} className="input-field">
                      <option>Full-time</option>
                      <option>Internship</option>
                      <option>Contract</option>
                    </select>
                  </div>
                  <div>
                    <label className="label">Deadline</label>
                    <input type="date" value={form.deadline} onChange={handleChange('deadline')} className="input-field" />
                  </div>
                </div>
                <div>
                  <label className="label">Description</label>
                  <textarea value={form.description} onChange={handleChange('description')} className="input-field min-h-[100px]" required />
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="label">Requirements (one per line)</label>
                    <textarea value={form.requirements} onChange={handleChange('requirements')} className="input-field min-h-[100px]" />
                  </div>
                  <div>
                    <label className="label">Skills (comma separated)</label>
                    <textarea value={form.skills} onChange={handleChange('skills')} className="input-field min-h-[100px]" />
                  </div>
                </div>
                <div className="flex gap-3">
                  <button type="submit" disabled={submitting} className="btn-primary !py-2">
                    {submitting ? <LoadingSpinner size="sm" /> : editingJob ? 'Save Changes' : 'Create Job'}
                  </button>
                  <button type="button" onClick={resetForm} className="btn-secondary !py-2">
                    Cancel
                  </button>
                </div>
              </form>
            )}

            {jobs.length === 0 ? (
              <p className="text-gray-400">No jobs created yet.</p>
            ) : (
              <div className="space-y-3">
                {jobs.map((job) => (
                  <div key={job._id || job.id} className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 rounded-2xl border border-white/10 bg-white/5 p-4">
                    <div>
                      <p className="font-medium text-white">{job.title}</p>
                      <p className="text-sm text-gray-400">{job.company} • {job.location}</p>
                    </div>
                    <div className="flex flex-wrap gap-2 items-center">
                      <span className="badge bg-cyan/10 text-cyan">{job.type}</span>
                      <span className="badge bg-purple/10 text-purple-light">{job.applicants || 0} applicants</span>
                      <button onClick={() => openEditForm(job)} className="p-2 rounded-lg bg-white/10 text-gray-300 hover:text-white">
                        <Pencil className="w-4 h-4" />
                      </button>
                      <button onClick={() => handleDelete(job)} className="p-2 rounded-lg bg-white/10 text-gray-300 hover:text-red-400">
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </motion.div>
        </>
      )}
    </div>
  );
}
