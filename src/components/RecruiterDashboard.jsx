import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Users, CheckCircle2, XCircle, Clock, Search, ArrowUpDown, 
  Sparkles, Award, TrendingUp, Compass, Heart, AlertCircle, ShieldAlert 
} from 'lucide-react';

export default function RecruiterDashboard() {
  const { candidates, updateCandidateStatus } = useAuth();
  const [selectedCandidateId, setSelectedCandidateId] = useState(candidates[0]?.id || null);
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState('all'); // all, shortlisted, in_progress, rejected
  const [sortBy, setSortBy] = useState('matchScore'); // matchScore, experience, endorsements, trajectory, trainability

  // Filter and Sort Candidates
  const filteredCandidates = candidates
    .filter(c => {
      const matchesSearch = c.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                            c.role.toLowerCase().includes(searchQuery.toLowerCase()) ||
                            c.skills.some(s => s.toLowerCase().includes(searchQuery.toLowerCase()));
      const matchesStatus = statusFilter === 'all' || c.status === statusFilter;
      return matchesSearch && matchesStatus;
    })
    .sort((a, b) => {
      if (sortBy === 'matchScore') return b.matchScore - a.matchScore;
      if (sortBy === 'experience') return b.experience - a.experience;
      if (sortBy === 'endorsements') return b.endorsements - a.endorsements;
      if (sortBy === 'trajectory') return b.careerTrajectoryScore.score - a.careerTrajectoryScore.score;
      if (sortBy === 'trainability') return b.skillGapTrainability.score - a.skillGapTrainability.score;
      return 0;
    });

  const selectedCandidate = candidates.find(c => c.id === selectedCandidateId) || filteredCandidates[0];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Dashboard Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
        <div className="glass-panel p-4 rounded-xl flex items-center justify-between">
          <div>
            <div className="text-xs text-brand-textMuted font-medium uppercase tracking-wider">Total Candidates</div>
            <div className="text-2xl font-bold text-white mt-1">{candidates.length}</div>
          </div>
          <Users className="w-8 h-8 text-brand-primary/40" />
        </div>
        <div className="glass-panel p-4 rounded-xl flex items-center justify-between">
          <div>
            <div className="text-xs text-brand-textMuted font-medium uppercase tracking-wider">Shortlisted</div>
            <div className="text-2xl font-bold text-brand-secondary mt-1">
              {candidates.filter(c => c.status === 'shortlisted').length}
            </div>
          </div>
          <CheckCircle2 className="w-8 h-8 text-brand-secondary/40" />
        </div>
        <div className="glass-panel p-4 rounded-xl flex items-center justify-between">
          <div>
            <div className="text-xs text-brand-textMuted font-medium uppercase tracking-wider">In Progress</div>
            <div className="text-2xl font-bold text-blue-400 mt-1">
              {candidates.filter(c => c.status === 'in_progress').length}
            </div>
          </div>
          <Clock className="w-8 h-8 text-blue-400/40" />
        </div>
        <div className="glass-panel p-4 rounded-xl flex items-center justify-between">
          <div>
            <div className="text-xs text-brand-textMuted font-medium uppercase tracking-wider">Rejected</div>
            <div className="text-2xl font-bold text-brand-accent mt-1">
              {candidates.filter(c => c.status === 'rejected').length}
            </div>
          </div>
          <XCircle className="w-8 h-8 text-brand-accent/40" />
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Left Column: List of candidates */}
        <div className="lg:col-span-1 space-y-4">
          <div className="glass-panel p-4 rounded-2xl space-y-3">
            {/* Search Bar */}
            <div className="relative">
              <Search className="absolute left-3 top-3 w-4 h-4 text-brand-textMuted" />
              <input
                type="text"
                placeholder="Search candidates, skills..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full bg-white/5 border border-white/10 rounded-xl py-2 pl-9 pr-4 text-white placeholder-brand-textMuted focus:outline-none focus:border-brand-primary/70 transition text-xs"
              />
            </div>

            {/* Sort & Status Selectors */}
            <div className="grid grid-cols-2 gap-2">
              <div>
                <label className="block text-[10px] text-brand-textMuted uppercase font-bold tracking-wider mb-1">Status</label>
                <select
                  value={statusFilter}
                  onChange={(e) => setStatusFilter(e.target.value)}
                  className="w-full bg-white/5 border border-white/10 rounded-xl p-2 text-white focus:outline-none text-[11px] cursor-pointer"
                >
                  <option value="all">All Statuses</option>
                  <option value="shortlisted">Shortlisted</option>
                  <option value="in_progress">In Progress</option>
                  <option value="rejected">Rejected</option>
                </select>
              </div>

              <div>
                <label className="block text-[10px] text-brand-textMuted uppercase font-bold tracking-wider mb-1">Sort By</label>
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  className="w-full bg-white/5 border border-white/10 rounded-xl p-2 text-white focus:outline-none text-[11px] cursor-pointer"
                >
                  <option value="matchScore">Match Score</option>
                  <option value="experience">Experience</option>
                  <option value="endorsements">Endorsements</option>
                  <option value="trajectory">Trajectory Score</option>
                  <option value="trainability">Trainability</option>
                </select>
              </div>
            </div>
          </div>

          {/* Candidates Scrollable List */}
          <div className="space-y-3 max-h-[500px] overflow-y-auto pr-1">
            {filteredCandidates.length === 0 ? (
              <div className="glass-panel p-8 text-center text-xs text-brand-textMuted rounded-xl">
                No candidates match the filter parameters.
              </div>
            ) : (
              filteredCandidates.map(cand => {
                const isSelected = selectedCandidate?.id === cand.id;
                return (
                  <motion.div
                    key={cand.id}
                    layout="position"
                    onClick={() => setSelectedCandidateId(cand.id)}
                    className={`glass-panel p-4 rounded-xl cursor-pointer border transition-all duration-200 ${
                      isSelected 
                        ? 'border-brand-primary bg-brand-primary/5 shadow-md shadow-brand-primary/5' 
                        : 'border-white/5 hover:border-white/10'
                    }`}
                  >
                    <div className="flex justify-between items-start">
                      <div>
                        <h4 className="font-bold text-sm text-white">{cand.name}</h4>
                        <p className="text-xs text-brand-textMuted mt-0.5">{cand.role}</p>
                        <div className="text-[10px] text-brand-textMuted mt-1">Exp: {cand.experience} yrs</div>
                      </div>
                      <div className="flex flex-col items-end gap-1.5">
                        <span className={`text-xs font-bold ${
                          cand.matchScore >= 90 ? 'text-brand-secondary' : 
                          cand.matchScore >= 75 ? 'text-brand-primary' : 
                          cand.matchScore >= 60 ? 'text-orange-400' : 'text-brand-accent'
                        }`}>
                          {cand.matchScore}% Match
                        </span>
                        <span className={`text-[8px] font-bold uppercase py-0.5 px-2 rounded-full border ${
                          cand.status === 'shortlisted' ? 'bg-brand-secondary/15 border-brand-secondary/30 text-brand-secondary' :
                          cand.status === 'in_progress' ? 'bg-blue-400/15 border-blue-400/30 text-blue-400' :
                          'bg-brand-accent/15 border-brand-accent/30 text-brand-accent'
                        }`}>
                          {cand.status.replace('_', ' ')}
                        </span>
                      </div>
                    </div>
                  </motion.div>
                );
              })
            )}
          </div>
        </div>

        {/* Right Column: 5 AI Recruitment features details */}
        <div className="lg:col-span-2">
          {selectedCandidate ? (
            <motion.div
              key={selectedCandidate.id}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              className="space-y-6"
            >
              {/* Candidate Info Header */}
              <div className="glass-panel p-6 rounded-2xl relative overflow-hidden flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                <div className="absolute top-0 right-0 w-24 h-24 bg-brand-primary/10 rounded-full blur-2xl pointer-events-none" />
                <div className="flex items-center gap-4">
                  <div className="w-14 h-14 rounded-full bg-gradient-to-tr from-brand-primary to-brand-secondary flex items-center justify-center text-white font-extrabold text-xl">
                    {selectedCandidate.name.split(' ').map(n => n[0]).join('')}
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-white">{selectedCandidate.name}</h3>
                    <p className="text-xs text-brand-primary mt-0.5">{selectedCandidate.role} • {selectedCandidate.company}</p>
                    <div className="text-[10px] text-brand-textMuted mt-1">
                      GitHub Activity: <span className="font-semibold text-white capitalize">{selectedCandidate.githubActivity}</span> | Endorsements: <span className="font-semibold text-white">{selectedCandidate.endorsements}</span>
                    </div>
                  </div>
                </div>

                {/* Status Toggles */}
                <div className="flex items-center gap-2 w-full sm:w-auto mt-2 sm:mt-0 pt-4 sm:pt-0 border-t sm:border-t-0 border-white/5">
                  <button
                    onClick={() => updateCandidateStatus(selectedCandidate.id, 'shortlisted')}
                    className={`flex-grow sm:flex-none text-[10px] font-bold uppercase py-2 px-3.5 rounded-lg border transition ${
                      selectedCandidate.status === 'shortlisted'
                        ? 'bg-brand-secondary border-brand-secondary text-white'
                        : 'bg-white/5 border-white/5 hover:border-brand-secondary/30 text-brand-textMuted hover:text-brand-secondary'
                    }`}
                  >
                    Shortlist
                  </button>
                  <button
                    onClick={() => updateCandidateStatus(selectedCandidate.id, 'in_progress')}
                    className={`flex-grow sm:flex-none text-[10px] font-bold uppercase py-2 px-3.5 rounded-lg border transition ${
                      selectedCandidate.status === 'in_progress'
                        ? 'bg-blue-500 border-blue-500 text-white'
                        : 'bg-white/5 border-white/5 hover:border-blue-400/30 text-brand-textMuted hover:text-blue-400'
                    }`}
                  >
                    In Progress
                  </button>
                  <button
                    onClick={() => updateCandidateStatus(selectedCandidate.id, 'rejected')}
                    className={`flex-grow sm:flex-none text-[10px] font-bold uppercase py-2 px-3.5 rounded-lg border transition ${
                      selectedCandidate.status === 'rejected'
                        ? 'bg-brand-accent border-brand-accent text-white'
                        : 'bg-white/5 border-white/5 hover:border-brand-accent/30 text-brand-textMuted hover:text-brand-accent'
                    }`}
                  >
                    Reject
                  </button>
                </div>
              </div>

              {/* 5 Unique Features Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                
                {/* 1. Career Trajectory Score */}
                <div className="glass-panel p-5 rounded-xl space-y-3">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <TrendingUp className="w-4.5 h-4.5 text-brand-secondary" />
                      <h4 className="text-xs font-bold text-white uppercase tracking-wider">Career Trajectory</h4>
                    </div>
                    <span className="text-[10px] bg-brand-secondary/20 text-brand-secondary py-0.5 px-2 rounded font-bold uppercase">
                      {selectedCandidate.careerTrajectoryScore.rank}
                    </span>
                  </div>
                  <div className="flex items-baseline gap-1">
                    <span className="text-3xl font-extrabold text-white">{selectedCandidate.careerTrajectoryScore.score}</span>
                    <span className="text-xs text-brand-textMuted">/100</span>
                  </div>
                  <p className="text-[11px] text-brand-textMuted leading-relaxed">
                    {selectedCandidate.careerTrajectoryScore.analysis}
                  </p>
                </div>

                {/* 2. Skill Gap + Trainability Score */}
                <div className="glass-panel p-5 rounded-xl space-y-3">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <Compass className="w-4.5 h-4.5 text-brand-primary" />
                      <h4 className="text-xs font-bold text-white uppercase tracking-wider">Trainability Index</h4>
                    </div>
                    <span className="text-xs font-bold text-white">{selectedCandidate.skillGapTrainability.score} / 10</span>
                  </div>
                  <div className="space-y-1">
                    <div className="text-[10px] text-brand-accent font-bold uppercase tracking-wider">Identified Skill Gaps:</div>
                    <div className="flex flex-wrap gap-1">
                      {selectedCandidate.skillGapTrainability.missingSkills.map((s, i) => (
                        <span key={i} className="text-[9px] bg-brand-accent/15 border border-brand-accent/20 text-brand-accent py-0.5 px-1.5 rounded">
                          {s}
                        </span>
                      ))}
                    </div>
                  </div>
                  <p className="text-[11px] text-brand-textMuted leading-relaxed">
                    {selectedCandidate.skillGapTrainability.trainabilityText}
                  </p>
                </div>

                {/* 3. Explain Like a Recruiter Generator */}
                <div className="glass-panel p-5 rounded-xl md:col-span-2 border-brand-primary/20 bg-brand-primary/5 space-y-3">
                  <div className="flex items-center gap-2">
                    <Sparkles className="w-5 h-5 text-brand-primary" />
                    <h4 className="text-xs font-bold text-white uppercase tracking-wider">"Explain Like a Recruiter" AI Summary</h4>
                  </div>
                  <p className="text-xs text-brand-textMuted leading-relaxed italic">
                    "{selectedCandidate.explainLikeARecruiter}"
                  </p>
                </div>

                {/* 4. Role Fit Breakdown (Radar/Bar rating) */}
                <div className="glass-panel p-5 rounded-xl md:col-span-2 space-y-4">
                  <div className="flex items-center gap-2">
                    <ShieldAlert className="w-4.5 h-4.5 text-brand-primary" />
                    <h4 className="text-xs font-bold text-white uppercase tracking-wider">Role Fit Breakdown</h4>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {/* Progress bars */}
                    <div className="space-y-2">
                      <div>
                        <div className="flex justify-between text-[11px] mb-1">
                          <span className="text-brand-textMuted">Technical Skill Index</span>
                          <span className="text-white font-bold">{selectedCandidate.roleFitBreakdown.technical}%</span>
                        </div>
                        <div className="w-full bg-white/5 rounded-full h-1.5 overflow-hidden">
                          <div className="bg-brand-primary h-1.5 rounded-full" style={{ width: `${selectedCandidate.roleFitBreakdown.technical}%` }} />
                        </div>
                      </div>
                      <div>
                        <div className="flex justify-between text-[11px] mb-1">
                          <span className="text-brand-textMuted">Leadership Ability</span>
                          <span className="text-white font-bold">{selectedCandidate.roleFitBreakdown.leadership}%</span>
                        </div>
                        <div className="w-full bg-white/5 rounded-full h-1.5 overflow-hidden">
                          <div className="bg-brand-secondary h-1.5 rounded-full" style={{ width: `${selectedCandidate.roleFitBreakdown.leadership}%` }} />
                        </div>
                      </div>
                    </div>

                    <div className="space-y-2">
                      <div>
                        <div className="flex justify-between text-[11px] mb-1">
                          <span className="text-brand-textMuted">Growth Mindset</span>
                          <span className="text-white font-bold">{selectedCandidate.roleFitBreakdown.mindset}%</span>
                        </div>
                        <div className="w-full bg-white/5 rounded-full h-1.5 overflow-hidden">
                          <div className="bg-brand-primary h-1.5 rounded-full" style={{ width: `${selectedCandidate.roleFitBreakdown.mindset}%` }} />
                        </div>
                      </div>
                      <div>
                        <div className="flex justify-between text-[11px] mb-1">
                          <span className="text-brand-textMuted">Domain Knowledge</span>
                          <span className="text-white font-bold">{selectedCandidate.roleFitBreakdown.domain}%</span>
                        </div>
                        <div className="w-full bg-white/5 rounded-full h-1.5 overflow-hidden">
                          <div className="bg-brand-secondary h-1.5 rounded-full" style={{ width: `${selectedCandidate.roleFitBreakdown.domain}%` }} />
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* 5. Hidden Talent Detection */}
                <div className="glass-panel p-5 rounded-xl md:col-span-2 space-y-2 border-brand-secondary/20 bg-brand-secondary/5">
                  <div className="flex items-center gap-2">
                    <Award className="w-4.5 h-4.5 text-brand-secondary animate-bounce" />
                    <h4 className="text-xs font-bold text-white uppercase tracking-wider">Hidden Talent Detected</h4>
                  </div>
                  <div>
                    <h5 className="text-xs font-bold text-white">{selectedCandidate.hiddenTalent.title}</h5>
                    <p className="text-[11px] text-brand-textMuted leading-relaxed mt-1">
                      {selectedCandidate.hiddenTalent.description}
                    </p>
                  </div>
                </div>

              </div>

              {/* Skills Tags */}
              <div className="glass-panel p-5 rounded-xl">
                <h4 className="text-xs font-bold text-brand-textMuted uppercase tracking-wider mb-3">Skills Inventory</h4>
                <div className="flex flex-wrap gap-1.5">
                  {selectedCandidate.skills.map((s, i) => (
                    <span key={i} className="text-xs bg-white/5 border border-white/5 text-white rounded-lg py-1 px-2.5">
                      {s}
                    </span>
                  ))}
                </div>
              </div>

            </motion.div>
          ) : (
            <div className="glass-panel p-16 text-center text-brand-textMuted rounded-2xl">
              No candidates found matching the active sorting filters.
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
