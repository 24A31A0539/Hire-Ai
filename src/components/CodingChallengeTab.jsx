import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Trophy, Clock, Users, Calendar, Award, CheckCircle2, ChevronRight, Zap,
  ChevronLeft, Code, Play, Send, CheckCircle, HelpCircle, ShieldCheck
} from 'lucide-react';

export default function CodingChallengeTab({ onOpenLogin }) {
  const { 
    user, 
    codingChallenges, 
    registeredChallengeIds, 
    registerForChallenge, 
    submitChallengeCode 
  } = useAuth();
  
  const [selectedChId, setSelectedChId] = useState(null);
  const [codeContent, setCodeContent] = useState('');
  const [activeSubTab, setActiveSubTab] = useState('details'); // details, leaderboard
  const [isTesting, setIsTesting] = useState(false);
  const [testStatus, setTestStatus] = useState(null); // null, 'passed', 'failed'
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [successScore, setSuccessScore] = useState(null);

  const selectedChallenge = codingChallenges.find(c => c.id === selectedChId);
  const isRegistered = selectedChId && registeredChallengeIds.includes(selectedChId);

  // Initialize code template when challenge is selected
  useEffect(() => {
    if (selectedChallenge) {
      setCodeContent(selectedChallenge.starterCode || '');
      setTestStatus(null);
      setIsSubmitted(false);
    }
  }, [selectedChId]);

  const handleRegister = (chId) => {
    if (!user) {
      onOpenLogin();
      return;
    }
    if (user.role !== 'candidate') {
      alert("Only candidates can participate in coding challenges. Please login as a Candidate to participate.");
      return;
    }
    registerForChallenge(chId);
  };

  const handleRunTests = () => {
    setIsTesting(true);
    setTestStatus(null);
    setTimeout(() => {
      setIsTesting(false);
      setTestStatus('passed');
    }, 2000);
  };

  const handleSubmitCode = () => {
    setIsTesting(true);
    setTimeout(() => {
      setIsTesting(false);
      const score = Math.floor(Math.random() * 8) + 92; // 92-100
      const runtime = `${(Math.random() * 3 + 3).toFixed(1)}ms`;
      submitChallengeCode(selectedChId, codeContent, score, runtime);
      setSuccessScore({ score, runtime });
      setIsSubmitted(true);
    }, 2500);
  };

  if (!user || user.role !== 'candidate') {
    return (
      <div className="max-w-4xl mx-auto px-4 py-16 text-center">
        <div className="saas-card p-10 max-w-xl mx-auto space-y-6">
          <Trophy className="w-16 h-16 text-brand-secondary mx-auto mb-4 animate-pulse" />
          <h2 className="text-2xl font-bold text-brand-textPrimary">3-Day Coding Challenges</h2>
          <p className="text-brand-textMuted text-xs leading-relaxed max-w-sm mx-auto font-medium">
            Log in as a candidate to participate in timed engineering challenges. Compete on leaderboards, get AI reviews, and unlock fast-track shortlist credentials.
          </p>
          <button
            onClick={onOpenLogin}
            className="bg-brand-primary hover:bg-brand-primary/90 text-white font-bold py-3 px-6 rounded-xl transition text-xs saas-shadow-sm flex items-center justify-center gap-2 mx-auto"
          >
            Sign In as Candidate
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* 1. List View */}
      {!selectedChId ? (
        <div className="space-y-6">
          <div>
            <h2 className="text-xl font-bold text-brand-textPrimary">Timed Coding Challenges</h2>
            <p className="text-xs text-brand-textMuted mt-1 font-medium">
              Join active 3-Day sandbox optimization matches, pass AI automated validations, and qualify for shortlist eligibility.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {codingChallenges.map(challenge => {
              const active = challenge.isActive;
              return (
                <div 
                  key={challenge.id}
                  className={`saas-card p-6 flex flex-col justify-between space-y-6 border-l-4 relative overflow-hidden ${
                    active ? 'border-l-brand-secondary' : 'border-l-brand-textMuted/40'
                  }`}
                >
                  <div className="space-y-3">
                    <div className="flex justify-between items-start gap-4">
                      <div>
                        <h3 className="font-bold text-sm text-brand-textPrimary">{challenge.title}</h3>
                        <span className={`text-[9px] font-bold uppercase py-0.5 px-2 rounded-full border mt-1.5 inline-block ${
                          active
                            ? 'bg-brand-secondary/10 border-brand-secondary/20 text-brand-secondary'
                            : 'bg-brand-bgSecondary border-brand-border text-brand-textMuted'
                        }`}>
                          {active ? 'Active Challenge' : 'Expired'}
                        </span>
                      </div>
                      <span className="text-xs font-bold text-brand-primary bg-brand-primary/5 py-1 px-3 border border-brand-primary/10 rounded-lg shrink-0">
                        {challenge.prize}
                      </span>
                    </div>

                    <p className="text-xs text-brand-textMuted leading-relaxed line-clamp-3 font-medium">
                      {challenge.description}
                    </p>
                  </div>

                  <div className="border-t border-brand-border pt-4 grid grid-cols-3 gap-2 text-[10px] text-brand-textMuted font-bold uppercase tracking-wide">
                    <div className="flex items-center gap-1">
                      <Clock className="w-3.5 h-3.5 text-brand-primary" />
                      <span>{challenge.endsIn}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <Users className="w-3.5 h-3.5 text-brand-secondary" />
                      <span>{challenge.participantsCount} Joined</span>
                    </div>
                    <div className="text-right">
                      <button
                        onClick={() => setSelectedChId(challenge.id)}
                        className="inline-flex items-center gap-0.5 text-brand-primary hover:underline font-extrabold"
                      >
                        Enter Challenge <ChevronRight className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      ) : (
        /* 2. Workspace View */
        <div className="space-y-6">
          {/* Header Toolbar */}
          <div className="flex items-center justify-between">
            <button 
              onClick={() => setSelectedChId(null)}
              className="flex items-center gap-1 text-xs text-brand-textMuted hover:text-brand-textPrimary font-bold"
            >
              <ChevronLeft className="w-4 h-4" /> Exit Workspace
            </button>
            <div className="flex items-center gap-3">
              <span className="text-[10px] font-bold text-brand-accent bg-brand-accent/10 border border-brand-accent/20 py-1 px-3 rounded-full uppercase flex items-center gap-1">
                <Clock className="w-3.5 h-3.5 animate-pulse" /> Timer: {selectedChallenge.endsIn}
              </span>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            {/* Left Column: Specs / Leaderboard */}
            <div className="lg:col-span-4 saas-card p-6 space-y-6">
              <div className="flex bg-brand-bgSecondary border border-brand-border p-1 rounded-xl w-full">
                <button
                  onClick={() => setActiveSubTab('details')}
                  className={`text-[10px] font-bold uppercase py-2 px-4 rounded-lg w-1/2 transition ${
                    activeSubTab === 'details'
                      ? 'bg-white saas-shadow text-brand-textPrimary'
                      : 'text-brand-textMuted hover:text-brand-textPrimary'
                  }`}
                >
                  Challenge Details
                </button>
                <button
                  onClick={() => setActiveSubTab('leaderboard')}
                  className={`text-[10px] font-bold uppercase py-2 px-4 rounded-lg w-1/2 transition ${
                    activeSubTab === 'leaderboard'
                      ? 'bg-white saas-shadow text-brand-textPrimary'
                      : 'text-brand-textMuted hover:text-brand-textPrimary'
                  }`}
                >
                  Leaderboard
                </button>
              </div>

              {activeSubTab === 'details' ? (
                <div className="space-y-6 text-xs">
                  <div>
                    <h3 className="text-lg font-bold text-brand-textPrimary">{selectedChallenge.title}</h3>
                    <div className="flex gap-2 mt-1.5">
                      <span className="font-semibold text-brand-primary">{selectedChallenge.difficulty}</span>
                      <span className="text-brand-border">•</span>
                      <span className="text-brand-textMuted">{selectedChallenge.techStack}</span>
                    </div>
                  </div>

                  <p className="text-brand-textMuted leading-relaxed font-semibold">
                    {selectedChallenge.description}
                  </p>

                  <div className="space-y-3 pt-4 border-t border-brand-border font-medium">
                    <div className="text-[10px] font-bold text-brand-textPrimary uppercase">Sandbox Rules</div>
                    <ul className="list-decimal pl-4 space-y-2 text-brand-textMuted leading-relaxed">
                      {selectedChallenge.rules.map((rule, idx) => (
                        <li key={idx}>{rule}</li>
                      ))}
                    </ul>
                  </div>

                  {!isRegistered && selectedChallenge.isActive && (
                    <button
                      onClick={() => handleRegister(selectedChallenge.id)}
                      className="w-full bg-brand-primary hover:bg-brand-primary/95 text-white font-bold py-3.5 rounded-xl transition text-xs saas-shadow"
                    >
                      Register for Workspace Sandbox
                    </button>
                  )}
                </div>
              ) : (
                /* Leaderboard sub-tab */
                <div className="space-y-4">
                  <div className="text-xs font-bold text-brand-textPrimary uppercase tracking-wider">Top Submissions</div>
                  <div className="space-y-2">
                    {selectedChallenge.leaderboard.map((item, idx) => (
                      <div 
                        key={idx}
                        className={`flex justify-between items-center text-xs p-2.5 rounded-xl border border-brand-border ${
                          item.name === user?.name ? 'bg-brand-primary/10 border-brand-primary/30 font-semibold' : 'bg-brand-bgSecondary'
                        }`}
                      >
                        <div className="flex gap-2 items-center">
                          <span className="text-brand-textMuted font-mono w-4">{idx + 1}.</span>
                          <span className="text-brand-textPrimary font-medium">{item.name}</span>
                        </div>
                        <div className="flex gap-4 text-right">
                          <span className="text-brand-secondary font-bold">{item.score} pts</span>
                          <span className="text-[10px] text-brand-textMuted">{item.runtime}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Right Column: Code Sandbox Editor */}
            <div className="lg:col-span-8 space-y-6">
              {!isRegistered ? (
                <div className="saas-card p-12 text-center bg-brand-bgSecondary border border-brand-border flex flex-col items-center justify-center min-h-[400px]">
                  <Code className="w-12 h-12 text-brand-primary/40 mb-4" />
                  <h3 className="text-sm font-bold text-brand-textPrimary">Sandbox Locked</h3>
                  <p className="text-xs text-brand-textMuted max-w-sm mt-1 mb-6 leading-relaxed font-semibold">
                    You must register for this specific coding challenge first to spawn a sandbox workspace API key and sync editor dependencies.
                  </p>
                  {selectedChallenge.isActive ? (
                    <button
                      onClick={() => handleRegister(selectedChallenge.id)}
                      className="bg-brand-primary hover:bg-brand-primary/95 text-white font-bold py-3 px-6 rounded-xl transition text-xs saas-shadow"
                    >
                      Register Now
                    </button>
                  ) : (
                    <span className="text-xs font-bold text-brand-textMuted uppercase bg-brand-border py-2 px-4 rounded-xl">Challenge Expired</span>
                  )}
                </div>
              ) : isSubmitted ? (
                /* Success screen */
                <div className="saas-card p-8 bg-white border border-brand-border space-y-6 text-center">
                  <div className="w-16 h-16 bg-brand-secondary/15 rounded-full flex items-center justify-center mx-auto">
                    <CheckCircle className="w-8 h-8 text-brand-secondary" />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-brand-textPrimary">Code Successfully Evaluated</h3>
                    <p className="text-xs text-brand-textMuted mt-1 font-semibold">
                      Your solution passed edge case validations and latency limits.
                    </p>
                  </div>

                  <div className="grid grid-cols-2 gap-4 max-w-xs mx-auto text-xs border border-brand-border p-4 rounded-xl bg-brand-bgSecondary">
                    <div>
                      <span className="text-brand-textMuted block">AI Score Rating</span>
                      <span className="text-lg font-extrabold text-brand-secondary">{successScore?.score} / 100</span>
                    </div>
                    <div>
                      <span className="text-brand-textMuted block">Latency Benchmark</span>
                      <span className="text-lg font-extrabold text-brand-primary">{successScore?.runtime}</span>
                    </div>
                  </div>

                  <div className="border border-brand-secondary/20 bg-brand-secondary/5 p-4 rounded-xl max-w-md mx-auto space-y-2">
                    <div className="flex items-center gap-1.5 justify-center text-xs font-bold text-brand-secondary uppercase">
                      <Award className="w-4 h-4" /> Qualification Certificate Earned
                    </div>
                    <p className="text-[10px] text-brand-textMuted leading-relaxed font-semibold">
                      Congratulations! By scoring above 90 on this LRU cache parser, you have dynamically qualified for automatic shortlist considerations for backend positions.
                    </p>
                  </div>
                </div>
              ) : (
                /* Active Editor */
                <div className="saas-card overflow-hidden flex flex-col justify-between min-h-[460px]">
                  <div className="bg-slate-900 px-4 py-2.5 border-b border-slate-800 flex items-center justify-between text-[10px] text-slate-400 font-mono">
                    <div className="flex items-center gap-1.5">
                      <div className="w-2.5 h-2.5 rounded-full bg-red-500" />
                      <div className="w-2.5 h-2.5 rounded-full bg-yellow-500" />
                      <div className="w-2.5 h-2.5 rounded-full bg-green-500" />
                      <span className="ml-2">lru_cache.js</span>
                    </div>
                    <span>Node.js v20.12</span>
                  </div>

                  <textarea
                    value={codeContent}
                    onChange={(e) => setCodeContent(e.target.value)}
                    className="w-full flex-grow bg-slate-950 font-mono text-xs text-green-400 p-6 focus:outline-none resize-none min-h-[280px] leading-relaxed"
                  />

                  {/* Testing Output Console */}
                  <AnimatePresence>
                    {testStatus && (
                      <motion.div 
                        initial={{ height: 0 }}
                        animate={{ height: "auto" }}
                        exit={{ height: 0 }}
                        className="bg-brand-bgSecondary border-t border-brand-border p-4 text-xs font-mono"
                      >
                        <div className="font-bold text-brand-textPrimary uppercase text-[10px] mb-1.5 flex items-center justify-between">
                          <span>Verification Output</span>
                          <span className="text-brand-secondary">All tests passed ✓</span>
                        </div>
                        <div className="text-brand-textMuted text-[10px] space-y-1">
                          <div>[RUN] Test 1: Instantiation... OK</div>
                          <div>[RUN] Test 2: Sequential put() and get()... OK</div>
                          <div>[RUN] Test 3: Eviction capacity locks bounds... OK (Runtime: 4.8ms)</div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>

                  {/* Editor Footer Actions */}
                  <div className="bg-brand-bgSecondary border-t border-brand-border p-4 flex justify-between items-center">
                    <button
                      onClick={handleRunTests}
                      disabled={isTesting}
                      className="bg-white border border-brand-border hover:bg-brand-bgSecondary text-brand-textPrimary font-bold py-2.5 px-4 rounded-xl transition text-xs saas-shadow-sm flex items-center gap-1.5"
                    >
                      <Play className="w-3.5 h-3.5 text-brand-secondary" />
                      {isTesting ? 'Running tests...' : 'Run Tests'}
                    </button>
                    
                    <button
                      onClick={handleSubmitCode}
                      disabled={isTesting || !selectedChallenge.isActive}
                      className="bg-brand-primary hover:bg-brand-primary/95 text-white font-bold py-2.5 px-5 rounded-xl transition text-xs saas-shadow flex items-center gap-1.5"
                    >
                      <Send className="w-3.5 h-3.5" />
                      Submit Solution
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
