import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Plus, Trash2, ShieldAlert, Cpu, Network, Database, 
  Settings, AlertTriangle, FileText, CheckCircle2, ChevronRight 
} from 'lucide-react';

export default function AdminDashboard() {
  const { jobs, addJob, deleteJob, candidates, hackathons } = useAuth();
  
  // Job Form States
  const [title, setTitle] = useState('');
  const [company, setCompany] = useState('');
  const [location, setLocation] = useState('');
  const [skillsStr, setSkillsStr] = useState('');
  const [expRequired, setExpRequired] = useState('');
  const [salaryRange, setSalaryRange] = useState('');
  const [description, setDescription] = useState('');
  const [successMsg, setSuccessMsg] = useState('');

  // Handle new job submission
  const handleSubmit = (e) => {
    e.preventDefault();
    setSuccessMsg('');

    if (!title || !company || !location || !skillsStr || !expRequired || !salaryRange || !description) {
      alert("Please fill all fields.");
      return;
    }

    const requiredSkills = skillsStr
      .split(',')
      .map(s => s.trim())
      .filter(s => s.length > 0);

    addJob({
      title,
      company,
      location,
      requiredSkills,
      experienceRequired: parseInt(expRequired) || 0,
      salaryRange,
      description
    });

    setTitle('');
    setCompany('');
    setLocation('');
    setSkillsStr('');
    setExpRequired('');
    setSalaryRange('');
    setDescription('');
    
    setSuccessMsg('Job posting successfully created and propagated to candidates!');
    setTimeout(() => setSuccessMsg(''), 4000);
  };

  // Mocked System Logs
  const systemLogs = [
    { time: '13:48:20', service: 'Semantic Assessment', status: 'success', text: 'Candidate cand_1 (Sarah Jenkins) matching index updated (95%).' },
    { time: '13:42:11', service: 'Sandbox Executor', status: 'success', text: 'Hackathon hack_1 code check finished for team node_runner.' },
    { time: '13:30:05', service: 'APIs Portal', status: 'warning', text: 'Rate limit threshold hit on route /v1/matching/bulk (120 requests/min).' },
    { time: '13:15:40', service: 'Database Core', status: 'success', text: 'Synchronized indices across 3 replicas (latencies: 14ms).' }
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      {/* Admin stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="glass-panel p-4 rounded-xl flex items-center gap-4">
          <Database className="w-8 h-8 text-brand-primary shrink-0" />
          <div>
            <div className="text-[10px] text-brand-textMuted uppercase font-bold tracking-wider">Candidate Registry</div>
            <div className="text-xl font-extrabold text-white mt-0.5">12,847</div>
          </div>
        </div>
        <div className="glass-panel p-4 rounded-xl flex items-center gap-4">
          <ShieldAlert className="w-8 h-8 text-brand-secondary shrink-0" />
          <div>
            <div className="text-[10px] text-brand-textMuted uppercase font-bold tracking-wider">Verification Nodes</div>
            <div className="text-xl font-extrabold text-white mt-0.5">14 active</div>
          </div>
        </div>
        <div className="glass-panel p-4 rounded-xl flex items-center gap-4">
          <Network className="w-8 h-8 text-brand-accent shrink-0 animate-pulse" />
          <div>
            <div className="text-[10px] text-brand-textMuted uppercase font-bold tracking-wider">AI Engine Latency</div>
            <div className="text-xl font-extrabold text-white mt-0.5">48ms avg</div>
          </div>
        </div>
        <div className="glass-panel p-4 rounded-xl flex items-center gap-4">
          <Cpu className="w-8 h-8 text-brand-primary shrink-0" />
          <div>
            <div className="text-[10px] text-brand-textMuted uppercase font-bold tracking-wider">Matching API Uptime</div>
            <div className="text-xl font-extrabold text-white mt-0.5">99.98%</div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Left Columns: Jobs Control & Logs */}
        <div className="lg:col-span-2 space-y-8">
          
          {/* Active Jobs Controller */}
          <div className="glass-panel p-6 rounded-2xl space-y-4">
            <h3 className="text-lg font-bold text-white">Active Job Listings ({jobs.length})</h3>
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs border-collapse">
                <thead>
                  <tr className="border-b border-white/10 text-brand-textMuted font-bold">
                    <th className="pb-3">Title</th>
                    <th className="pb-3">Company</th>
                    <th className="pb-3">Location</th>
                    <th className="pb-3">Experience</th>
                    <th className="pb-3 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/5">
                  {jobs.map(job => (
                    <tr key={job.id} className="text-brand-textMuted hover:text-white hover:bg-white/[0.01] transition">
                      <td className="py-3 font-semibold text-white max-w-[150px] truncate pr-2">{job.title}</td>
                      <td className="py-3">{job.company}</td>
                      <td className="py-3">{job.location}</td>
                      <td className="py-3">{job.experienceRequired} Yrs</td>
                      <td className="py-3 text-right">
                        <button
                          onClick={() => {
                            if(confirm(`Are you sure you want to delete "${job.title}"?`)) {
                              deleteJob(job.id);
                            }
                          }}
                          className="p-1.5 hover:bg-brand-accent/15 border border-transparent hover:border-brand-accent/30 text-brand-accent rounded-lg transition"
                          title="Delete Job"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* System Audit Logs */}
          <div className="glass-panel p-6 rounded-2xl space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-bold text-white flex items-center gap-1.5">
                <Settings className="w-5 h-5 text-brand-primary" /> System Node Logs
              </h3>
              <span className="text-[10px] bg-brand-secondary/20 text-brand-secondary py-0.5 px-2 rounded-full font-bold">
                Live Audits
              </span>
            </div>
            <div className="space-y-3">
              {systemLogs.map((log, i) => (
                <div key={i} className="flex gap-3 text-xs p-2.5 bg-white/5 border border-white/5 rounded-xl">
                  <span className="text-brand-textMuted font-mono shrink-0">{log.time}</span>
                  <span className={`font-bold shrink-0 ${
                    log.status === 'success' ? 'text-brand-secondary' : 'text-brand-accent'
                  }`}>
                    [{log.service}]
                  </span>
                  <span className="text-white font-light truncate">{log.text}</span>
                </div>
              ))}
            </div>
          </div>

        </div>

        {/* Right Column: Add New Job */}
        <div className="lg:col-span-1">
          <div className="glass-panel p-6 rounded-2xl space-y-6 sticky top-24">
            <div className="flex items-center gap-2">
              <Plus className="w-5 h-5 text-brand-primary" />
              <h3 className="text-lg font-bold text-white">Post New Job</h3>
            </div>

            <AnimatePresence>
              {successMsg && (
                <motion.div
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  className="flex items-center gap-2 p-3 bg-brand-secondary/15 border border-brand-secondary/30 rounded-lg text-brand-secondary text-xs"
                >
                  <CheckCircle2 className="w-4 h-4 shrink-0" />
                  <span>{successMsg}</span>
                </motion.div>
              )}
            </AnimatePresence>

            <form onSubmit={handleSubmit} className="space-y-4 text-xs">
              <div>
                <label className="block text-brand-textMuted uppercase font-bold tracking-wider mb-1.5">Job Title</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Senior Backend Engineer"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  className="w-full bg-white/5 border border-white/10 rounded-xl p-2.5 text-white placeholder-brand-textMuted focus:outline-none focus:border-brand-primary/70 transition"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-brand-textMuted uppercase font-bold tracking-wider mb-1.5">Company</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. HIRE.AI"
                    value={company}
                    onChange={(e) => setCompany(e.target.value)}
                    className="w-full bg-white/5 border border-white/10 rounded-xl p-2.5 text-white placeholder-brand-textMuted focus:outline-none focus:border-brand-primary/70 transition"
                  />
                </div>
                <div>
                  <label className="block text-brand-textMuted uppercase font-bold tracking-wider mb-1.5">Location</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Remote / SF"
                    value={location}
                    onChange={(e) => setLocation(e.target.value)}
                    className="w-full bg-white/5 border border-white/10 rounded-xl p-2.5 text-white placeholder-brand-textMuted focus:outline-none focus:border-brand-primary/70 transition"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-brand-textMuted uppercase font-bold tracking-wider mb-1.5">Exp Required (yrs)</label>
                  <input
                    type="number"
                    required
                    placeholder="e.g. 5"
                    value={expRequired}
                    onChange={(e) => setExpRequired(e.target.value)}
                    className="w-full bg-white/5 border border-white/10 rounded-xl p-2.5 text-white placeholder-brand-textMuted focus:outline-none focus:border-brand-primary/70 transition"
                  />
                </div>
                <div>
                  <label className="block text-brand-textMuted uppercase font-bold tracking-wider mb-1.5">Salary Range</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. $140k - $180k"
                    value={salaryRange}
                    onChange={(e) => setSalaryRange(e.target.value)}
                    className="w-full bg-white/5 border border-white/10 rounded-xl p-2.5 text-white placeholder-brand-textMuted focus:outline-none focus:border-brand-primary/70 transition"
                  />
                </div>
              </div>

              <div>
                <label className="block text-brand-textMuted uppercase font-bold tracking-wider mb-1.5">Required Skills (comma-separated)</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. React, Node.js, AWS"
                  value={skillsStr}
                  onChange={(e) => setSkillsStr(e.target.value)}
                  className="w-full bg-white/5 border border-white/10 rounded-xl p-2.5 text-white placeholder-brand-textMuted focus:outline-none focus:border-brand-primary/70 transition"
                />
              </div>

              <div>
                <label className="block text-brand-textMuted uppercase font-bold tracking-wider mb-1.5">Description</label>
                <textarea
                  required
                  rows={4}
                  placeholder="Write clear details about the responsibilities, project metrics, and sandbox expectations..."
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  className="w-full bg-white/5 border border-white/10 rounded-xl p-2.5 text-white placeholder-brand-textMuted focus:outline-none focus:border-brand-primary/70 transition resize-none"
                />
              </div>

              <button
                type="submit"
                className="w-full bg-brand-primary hover:bg-brand-primary/90 text-white font-bold py-3 rounded-xl transition shadow-lg shadow-brand-primary/10 flex items-center justify-center gap-1.5"
              >
                <Plus className="w-4 h-4" /> Create Posting
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
