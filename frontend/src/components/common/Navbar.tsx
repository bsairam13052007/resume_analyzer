import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Sparkles, FileText, Search, History, BarChart3, Home } from 'lucide-react';

export const Navbar: React.FC = () => {
  const location = useLocation();

  const navItems = [
    { label: 'Dashboard', path: '/', icon: Home },
    { label: 'Analyze Resume', path: '/analyze', icon: FileText },
    { label: 'Explore Jobs', path: '/jobs', icon: Search },
    { label: 'Role Compare', path: '/compare', icon: BarChart3 },
    { label: 'History', path: '/history', icon: History },
  ];

  return (
    <nav className="sticky top-0 z-50 bg-white/90 backdrop-blur-md border-b border-slate-200 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16 items-center">
          <Link to="/" className="flex items-center space-x-2 text-brand-700 font-bold text-xl tracking-tight">
            <div className="bg-gradient-to-tr from-brand-700 to-indigo-600 text-white p-2 rounded-xl shadow-md">
              <Sparkles className="w-5 h-5" />
            </div>
            <span className="bg-gradient-to-r from-brand-900 to-indigo-700 bg-clip-text text-transparent">
              AI Resume Matcher
            </span>
          </Link>

          <div className="hidden md:flex space-x-1">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = location.pathname === item.path;
              return (
                <Link
                  key={item.path}
                  to={item.path}
                  className={`flex items-center space-x-1.5 px-3.5 py-2 rounded-lg text-sm font-medium transition-colors ${
                    isActive
                      ? 'bg-brand-50 text-brand-700 font-semibold'
                      : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  <span>{item.label}</span>
                </Link>
              );
            })}
          </div>

          <div className="flex items-center space-x-3">
            <Link
              to="/analyze"
              className="bg-brand-600 hover:bg-brand-700 text-white text-sm font-medium px-4 py-2 rounded-lg shadow-sm transition-all hover:shadow flex items-center space-x-1.5"
            >
              <Sparkles className="w-4 h-4" />
              <span>Analyze Now</span>
            </Link>
          </div>
        </div>
      </div>
    </nav>
  );
};
