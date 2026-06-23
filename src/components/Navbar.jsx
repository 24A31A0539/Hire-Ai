import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { LogIn, LogOut, Menu, X, Briefcase, Trophy, BarChart2, ShieldAlert, Award, UserCheck } from 'lucide-react';

export default function Navbar({ activeTab, setActiveTab, onOpenLogin, setCurrentPage }) {
  const { user, logout } = useAuth();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleNavClick = (tab) => {
    setCurrentPage('home'); // Return to main workspace
    setActiveTab(tab);
    setMobileMenuOpen(false);
  };

  const handleLogoClick = () => {
    setCurrentPage('landing');
    setMobileMenuOpen(false);
  };

  return (
    <nav className="sticky top-0 z-40 w-full bg-white border-b border-brand-border saas-shadow-sm transition-saas">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 sm:h-20">
          {/* Logo */}
          <div 
            onClick={handleLogoClick}
            className="flex items-center gap-2 cursor-pointer select-none group"
          >
            <div className="w-8 h-8 rounded-lg bg-gradient-to-tr from-brand-primary to-brand-secondary flex items-center justify-center font-bold text-white saas-shadow group-hover:scale-105 transition-all">
              H
            </div>
            <span className="font-sans font-extrabold text-xl tracking-wider text-brand-textPrimary">
              HIRE<span className="text-brand-primary">.AI</span>
            </span>
          </div>

          {/* Desktop Nav Links */}
          <div className="hidden md:flex items-center gap-8">
            <button
              onClick={() => { setCurrentPage('landing'); setMobileMenuOpen(false); }}
              className="text-sm font-medium text-brand-textMuted hover:text-brand-textPrimary transition"
            >
              Home
            </button>
            <button
              onClick={() => handleNavClick('jobs')}
              className={`text-sm font-medium transition flex items-center gap-1.5 ${
                activeTab === 'jobs' ? 'text-brand-primary font-semibold' : 'text-brand-textMuted hover:text-brand-textPrimary'
              }`}
            >
              <Briefcase className="w-4 h-4" />
              Jobs
            </button>
            <button
              onClick={() => handleNavClick('hackathons')}
              className={`text-sm font-medium transition flex items-center gap-1.5 ${
                activeTab === 'hackathons' ? 'text-brand-primary font-semibold' : 'text-brand-textMuted hover:text-brand-textPrimary'
              }`}
            >
              <Trophy className="w-4 h-4" />
              Hackathons
            </button>
            <button
              onClick={() => handleNavClick('progress')}
              className={`text-sm font-medium transition flex items-center gap-1.5 ${
                activeTab === 'progress' ? 'text-brand-primary font-semibold' : 'text-brand-textMuted hover:text-brand-textPrimary'
              }`}
            >
              <BarChart2 className="w-4 h-4" />
              My Progress
            </button>
          </div>

          {/* User Auth Section */}
          <div className="hidden md:flex items-center gap-4">
            {user ? (
              <div className="flex items-center gap-4">
                {/* Role Badge */}
                <div className="flex items-center gap-1.5 bg-brand-bgSecondary border border-brand-border rounded-full py-1.5 px-3">
                  {user.role === 'admin' && (
                    <>
                      <ShieldAlert className="w-3.5 h-3.5 text-brand-accent animate-pulse" />
                      <span className="text-[10px] font-bold text-brand-accent uppercase tracking-wider">Admin</span>
                    </>
                  )}
                  {user.role === 'recruiter' && (
                    <>
                      <Award className="w-3.5 h-3.5 text-brand-primary" />
                      <span className="text-[10px] font-bold text-brand-primary uppercase tracking-wider">Recruiter</span>
                    </>
                  )}
                  {user.role === 'candidate' && (
                    <>
                      <UserCheck className="w-3.5 h-3.5 text-brand-secondary" />
                      <span className="text-[10px] font-bold text-brand-secondary uppercase tracking-wider">Candidate</span>
                    </>
                  )}
                  <span className="text-xs text-brand-textPrimary border-l border-brand-border pl-2 max-w-[120px] truncate font-medium">{user.name}</span>
                </div>

                <button
                  onClick={logout}
                  className="flex items-center gap-1.5 bg-brand-bgSecondary hover:bg-brand-accent/10 border border-brand-border hover:border-brand-accent/20 rounded-xl px-4 py-2 text-xs font-bold text-brand-textMuted hover:text-brand-accent transition-all duration-200"
                >
                  <LogOut className="w-3.5 h-3.5" />
                  Logout
                </button>
              </div>
            ) : (
              <button
                onClick={onOpenLogin}
                className="flex items-center gap-1.5 bg-brand-primary hover:bg-brand-primary/90 rounded-xl px-5 py-2.5 text-sm font-bold text-white transition-all saas-shadow-sm"
              >
                <LogIn className="w-4 h-4" />
                Sign In
              </button>
            )}
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden">
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="text-brand-textMuted hover:text-brand-textPrimary p-2"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-white border-b border-brand-border py-4 px-6 space-y-4 saas-shadow">
          <div className="flex flex-col gap-3">
            <button
              onClick={() => { setCurrentPage('landing'); setMobileMenuOpen(false); }}
              className="text-left text-sm py-2 font-medium text-brand-textMuted hover:text-brand-textPrimary transition"
            >
              Home
            </button>
            <button
              onClick={() => handleNavClick('jobs')}
              className={`text-left text-sm py-2 font-medium transition flex items-center gap-2 ${
                activeTab === 'jobs' ? 'text-brand-primary font-semibold' : 'text-brand-textMuted hover:text-brand-textPrimary'
              }`}
            >
              <Briefcase className="w-4 h-4" />
              Jobs
            </button>
            <button
              onClick={() => handleNavClick('hackathons')}
              className={`text-left text-sm py-2 font-medium transition flex items-center gap-2 ${
                activeTab === 'hackathons' ? 'text-brand-primary font-semibold' : 'text-brand-textMuted hover:text-brand-textPrimary'
              }`}
            >
              <Trophy className="w-4 h-4" />
              Hackathons
            </button>
            <button
              onClick={() => handleNavClick('progress')}
              className={`text-left text-sm py-2 font-medium transition flex items-center gap-2 ${
                activeTab === 'progress' ? 'text-brand-primary font-semibold' : 'text-brand-textMuted hover:text-brand-textPrimary'
              }`}
            >
              <BarChart2 className="w-4 h-4" />
              My Progress
            </button>
          </div>

          <div className="pt-4 border-t border-brand-border flex flex-col gap-3">
            {user ? (
              <>
                <div className="bg-brand-bgSecondary border border-brand-border rounded-xl py-2.5 px-4">
                  <div className="text-[10px] text-brand-textMuted uppercase tracking-wider font-bold">Logged in as</div>
                  <div className="text-brand-textPrimary text-sm font-bold">{user.name} ({user.role})</div>
                </div>
                <button
                  onClick={() => { logout(); setMobileMenuOpen(false); }}
                  className="w-full flex items-center justify-center gap-2 bg-brand-accent/10 hover:bg-brand-accent/20 border border-brand-accent/20 rounded-xl py-3 text-sm font-semibold text-brand-accent transition"
                >
                  <LogOut className="w-4 h-4" />
                  Logout
                </button>
              </>
            ) : (
              <button
                onClick={() => { onOpenLogin(); setMobileMenuOpen(false); }}
                className="w-full flex items-center justify-center gap-2 bg-brand-primary hover:bg-brand-primary/90 rounded-xl py-3 text-sm font-bold text-white transition saas-shadow"
              >
                <LogIn className="w-4 h-4" />
                Sign In
              </button>
            )}
          </div>
        </div>
      )}
    </nav>
  );
}
