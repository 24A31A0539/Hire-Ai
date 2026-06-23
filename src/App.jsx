import React, { useState, useEffect } from 'react';
import { useAuth } from './context/AuthContext';
import Navbar from './components/Navbar';
import LandingPage from './components/LandingPage';
import LoginModal from './components/LoginModal';
import JobsTab from './components/JobsTab';
import CandidateDashboard from './components/CandidateDashboard';
import RecruiterDashboard from './components/RecruiterDashboard';
import AdminDashboard from './components/AdminDashboard';
import MockInterviewTab from './components/MockInterviewTab';
import CodingChallengeTab from './components/CodingChallengeTab';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  RefreshCw, Cpu, CheckCircle, Briefcase, Trophy, 
  BarChart2, ShieldAlert, Award, UserCheck, LogOut, LogIn, Menu, X, Brain, Layout, List
} from 'lucide-react';

export default function App() {
  const { user, logout, resetDemoData, mockInterviews } = useAuth();
  const [currentPage, setCurrentPage] = useState('landing'); // landing, home
  const [activeView, setActiveView] = useState('jobs'); // jobs, challenges, interview, progress, pipeline, interviews, logs, health, post_job
  const [loginModalOpen, setLoginModalOpen] = useState(false);
  const [sidebarOpen, setSidebarOpen] = useState(false);

  // Automatically navigate user to home workspace upon login
  useEffect(() => {
    if (user) {
      setCurrentPage('home');
      // Set default views based on role
      if (user.role === 'admin') {
        setActiveView('health');
      } else if (user.role === 'recruiter') {
        setActiveView('pipeline');
      } else {
        setActiveView('jobs');
      }
    } else {
      setActiveView('jobs');
    }
  }, [user]);

  const handleGetStarted = () => {
    setCurrentPage('home');
  };

  const handleSidebarClick = (view) => {
    setActiveView(view);
    setSidebarOpen(false);
  };

  // Recruiter Mock interviews view
  const renderRecruiterInterviews = () => {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 space-y-6">
        <div>
          <h2 className="text-xl font-bold text-brand-textPrimary">AI Mock Interview Evaluations</h2>
          <p className="text-xs text-brand-textMuted mt-1 font-medium">
            Review practice results, strengths, and communication indices scored by candidate nodes.
          </p>
        </div>

        <div className="saas-card overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs border-collapse">
              <thead>
                <tr className="border-b border-brand-border bg-brand-bgSecondary text-brand-textMuted font-bold uppercase tracking-wider text-[10px]">
                  <th className="p-4">Candidate</th>
                  <th className="p-4">Target Role</th>
                  <th className="p-4">Technical</th>
                  <th className="p-4">Communication</th>
                  <th className="p-4">Confidence</th>
                  <th className="p-4">Overall Fit</th>
                  <th className="p-4">Date</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-brand-border text-xs">
                {mockInterviews.map((int) => (
                  <tr key={int.id} className="hover:bg-brand-bgSecondary/35 transition text-brand-textMuted">
                    <td className="p-4 font-bold text-brand-textPrimary">Sarah Jenkins</td>
                    <td className="p-4 font-medium">{int.role}</td>
                    <td className="p-4 font-semibold text-brand-primary">{int.scores.technical}%</td>
                    <td className="p-4 font-semibold text-brand-secondary">{int.scores.communication}%</td>
                    <td className="p-4 font-semibold text-brand-orange">{int.scores.confidence}%</td>
                    <td className="p-4 font-bold text-brand-green">{int.overallScore}%</td>
                    <td className="p-4 font-medium">{int.date}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    );
  };

  const renderActiveWorkspace = () => {
    if (user?.role === 'admin') {
      if (activeView === 'health' || activeView === 'jobs' || activeView === 'post_job') {
        return <AdminDashboard activeSubView={activeView} />;
      }
      return <AdminDashboard activeSubView="health" />;
    }

    if (user?.role === 'recruiter') {
      if (activeView === 'pipeline') {
        return <RecruiterDashboard />;
      }
      if (activeView === 'interviews') {
        return renderRecruiterInterviews();
      }
      if (activeView === 'logs') {
        return <AdminDashboard activeSubView="logs" />;
      }
      return <RecruiterDashboard />;
    }

    // Candidate or Unauthenticated Browsing
    switch (activeView) {
      case 'jobs':
        return <JobsTab onOpenLogin={() => setLoginModalOpen(true)} />;
      case 'challenges':
        return <CodingChallengeTab onOpenLogin={() => setLoginModalOpen(true)} />;
      case 'interview':
        return <MockInterviewTab onOpenLogin={() => setLoginModalOpen(true)} />;
      case 'progress':
        return (
          <CandidateDashboard 
            onOpenLogin={() => setLoginModalOpen(true)} 
            onSwitchTab={(tab) => {
              if (tab === 'jobs') setActiveView('jobs');
              else if (tab === 'hackathons') setActiveView('challenges');
              else setActiveView('progress');
            }}
          />
        );
      default:
        return <JobsTab onOpenLogin={() => setLoginModalOpen(true)} />;
    }
  };

  const pageVariants = {
    initial: { opacity: 0 },
    animate: { opacity: 1, transition: { duration: 0.25 } },
    exit: { opacity: 0, transition: { duration: 0.2 } }
  };

  return (
    <div className="flex flex-col min-h-screen bg-brand-bgSecondary text-brand-textPrimary relative antialiased">
      <AnimatePresence mode="wait">
        {currentPage === 'landing' ? (
          /* PUBLIC LANDING PAGE */
          <motion.div
            key="landing"
            variants={pageVariants}
            initial="initial"
            animate="animate"
            exit="exit"
          >
            <Navbar 
              activeTab={null} 
              setActiveTab={() => {}} 
              onOpenLogin={() => setLoginModalOpen(true)}
              setCurrentPage={setCurrentPage}
            />
            <LandingPage 
              onGetStarted={handleGetStarted}
              onOpenLogin={() => setLoginModalOpen(true)}
            />
            {/* Footer Area */}
            <footer className="border-t border-brand-border py-12 mt-16 bg-white saas-shadow-sm">
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-brand-textMuted">
                <div>
                  &copy; 2026 HIRE.AI Inc. Built for Enterprise Recruitment Excellence.
                </div>
                <div className="flex items-center gap-6">
                  <button
                    onClick={() => {
                      if(confirm("This will clear all changes and log you out. Proceed?")) {
                        resetDemoData();
                        setCurrentPage('landing');
                        alert("Demo states successfully reset!");
                      }
                    }}
                    className="flex items-center gap-1.5 hover:text-brand-accent transition text-brand-textMuted font-medium"
                  >
                    <RefreshCw className="w-3.5 h-3.5" />
                    Reset Demo States
                  </button>
                  <span className="cursor-default font-medium">Version 1.0.0</span>
                </div>
              </div>
            </footer>
          </motion.div>
        ) : (
          /* WORKSPACE SIDEBAR LAYOUT */
          <motion.div
            key="workspace"
            variants={pageVariants}
            initial="initial"
            animate="animate"
            exit="exit"
            className="flex flex-row min-h-screen w-full relative"
          >
            {/* Sidebar Pane */}
            <aside className={`fixed inset-y-0 left-0 z-30 w-64 bg-white border-r border-brand-border transform transition-transform duration-200 lg:translate-x-0 lg:static lg:inset-auto shrink-0 flex flex-col justify-between saas-shadow-sm ${
              sidebarOpen ? 'translate-x-0' : '-translate-x-full'
            }`}>
              <div>
                {/* Logo and Brand */}
                <div className="h-16 sm:h-20 border-b border-brand-border flex items-center px-6 justify-between">
                  <div 
                    onClick={() => { setCurrentPage('landing'); }}
                    className="flex items-center gap-2 cursor-pointer select-none"
                  >
                    <div className="w-7 h-7 rounded-lg bg-gradient-to-tr from-brand-primary to-brand-secondary flex items-center justify-center font-bold text-white saas-shadow">
                      H
                    </div>
                    <span className="font-sans font-extrabold text-lg tracking-wider text-brand-textPrimary">
                      HIRE<span className="text-brand-primary">.AI</span>
                    </span>
                  </div>
                  <button onClick={() => setSidebarOpen(false)} className="lg:hidden text-brand-textMuted hover:text-brand-textPrimary">
                    <X className="w-5 h-5" />
                  </button>
                </div>

                {/* User Role Card */}
                <div className="p-4 border-b border-brand-border bg-brand-bgSecondary/40">
                  {user ? (
                    <div className="flex items-center gap-3">
                      <div className="w-9 h-9 rounded-full bg-gradient-to-tr from-brand-primary to-brand-secondary flex items-center justify-center text-white font-bold text-sm shrink-0">
                        {user.name.split(' ').map(n => n[0]).join('')}
                      </div>
                      <div className="truncate">
                        <div className="text-xs font-bold text-brand-textPrimary truncate">{user.name}</div>
                        <div className="flex items-center gap-1 mt-0.5">
                          {user.role === 'admin' && (
                            <span className="text-[8px] font-extrabold text-brand-accent uppercase bg-brand-accent/10 py-0.5 px-1.5 rounded border border-brand-accent/20">Admin</span>
                          )}
                          {user.role === 'recruiter' && (
                            <span className="text-[8px] font-extrabold text-brand-primary uppercase bg-brand-primary/10 py-0.5 px-1.5 rounded border border-brand-primary/20">Recruiter</span>
                          )}
                          {user.role === 'candidate' && (
                            <span className="text-[8px] font-extrabold text-brand-secondary uppercase bg-brand-secondary/10 py-0.5 px-1.5 rounded border border-brand-secondary/20">Candidate</span>
                          )}
                        </div>
                      </div>
                    </div>
                  ) : (
                    <button
                      onClick={() => setLoginModalOpen(true)}
                      className="w-full flex items-center justify-center gap-1.5 bg-brand-primary hover:bg-brand-primary/95 text-white font-bold py-2.5 rounded-xl transition text-xs saas-shadow-sm"
                    >
                      <LogIn className="w-3.5 h-3.5" /> Sign In Demo
                    </button>
                  )}
                </div>

                {/* Sidebar Navigation Items */}
                <nav className="p-4 space-y-1">
                  {user?.role === 'admin' ? (
                    /* Admin links */
                    <>
                      <button
                        onClick={() => handleSidebarClick('health')}
                        className={`w-full flex items-center gap-2.5 px-4 py-2.5 rounded-xl text-xs font-bold transition-saas ${
                          activeView === 'health' ? 'bg-brand-primary/10 text-brand-primary border border-brand-primary/15' : 'text-brand-textMuted hover:bg-brand-bgSecondary hover:text-brand-textPrimary border border-transparent'
                        }`}
                      >
                        <Cpu className="w-4 h-4" /> System Health
                      </button>
                      <button
                        onClick={() => handleSidebarClick('jobs')}
                        className={`w-full flex items-center gap-2.5 px-4 py-2.5 rounded-xl text-xs font-bold transition-saas ${
                          activeView === 'jobs' ? 'bg-brand-primary/10 text-brand-primary border border-brand-primary/15' : 'text-brand-textMuted hover:bg-brand-bgSecondary hover:text-brand-textPrimary border border-transparent'
                        }`}
                      >
                        <Briefcase className="w-4 h-4" /> Job Directories
                      </button>
                      <button
                        onClick={() => handleSidebarClick('post_job')}
                        className={`w-full flex items-center gap-2.5 px-4 py-2.5 rounded-xl text-xs font-bold transition-saas ${
                          activeView === 'post_job' ? 'bg-brand-primary/10 text-brand-primary border border-brand-primary/15' : 'text-brand-textMuted hover:bg-brand-bgSecondary hover:text-brand-textPrimary border border-transparent'
                        }`}
                      >
                        <Layout className="w-4 h-4" /> Post New Job
                      </button>
                    </>
                  ) : user?.role === 'recruiter' ? (
                    /* Recruiter links */
                    <>
                      <button
                        onClick={() => handleSidebarClick('pipeline')}
                        className={`w-full flex items-center gap-2.5 px-4 py-2.5 rounded-xl text-xs font-bold transition-saas ${
                          activeView === 'pipeline' ? 'bg-brand-primary/10 text-brand-primary border border-brand-primary/15' : 'text-brand-textMuted hover:bg-brand-bgSecondary hover:text-brand-textPrimary border border-transparent'
                        }`}
                      >
                        <Award className="w-4 h-4" /> Sourcing Pipeline
                      </button>
                      <button
                        onClick={() => handleSidebarClick('interviews')}
                        className={`w-full flex items-center gap-2.5 px-4 py-2.5 rounded-xl text-xs font-bold transition-saas ${
                          activeView === 'interviews' ? 'bg-brand-primary/10 text-brand-primary border border-brand-primary/15' : 'text-brand-textMuted hover:bg-brand-bgSecondary hover:text-brand-textPrimary border border-transparent'
                        }`}
                      >
                        <Brain className="w-4 h-4" /> Mock Evaluations
                      </button>
                      <button
                        onClick={() => handleSidebarClick('logs')}
                        className={`w-full flex items-center gap-2.5 px-4 py-2.5 rounded-xl text-xs font-bold transition-saas ${
                          activeView === 'logs' ? 'bg-brand-primary/10 text-brand-primary border border-brand-primary/15' : 'text-brand-textMuted hover:bg-brand-bgSecondary hover:text-brand-textPrimary border border-transparent'
                        }`}
                      >
                        <ShieldAlert className="w-4 h-4" /> System Node Logs
                      </button>
                    </>
                  ) : (
                    /* Candidate or Unauthenticated links */
                    <>
                      <button
                        onClick={() => handleSidebarClick('jobs')}
                        className={`w-full flex items-center gap-2.5 px-4 py-2.5 rounded-xl text-xs font-bold transition-saas ${
                          activeView === 'jobs' ? 'bg-brand-primary/10 text-brand-primary border border-brand-primary/15' : 'text-brand-textMuted hover:bg-brand-bgSecondary hover:text-brand-textPrimary border border-transparent'
                        }`}
                      >
                        <Briefcase className="w-4 h-4" /> Open Positions
                      </button>
                      <button
                        onClick={() => handleSidebarClick('challenges')}
                        className={`w-full flex items-center gap-2.5 px-4 py-2.5 rounded-xl text-xs font-bold transition-saas ${
                          activeView === 'challenges' ? 'bg-brand-primary/10 text-brand-primary border border-brand-primary/15' : 'text-brand-textMuted hover:bg-brand-bgSecondary hover:text-brand-textPrimary border border-transparent'
                        }`}
                      >
                        <Trophy className="w-4 h-4" /> Timed Challenges
                      </button>
                      <button
                        onClick={() => handleSidebarClick('interview')}
                        className={`w-full flex items-center gap-2.5 px-4 py-2.5 rounded-xl text-xs font-bold transition-saas ${
                          activeView === 'interview' ? 'bg-brand-primary/10 text-brand-primary border border-brand-primary/15' : 'text-brand-textMuted hover:bg-brand-bgSecondary hover:text-brand-textPrimary border border-transparent'
                        }`}
                      >
                        <Brain className="w-4 h-4" /> AI Mock Interview
                      </button>
                      <button
                        onClick={() => handleSidebarClick('progress')}
                        className={`w-full flex items-center gap-2.5 px-4 py-2.5 rounded-xl text-xs font-bold transition-saas ${
                          activeView === 'progress' ? 'bg-brand-primary/10 text-brand-primary border border-brand-primary/15' : 'text-brand-textMuted hover:bg-brand-bgSecondary hover:text-brand-textPrimary border border-transparent'
                        }`}
                      >
                        <BarChart2 className="w-4 h-4" /> My Progress & Profile
                      </button>
                    </>
                  )}
                </nav>
              </div>

              {/* Sidebar Footer Controls */}
              <div className="p-4 border-t border-brand-border space-y-2">
                <button
                  onClick={() => {
                    if(confirm("Reset all matching indices and local changes?")) {
                      resetDemoData();
                      setCurrentPage('landing');
                      alert("Demo states successfully reset!");
                    }
                  }}
                  className="w-full flex items-center justify-center gap-1 bg-brand-bgSecondary hover:bg-brand-accent/10 border border-brand-border rounded-xl py-2 text-[10px] text-brand-textMuted hover:text-brand-accent font-bold transition-all"
                >
                  <RefreshCw className="w-3 h-3 animate-spin-hover" /> Reset states
                </button>

                {user && (
                  <button
                    onClick={logout}
                    className="w-full flex items-center justify-center gap-1 bg-brand-bgSecondary hover:bg-brand-accent/10 border border-brand-border rounded-xl py-2 text-[10px] text-brand-textMuted hover:text-brand-accent font-bold transition-all"
                  >
                    <LogOut className="w-3 h-3" /> Sign Out
                  </button>
                )}
              </div>
            </aside>

            {/* Mobile Backdrop overlay */}
            {sidebarOpen && (
              <div onClick={() => setSidebarOpen(false)} className="fixed inset-0 z-20 bg-slate-900/40 backdrop-blur-xs lg:hidden" />
            )}

            {/* Right Main Pane */}
            <div className="flex-grow flex flex-col min-h-screen overflow-x-hidden">
              {/* Header toolbar */}
              <header className="h-16 sm:h-20 bg-white border-b border-brand-border flex items-center justify-between px-6 sticky top-0 z-10 saas-shadow-sm">
                <div className="flex items-center gap-3">
                  <button onClick={() => setSidebarOpen(true)} className="lg:hidden text-brand-textMuted hover:text-brand-textPrimary">
                    <Menu className="w-5 h-5" />
                  </button>
                  <div className="text-xs font-bold text-brand-textMuted uppercase tracking-wider flex items-center gap-1.5">
                    <span>HIRE.AI Workspace</span>
                    <span>/</span>
                    <span className="text-brand-textPrimary capitalize">{activeView.replace('_', ' ')}</span>
                  </div>
                </div>

                <div className="flex items-center gap-4">
                  <button
                    onClick={() => setCurrentPage('landing')}
                    className="text-xs font-semibold text-brand-primary hover:underline"
                  >
                    Landing Homepage
                  </button>
                  {user ? (
                    <button
                      onClick={logout}
                      className="bg-brand-bgSecondary hover:bg-brand-accent/10 border border-brand-border hover:border-brand-accent/20 rounded-xl px-4 py-2 text-xs font-bold text-brand-textMuted hover:text-brand-accent transition-all duration-200 flex items-center gap-1"
                    >
                      <LogOut className="w-3.5 h-3.5" /> Logout
                    </button>
                  ) : (
                    <button
                      onClick={() => setLoginModalOpen(true)}
                      className="bg-brand-primary hover:bg-brand-primary/90 text-white font-bold py-2 px-4 rounded-xl transition text-xs saas-shadow-sm flex items-center gap-1"
                    >
                      <LogIn className="w-3.5 h-3.5" /> Sign In
                    </button>
                  )}
                </div>
              </header>

              {/* Main Content Workspace viewport */}
              <main className="flex-grow p-4 sm:p-6 lg:p-8 bg-brand-bgSecondary">
                {renderActiveWorkspace()}
              </main>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Authentication Modal popup */}
      <LoginModal 
        isOpen={loginModalOpen} 
        onClose={() => setLoginModalOpen(false)} 
      />
    </div>
  );
}
