import { Link, useLocation } from 'react-router-dom';
import {
  LayoutDashboard,
  Briefcase,
  FileSearch,
  User,
  Upload,
  PlusCircle,
  Users,
  LogOut,
  X,
} from 'lucide-react';

const studentLinks = [
  { to: '/dashboard/student', icon: LayoutDashboard, label: 'Dashboard' },
  { to: '/jobs', icon: Briefcase, label: 'Browse Jobs' },
  { to: '/resume-analysis', icon: FileSearch, label: 'Resume Analysis' },
  { to: '/profile', icon: User, label: 'Profile' },
];

const recruiterLinks = [
  { to: '/dashboard/recruiter', icon: LayoutDashboard, label: 'Dashboard' },
  { to: '/dashboard/recruiter/create', icon: PlusCircle, label: 'Create Job' },
  { to: '/dashboard/recruiter/jobs', icon: Briefcase, label: 'Manage Jobs' },
  { to: '/dashboard/recruiter/applicants', icon: Users, label: 'Applicants' },
  { to: '/profile', icon: User, label: 'Profile' },
];

export default function Sidebar({ role = 'student', isOpen, onClose }) {
  const location = useLocation();
  const links = role === 'recruiter' ? recruiterLinks : studentLinks;

  const content = (
    <aside className="flex flex-col h-full bg-navy-50 border-r border-white/5 w-64">
      <div className="flex items-center justify-between p-5 border-b border-white/5 lg:hidden">
        <span className="font-display font-bold text-white">Menu</span>
        <button onClick={onClose} className="text-gray-400 hover:text-white">
          <X className="w-5 h-5" />
        </button>
      </div>

      <nav className="flex-1 p-4 space-y-1">
        {links.map(({ to, icon: Icon, label }) => {
          const active = location.pathname === to;
          return (
            <Link
              key={to}
              to={to}
              onClick={onClose}
              className={`flex items-center gap-3 px-4 py-2.5 rounded-xl text-sm font-medium transition-all duration-200 ${
                active
                  ? 'bg-purple/15 text-purple-light border border-purple/20'
                  : 'text-gray-400 hover:text-white hover:bg-white/5'
              }`}
            >
              <Icon className="w-5 h-5" />
              {label}
            </Link>
          );
        })}
      </nav>

      <div className="p-4 border-t border-white/5">
        <Link
          to="/"
          className="flex items-center gap-3 px-4 py-2.5 rounded-xl text-sm text-gray-400 hover:text-red-400 hover:bg-red-500/5 transition-all"
        >
          <LogOut className="w-5 h-5" />
          Logout
        </Link>
      </div>
    </aside>
  );

  return (
    <>
      <div className="hidden lg:block fixed left-0 top-16 bottom-0 z-30">{content}</div>

      {isOpen && (
        <div className="lg:hidden fixed inset-0 z-50 flex">
          <div className="absolute inset-0 bg-black/50" onClick={onClose} />
          <div className="relative">{content}</div>
        </div>
      )}
    </>
  );
}
