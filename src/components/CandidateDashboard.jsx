import React from 'react';
import { useAuth } from '../context/AuthContext';
import { motion } from 'framer-motion';
import { 
  CheckCircle2, Clock, MapPin, Award, 
  BookOpen, Sparkles, AlertTriangle, ArrowRight, Zap, Target
} from 'lucide-react';

const GithubIcon = ({ className }) => (
  <svg
    viewBox="0 0 24 24"
    width="16"
    height="16"
    stroke="currentColor"
    strokeWidth="2"
    fill="none"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
  >
    <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
    <path d="M9 18c-4.51 2-5-2-7-2" />
  </svg>
);

export default function CandidateDashboard({ onOpenLogin, onSwitchTab }) {
  const { user, candidates, jobs, appliedJobIds, registerForHackathon, registeredHackathonIds } = useAuth();

  // If candidate is logged in, find their mock profile. 
  // Sarah Jenkins (id: cand_1) represents our logged-in demo candidate.
  const candidateProfile = candidates.find(c => c.name === 'Sarah Jenkins') || candidates[0];

  if (!user || user.role !== 'candidate') {
    return (
      <div className="max-w-4xl mx-auto px-4 py-16 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="glass-panel p-10 rounded-3xl glow-purple max-w-xl mx-auto"
        >
          <Target className="w-16 h-16 text-brand-primary mx-auto mb-6 animate-pulse" />
          <h2 className="text-2xl font-bold text-white mb-3">Track Your Semantic Recruitment Journey</h2>
          <p className="text-brand-textMuted text-sm leading-relaxed mb-8">
            Log in as a candidate to view your real-time ranking metrics, detailed skill gap analysis, AI-driven feedback, and tailored career growth projections.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button
              onClick={onOpenLogin}
              className="bg-brand-primary hover:bg-brand-primary/95 text-white font-bold py-3 px-6 rounded-xl transition text-sm flex items-center justify-center gap-2"
            >
              Sign In as Candidate
            </button>
          </div>
        </motion.div>
      </div>
    );
  }

  // Calculate stats based on context
  const totalApplied = appliedJobIds.length;
  const isAppliedToPrimary = appliedJobIds.includes('job_1');

  // Hardcode timeline stages for Sarah
  const timelineStages = [
    { name: 'Application Received', status: 'completed', date: '2026-06-15', desc: 'Resume submitted successfully.' },
    { name: 'Semantic Mapping', status: 'completed', date: '2026-06-16', desc: 'AI parsed skills and calculated 95% match index.' },
    { name: 'Recruiter Assessment', status: 'current', date: 'In Progress', desc: 'Shortlisted by hiring team. Scheduling video chat.' },
    { name: 'Technical Interview', status: 'pending', date: 'Pending', desc: 'Live coding assessment.' },
    { name: 'Final Decision', status: 'pending', date: 'Pending', desc: 'Offer rollout.' }
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <motion.div
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        className="grid grid-cols-1 lg:grid-cols-3 gap-8"
      >
        {/* Candidate Profile Details */}
        <div className="lg:col-span-1 space-y-6">
          <div className="glass-panel p-6 rounded-2xl relative overflow-hidden">
            <div className="absolute top-0 right-0 w-24 h-24 bg-brand-primary/10 rounded-full blur-2xl" />
            <div className="flex items-center gap-4 mb-6">
              <div className="w-16 h-16 rounded-full bg-gradient-to-tr from-brand-primary to-brand-secondary flex items-center justify-center text-white font-extrabold text-2xl">
                {candidateProfile.name.split(' ').map(n => n[0]).join('')}
              </div>
              <div>
                <h3 className="text-xl font-bold text-white">{candidateProfile.name}</h3>
                <p className="text-sm text-brand-primary font-medium">{candidateProfile.role}</p>
                <div className="flex items-center gap-1.5 text-xs text-brand-textMuted mt-1">
                  <MapPin className="w-3.5 h-3.5" />
                  <span>San Francisco, CA</span>
                </div>
              </div>
            </div>

            <div className="space-y-4 pt-4 border-t border-white/5">
              <div className="flex justify-between items-center text-sm">
                <span className="text-brand-textMuted">Experience:</span>
                <span className="text-white font-semibold">{candidateProfile.experience} Years</span>
              </div>
              <div className="flex justify-between items-center text-sm">
                <span className="text-brand-textMuted">Semantic Match Rating:</span>
                <span className="text-brand-secondary font-bold">{candidateProfile.matchScore}% Match</span>
              </div>
              <div className="flex justify-between items-center text-sm">
                <span className="text-brand-textMuted">GitHub Contributions:</span>
                <span className="text-white capitalize flex items-center gap-1">
                  <GithubIcon className="w-4 h-4" />
                  {candidateProfile.githubActivity}
                </span>
              </div>
              <div className="flex justify-between items-center text-sm">
                <span className="text-brand-textMuted">Endorsements:</span>
                <span className="text-brand-primary font-semibold flex items-center gap-1">
                  <Award className="w-4 h-4" />
                  {candidateProfile.endorsements}
                </span>
              </div>
            </div>
          </div>

          {/* AI Explain Like Recruiter Card */}
          <div className="glass-panel p-6 rounded-2xl bg-brand-primary/5 border-brand-primary/20">
            <div className="flex items-center gap-2 mb-3">
              <Sparkles className="w-5 h-5 text-brand-primary" />
              <h4 className="text-sm font-bold text-white uppercase tracking-wider">AI Recruiter Summary</h4>
            </div>
            <p className="text-xs text-brand-textMuted leading-relaxed italic">
              "{candidateProfile.explainLikeARecruiter}"
            </p>
          </div>

          {/* Trainability Index */}
          <div className="glass-panel p-6 rounded-2xl">
            <div className="flex items-center gap-2 mb-4">
              <Zap className="w-5 h-5 text-brand-secondary" />
              <h4 className="text-sm font-bold text-white uppercase tracking-wider">Trainability Metrics</h4>
            </div>
            <div className="flex items-center gap-4 mb-4">
              <div className="w-16 h-16 rounded-full border-4 border-brand-secondary/30 border-t-brand-secondary flex items-center justify-center font-bold text-white text-lg">
                {candidateProfile.skillGapTrainability.score}
              </div>
              <div>
                <div className="text-xs text-brand-textMuted">Upskilling Velocity</div>
                <div className="text-sm font-semibold text-white mt-0.5">High Adaptability</div>
              </div>
            </div>
            <p className="text-xs text-brand-textMuted leading-relaxed">
              {candidateProfile.skillGapTrainability.trainabilityText}
            </p>
          </div>
        </div>

        {/* Timeline and Skill Gap details */}
        <div className="lg:col-span-2 space-y-6">
          {/* Applications summary */}
          <div className="glass-panel p-6 rounded-2xl">
            <h4 className="text-lg font-bold text-white mb-4">My Applications</h4>
            {totalApplied === 0 ? (
              <div className="text-center py-6">
                <p className="text-sm text-brand-textMuted mb-4">You haven't applied to any roles yet.</p>
                <button
                  onClick={() => onSwitchTab('jobs')}
                  className="inline-flex items-center gap-1.5 text-xs font-bold text-brand-primary hover:text-white transition"
                >
                  Browse Open Positions <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            ) : (
              <div className="space-y-3">
                {appliedJobIds.map(jobId => {
                  const job = jobs.find(j => j.id === jobId);
                  if (!job) return null;
                  return (
                    <div key={job.id} className="flex items-center justify-between p-3 bg-white/5 rounded-xl border border-white/5 hover:border-white/10 transition">
                      <div>
                        <div className="text-sm font-bold text-white">{job.title}</div>
                        <div className="text-xs text-brand-textMuted">{job.company} • {job.location}</div>
                      </div>
                      <span className="text-[10px] font-bold uppercase py-1 px-2.5 bg-brand-primary/20 border border-brand-primary/30 text-brand-primary rounded-full">
                        {candidateProfile.status.replace('_', ' ')}
                      </span>
                    </div>
                  );
                })}
              </div>
            )}
          </div>

          {/* Timeline stage progress */}
          {totalApplied > 0 && (
            <div className="glass-panel p-6 rounded-2xl">
              <h4 className="text-lg font-bold text-white mb-6">Recruitment Progress Flow</h4>
              <div className="space-y-6">
                {timelineStages.map((stage, idx) => (
                  <div key={idx} className="flex gap-4 items-start relative">
                    {/* Connecting line */}
                    {idx < timelineStages.length - 1 && (
                      <div className={`absolute left-3 top-6 w-0.5 h-12 bg-white/10 ${
                        stage.status === 'completed' ? 'bg-brand-secondary/30' : ''
                      }`} />
                    )}

                    <div className="mt-0.5">
                      {stage.status === 'completed' && (
                        <CheckCircle2 className="w-6 h-6 text-brand-secondary shrink-0" />
                      )}
                      {stage.status === 'current' && (
                        <Clock className="w-6 h-6 text-brand-primary shrink-0 animate-pulse" />
                      )}
                      {stage.status === 'pending' && (
                        <div className="w-6 h-6 rounded-full border-2 border-white/10 shrink-0 bg-white/5" />
                      )}
                    </div>

                    <div className="flex-grow">
                      <div className="flex justify-between items-baseline">
                        <h5 className={`text-sm font-bold ${
                          stage.status === 'completed' ? 'text-white' : 
                          stage.status === 'current' ? 'text-brand-primary' : 'text-brand-textMuted'
                        }`}>
                          {stage.name}
                        </h5>
                        <span className="text-[10px] text-brand-textMuted">{stage.date}</span>
                      </div>
                      <p className="text-xs text-brand-textMuted mt-1 leading-relaxed">
                        {stage.desc}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Skill Gaps & Actionable Recommendations */}
          <div className="glass-panel p-6 rounded-2xl">
            <h4 className="text-lg font-bold text-white mb-4">Skill Assessment & Gaps</h4>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <h5 className="text-xs font-bold uppercase tracking-wider text-brand-textMuted mb-3">Matching Skills</h5>
                <div className="flex flex-wrap gap-2">
                  {candidateProfile.skills.map((skill, i) => (
                    <span key={i} className="text-xs bg-brand-secondary/15 border border-brand-secondary/30 text-brand-secondary rounded-lg py-1 px-2.5 font-medium">
                      {skill}
                    </span>
                  ))}
                </div>
              </div>

              <div>
                <div className="flex items-center gap-1.5 mb-3">
                  <AlertTriangle className="w-4 h-4 text-brand-accent animate-pulse" />
                  <h5 className="text-xs font-bold uppercase tracking-wider text-brand-accent">Target Gaps</h5>
                </div>
                <div className="flex flex-wrap gap-2 mb-4">
                  {candidateProfile.skillGapTrainability.missingSkills.map((skill, i) => (
                    <span key={i} className="text-xs bg-brand-accent/15 border border-brand-accent/30 text-brand-accent rounded-lg py-1 px-2.5 font-medium">
                      {skill}
                    </span>
                  ))}
                </div>
                <p className="text-xs text-brand-textMuted leading-relaxed">
                  Completing the upcoming hackathons will automatically test and verify these skills, boosting your profile rank.
                </p>
              </div>
            </div>

            {/* Hackathon Recommendation */}
            <div className="mt-6 p-4 bg-brand-secondary/5 border border-brand-secondary/20 rounded-xl flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
              <div>
                <div className="text-xs font-bold text-brand-secondary uppercase tracking-wider">Recommended Challenge</div>
                <div className="text-sm font-bold text-white mt-1">AI-Rank 2026 Hackathon</div>
                <div className="text-xs text-brand-textMuted mt-0.5">Solve parsing challenges to demonstrate Kubernetes & Redis optimizations.</div>
              </div>
              {registeredHackathonIds.includes('hack_1') ? (
                <span className="bg-brand-secondary/20 text-brand-secondary border border-brand-secondary/30 py-2 px-4 rounded-xl text-xs font-bold">
                  Registered
                </span>
              ) : (
                <button
                  onClick={() => registerForHackathon('hack_1')}
                  className="bg-brand-secondary hover:bg-brand-secondary/90 text-white font-bold py-2 px-4 rounded-xl transition text-xs shrink-0"
                >
                  Register Now
                </button>
              )}
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
