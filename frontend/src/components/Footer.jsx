import { Link } from 'react-router-dom';
import { Zap, GithubIcon, Twitter, Linkedin } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-navy-100 border-t border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="md:col-span-2">
            <Link to="/" className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 rounded-lg bg-purple flex items-center justify-center">
                <Zap className="w-4 h-4 text-white" />
              </div>
              <span className="font-display font-bold text-xl text-white">
                Nex<span className="text-purple">Hire</span>
              </span>
            </Link>
            <p className="text-gray-400 text-sm max-w-md leading-relaxed">
              AI-powered resume analysis and smart job matching platform connecting
              talented students with top recruiters.
            </p>
            <div className="flex gap-3 mt-5">
              {[Twitter, GithubIcon, Linkedin].map((Icon, i) => (
                <a
                  key={i}
                  href="#"
                  target="_blank"
                  rel="noreferrer"
                  className="w-9 h-9 rounded-lg bg-white/5 flex items-center justify-center text-gray-400 hover:text-cyan hover:bg-cyan/10 transition-all"
                >
                  <Icon className="w-4 h-4" />
                </a>
              ))}
            </div>
          </div>

          <div>
            <h4 className="font-semibold text-white mb-4">Platform</h4>
            <ul className="space-y-2 text-sm text-gray-400">
              <li><Link to="/jobs" className="hover:text-cyan transition-colors">Browse Jobs</Link></li>
              <li><Link to="/resume-analysis" className="hover:text-cyan transition-colors">Resume Analysis</Link></li>
              <li><Link to="/register" className="hover:text-cyan transition-colors">For Students</Link></li>
              <li><Link to="/register" className="hover:text-cyan transition-colors">For Recruiters</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold text-white mb-4">Company</h4>
            <ul className="space-y-2 text-sm text-gray-400">
              <li><Link to="/about" className="hover:text-cyan transition-colors">About Us</Link></li>
              <li><Link to="/privacy" className="hover:text-cyan transition-colors">Privacy Policy</Link></li>
              <li><Link to="/terms" className="hover:text-cyan transition-colors">Terms of Service</Link></li>
              <li><Link to="/contact" className="hover:text-cyan transition-colors">Contact</Link></li>
            </ul>
          </div>
        </div>

        <div className="mt-10 pt-6 border-t border-white/5 text-center text-sm text-gray-500">
          © 2026 NexHire. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
