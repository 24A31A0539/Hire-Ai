import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { Search, MapPin, DollarSign, Calendar, Briefcase, ChevronDown, ChevronUp, AlertCircle } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export default function JobsTab({ onOpenLogin }) {
  const { jobs, appliedJobIds, applyToJob, user } = useAuth();
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedSkills, setSelectedSkills] = useState([]);
  const [expandedJobId, setExpandedJobId] = useState(null);

  // List of all unique skills across all jobs for filtering
  const allSkills = Array.from(
    new Set(jobs.flatMap(j => j.requiredSkills))
  ).sort();

  const handleSkillToggle = (skill) => {
    setSelectedSkills(prev => 
      prev.includes(skill) 
        ? prev.filter(s => s !== skill) 
        : [...prev, skill]
    );
  };

  const clearFilters = () => {
    setSearchQuery('');
    setSelectedSkills([]);
  };

  // Filter Jobs
  const filteredJobs = jobs.filter(job => {
    const matchesSearch = 
      job.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      job.company.toLowerCase().includes(searchQuery.toLowerCase()) ||
      job.description.toLowerCase().includes(searchQuery.toLowerCase());
      
    const matchesSkills = 
      selectedSkills.length === 0 ||
      selectedSkills.every(skill => job.requiredSkills.includes(skill));

    return matchesSearch && matchesSkills;
  });

  const handleApplyClick = (jobId) => {
    if (!user) {
      onOpenLogin();
      return;
    }
    if (user.role !== 'candidate') {
      alert("Only candidates can apply to jobs. Please sign in as a Candidate to demo this flow.");
      return;
    }
    applyToJob(jobId);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Search and Filters Bar */}
      <div className="glass-panel p-6 rounded-2xl mb-8 space-y-4">
        <div className="flex flex-col md:flex-row gap-4">
          {/* Search bar */}
          <div className="relative flex-grow">
            <Search className="absolute left-3 top-3 w-5 h-5 text-brand-textMuted" />
            <input
              type="text"
              placeholder="Search by job title, company, or description..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-white/5 border border-white/10 rounded-xl py-2.5 pl-10 pr-4 text-white placeholder-brand-textMuted focus:outline-none focus:border-brand-primary/70 transition text-sm"
            />
          </div>
          {(searchQuery || selectedSkills.length > 0) && (
            <button
              onClick={clearFilters}
              className="text-xs font-semibold text-brand-accent hover:text-brand-accent/80 transition md:self-center"
            >
              Clear All Filters
            </button>
          )}
        </div>

        {/* Skill tags selector */}
        <div>
          <div className="text-xs font-bold text-brand-textMuted uppercase tracking-wider mb-2">Filter by Required Skills</div>
          <div className="flex flex-wrap gap-2 max-h-24 overflow-y-auto pr-2">
            {allSkills.map(skill => {
              const isSelected = selectedSkills.includes(skill);
              return (
                <button
                  key={skill}
                  onClick={() => handleSkillToggle(skill)}
                  className={`text-xs px-3 py-1 rounded-lg border transition-all ${
                    isSelected
                      ? 'bg-brand-primary/20 border-brand-primary text-white font-semibold'
                      : 'bg-white/5 border-white/5 text-brand-textMuted hover:border-white/15'
                  }`}
                >
                  {skill}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Jobs Count */}
      <div className="text-sm text-brand-textMuted mb-4">
        Showing <span className="text-white font-bold">{filteredJobs.length}</span> open positions
      </div>

      {/* Jobs Grid */}
      <div className="grid grid-cols-1 gap-4">
        {filteredJobs.length === 0 ? (
          <div className="glass-panel p-12 text-center rounded-2xl">
            <AlertCircle className="w-12 h-12 text-brand-accent mx-auto mb-4" />
            <h3 className="text-lg font-bold text-white mb-1">No Jobs Found</h3>
            <p className="text-sm text-brand-textMuted">Try modifying your search query or selecting fewer skill filters.</p>
          </div>
        ) : (
          filteredJobs.map(job => {
            const isExpanded = expandedJobId === job.id;
            const hasApplied = appliedJobIds.includes(job.id);
            return (
              <motion.div
                key={job.id}
                layout="position"
                className="glass-panel rounded-2xl p-6 transition-all duration-300 hover:border-white/15"
              >
                <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                  {/* Job Title and details */}
                  <div className="flex-grow">
                    <div className="flex items-center gap-2">
                      <h3 className="text-xl font-bold text-white font-sans">{job.title}</h3>
                      <span className="text-[10px] font-bold py-0.5 px-2 bg-white/5 border border-white/10 rounded-full text-brand-textMuted">
                        {job.experienceRequired}+ Yrs Exp
                      </span>
                    </div>
                    <div className="text-sm font-semibold text-brand-primary mt-1">{job.company}</div>
                    
                    {/* Meta info tags */}
                    <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 mt-3 text-xs text-brand-textMuted">
                      <div className="flex items-center gap-1">
                        <MapPin className="w-3.5 h-3.5 text-brand-secondary" />
                        <span>{job.location}</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <DollarSign className="w-3.5 h-3.5 text-brand-secondary" />
                        <span>{job.salaryRange}</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <Calendar className="w-3.5 h-3.5" />
                        <span>Posted on {job.postedDate}</span>
                      </div>
                    </div>
                  </div>

                  {/* Action buttons */}
                  <div className="flex items-center gap-3 w-full md:w-auto shrink-0 mt-4 md:mt-0">
                    <button
                      onClick={() => setExpandedJobId(isExpanded ? null : job.id)}
                      className="flex items-center justify-center gap-1 border border-white/10 hover:bg-white/5 text-xs text-brand-textMuted hover:text-white rounded-xl py-2.5 px-4 transition w-1/2 md:w-auto"
                    >
                      {isExpanded ? (
                        <>Details <ChevronUp className="w-4 h-4" /></>
                      ) : (
                        <>Details <ChevronDown className="w-4 h-4" /></>
                      )}
                    </button>
                    
                    <button
                      onClick={() => handleApplyClick(job.id)}
                      disabled={hasApplied}
                      className={`py-2.5 px-5 rounded-xl text-xs font-bold transition w-1/2 md:w-auto flex items-center justify-center gap-1.5 ${
                        hasApplied
                          ? 'bg-brand-secondary/20 border border-brand-secondary/30 text-brand-secondary cursor-not-allowed'
                          : 'bg-brand-primary hover:bg-brand-primary/90 text-white shadow-md shadow-brand-primary/10'
                      }`}
                    >
                      {hasApplied ? (
                        <>Applied ✓</>
                      ) : (
                        <><Briefcase className="w-3.5 h-3.5" /> Apply Now</>
                      )}
                    </button>
                  </div>
                </div>

                {/* Skills requirements */}
                <div className="flex flex-wrap gap-1.5 mt-4 pt-4 border-t border-white/5">
                  {job.requiredSkills.map(skill => (
                    <span key={skill} className="text-[10px] bg-white/5 border border-white/5 text-brand-textMuted rounded-md py-0.5 px-2">
                      {skill}
                    </span>
                  ))}
                </div>

                {/* Expandable description panel */}
                <AnimatePresence>
                  {isExpanded && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: "auto" }}
                      exit={{ opacity: 0, height: 0 }}
                      transition={{ duration: 0.3 }}
                      className="overflow-hidden"
                    >
                      <div className="mt-4 pt-4 border-t border-white/5 text-sm text-brand-textMuted leading-relaxed space-y-3">
                        <div className="font-bold text-white uppercase text-xs tracking-wider">Role Description</div>
                        <p>{job.description}</p>
                        <div className="font-bold text-white uppercase text-xs tracking-wider pt-2">Requirements</div>
                        <ul className="list-disc pl-5 space-y-1">
                          <li>Prior experience as {job.title.toLowerCase()} or similar developer roles.</li>
                          <li>Proven proficiency in building stable configurations using: {job.requiredSkills.slice(0, 3).join(', ')}.</li>
                          <li>Excellent team collaboration capabilities and solution architectures ownership.</li>
                        </ul>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            );
          })
        )}
      </div>
    </div>
  );
}
