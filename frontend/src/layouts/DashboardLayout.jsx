import { useState } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import { Menu } from 'lucide-react';
import Navbar from '../components/Navbar';
import Sidebar from '../components/Sidebar';

export default function DashboardLayout() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const location = useLocation();
  const role = location.pathname.includes('/recruiter') ? 'recruiter' : 'student';

  return (
    <div className="min-h-screen bg-navy">
      <Navbar variant="dashboard" />
      <Sidebar role={role} isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />

      <div className="lg:pl-64 pt-16">
        <div className="px-4 sm:px-6 lg:px-8 py-6">
          <button
            className="lg:hidden mb-4 flex items-center gap-2 text-gray-400 hover:text-white"
            onClick={() => setSidebarOpen(true)}
          >
            <Menu className="w-5 h-5" /> Menu
          </button>
          <Outlet />
        </div>
      </div>
    </div>
  );
}
