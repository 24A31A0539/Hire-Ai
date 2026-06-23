import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { Trophy, Clock, Users, Calendar, Award, CheckCircle2, ChevronRight, Zap } from 'lucide-react';
import { motion } from 'framer-motion';

export default function HackathonsTab({ onOpenLogin }) {
  const { hackathons, registeredHackathonIds, registerForHackathon, user } = useAuth();
  const [filter, setFilter] = useState('all'); // all, active, completed
  const [selectedHackId, setSelectedHackId] = useState(null);

  const filteredHackathons = hackathons.filter(h => {
    if (filter === 'active') return h.isActive;
    if (filter === 'completed') return !h.isActive;
    return true;
  });

  const handleRegisterClick = (hackId) => {
    if (!user) {
      onOpenLogin();
      return;
    }
    if (user.role !== 'candidate') {
      alert("Only candidates can register for hackathons. Please sign in as a Candidate to demo this flow.");
      return;
    }
    registerForHackathon(hackId);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Filters */}
      <div className="flex gap-2 mb-6">
        {['all', 'active', 'completed'].map(type => (
          <button
            key={type}
            onClick={() => { setFilter(type); setSelectedHackId(null); }}
            className={`text-xs px-4 py-2 rounded-xl border capitalize font-semibold transition ${
              filter === type
                ? 'bg-brand-primary border-brand-primary text-white'
                : 'bg-white/5 border-white/5 text-brand-textMuted hover:border-white/10'
            }`}
          >
            {type} Challenges
          </button>
        ))}
      </div>

      {/* Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-4">
          {filteredHackathons.map(hack => {
            const isRegistered = registeredHackathonIds.includes(hack.id);
            const isSelected = selectedHackId === hack.id;
            return (
              <motion.div
                key={hack.id}
                layout="position"
                onClick={() => setSelectedHackId(hack.id)}
                className={`glass-panel p-6 rounded-2xl cursor-pointer transition-all duration-300 hover:border-white/15 relative overflow-hidden ${
                  isSelected ? 'border-brand-primary/50 bg-white/[0.04]' : ''
                }`}
              >
                {/* Active Indicator bar */}
                <div className={`absolute left-0 top-0 bottom-0 w-1 ${
                  hack.isActive ? 'bg-brand-secondary' : 'bg-brand-textMuted/45'
                }`} />

                <div className="flex justify-between items-start gap-4">
                  <div>
                    <div className="flex items-center gap-2">
                      <h3 className="text-lg font-bold text-white">{hack.title}</h3>
                      <span className={`text-[9px] font-bold uppercase py-0.5 px-2 rounded-full border ${
                        hack.isActive
                          ? 'bg-brand-secondary/15 border-brand-secondary/30 text-brand-secondary'
                          : 'bg-white/5 border-white/10 text-brand-textMuted'
                      }`}>
                        {hack.isActive ? 'Active' : 'Completed'}
                      </span>
                    </div>
                    <p className="text-xs text-brand-textMuted mt-2 leading-relaxed line-clamp-2">
                      {hack.description}
                    </p>
                  </div>
                  <ChevronRight className="w-5 h-5 text-brand-textMuted shrink-0 self-center" />
                </div>

                {/* Details Footer bar */}
                <div className="grid grid-cols-3 gap-2 mt-4 pt-4 border-t border-white/5 text-[11px] text-brand-textMuted">
                  <div className="flex items-center gap-1">
                    <Trophy className="w-3.5 h-3.5 text-brand-primary" />
                    <span className="font-semibold text-white">{hack.prize}</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Clock className="w-3.5 h-3.5" />
                    <span>{hack.timeLimit}</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Users className="w-3.5 h-3.5" />
                    <span>{hack.participantsCount} Joined</span>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Selected Hackathon Details panel (Right sidebar) */}
        <div className="lg:col-span-1">
          {selectedHackId ? (
            (() => {
              const hack = hackathons.find(h => h.id === selectedHackId);
              const isRegistered = registeredHackathonIds.includes(hack.id);
              return (
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="glass-panel p-6 rounded-2xl space-y-6 sticky top-24"
                >
                  <div className="flex items-center gap-2">
                    <Trophy className="w-5 h-5 text-brand-primary" />
                    <h4 className="text-sm font-bold text-white uppercase tracking-wider">Challenge Scope</h4>
                  </div>

                  <div>
                    <h3 className="text-xl font-bold text-white">{hack.title}</h3>
                    <div className="text-xs text-brand-primary mt-1 font-medium">Grand Prize: {hack.prize}</div>
                  </div>

                  <p className="text-xs text-brand-textMuted leading-relaxed">
                    {hack.description}
                  </p>

                  <div className="space-y-3 pt-4 border-t border-white/5">
                    <div className="flex justify-between items-center text-xs">
                      <span className="text-brand-textMuted">Time Duration:</span>
                      <span className="text-white font-medium">{hack.timeLimit}</span>
                    </div>
                    <div className="flex justify-between items-center text-xs">
                      <span className="text-brand-textMuted">Evaluation Engine:</span>
                      <span className="text-brand-secondary font-bold flex items-center gap-1">
                        <Zap className="w-3 h-3" /> Real-time Sandbox
                      </span>
                    </div>
                    <div className="flex justify-between items-center text-xs">
                      <span className="text-brand-textMuted">Submission Deadline:</span>
                      <span className="text-white font-medium flex items-center gap-1">
                        <Calendar className="w-3.5 h-3.5" /> {hack.deadline}
                      </span>
                    </div>
                  </div>

                  {hack.isActive ? (
                    isRegistered ? (
                      <div className="flex items-center justify-center gap-1.5 bg-brand-secondary/15 border border-brand-secondary/30 rounded-xl py-3 text-xs font-bold text-brand-secondary w-full">
                        <CheckCircle2 className="w-4 h-4" /> Registered
                      </div>
                    ) : (
                      <button
                        onClick={() => handleRegisterClick(hack.id)}
                        className="w-full bg-brand-primary hover:bg-brand-primary/95 text-white font-bold py-3 rounded-xl transition text-xs shadow-lg shadow-brand-primary/10"
                      >
                        Register & Get Sandbox API Key
                      </button>
                    )
                  ) : (
                    <div className="p-4 bg-white/5 border border-white/5 rounded-xl space-y-3">
                      <div className="text-xs font-bold text-white uppercase tracking-wider">Final Leaderboard</div>
                      <div className="space-y-2">
                        <div className="flex justify-between text-xs items-center bg-brand-primary/15 border border-brand-primary/20 p-2 rounded-lg">
                          <span className="text-white font-medium">1. Sarah Jenkins</span>
                          <span className="text-brand-primary font-bold">98.2 pts</span>
                        </div>
                        <div className="flex justify-between text-xs items-center p-2">
                          <span className="text-brand-textMuted">2. Alex Rivera</span>
                          <span className="text-brand-textMuted">95.4 pts</span>
                        </div>
                        <div className="flex justify-between text-xs items-center p-2">
                          <span className="text-brand-textMuted">3. Dan Kowalski</span>
                          <span className="text-brand-textMuted">92.1 pts</span>
                        </div>
                      </div>
                    </div>
                  )}
                </motion.div>
              );
            })()
          ) : (
            <div className="glass-panel p-10 text-center rounded-2xl text-brand-textMuted text-xs leading-relaxed">
              Select a hackathon challenge card from the list to view requirements, scoring matrices, sandbox credentials, and leaderboard histories.
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
