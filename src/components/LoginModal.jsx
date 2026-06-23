import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { X, LogIn, Lock, Mail, AlertTriangle, ShieldCheck, User, Users } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export default function LoginModal({ isOpen, onClose }) {
  const { login } = useAuth();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  if (!isOpen) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');
    const res = login(email, password);
    if (res.success) {
      onClose();
      setEmail('');
      setPassword('');
    } else {
      setError(res.message);
    }
  };

  const handleQuickLogin = (roleEmail, rolePass) => {
    setEmail(roleEmail);
    setPassword(rolePass);
    setError('');
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
        {/* Backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="absolute inset-0 bg-slate-900/40 backdrop-blur-xs"
        />

        {/* Modal Content */}
        <motion.div
          initial={{ scale: 0.95, opacity: 0, y: 15 }}
          animate={{ scale: 1, opacity: 1, y: 0 }}
          exit={{ scale: 0.95, opacity: 0, y: 15 }}
          transition={{ type: "spring", duration: 0.4 }}
          className="relative w-full max-w-md bg-white border border-brand-border p-8 rounded-2xl saas-shadow-lg z-10"
        >
          {/* Close button */}
          <button
            onClick={onClose}
            className="absolute top-4 right-4 text-brand-textMuted hover:text-brand-textPrimary transition"
          >
            <X className="w-5 h-5" />
          </button>

          <div className="flex flex-col items-center mb-6">
            <div className="w-12 h-12 bg-brand-primary/10 rounded-full flex items-center justify-center mb-3">
              <LogIn className="w-5 h-5 text-brand-primary" />
            </div>
            <h3 className="text-2xl font-bold tracking-tight text-brand-textPrimary font-sans">
              Welcome to <span className="text-brand-primary">HIRE.AI</span>
            </h3>
            <p className="text-xs text-brand-textMuted mt-1 font-medium">
              Select a role or enter credentials to sign in
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            {error && (
              <div className="flex items-center gap-2 p-3 bg-brand-accent/10 border border-brand-accent/20 rounded-lg text-brand-accent text-xs font-medium">
                <AlertTriangle className="w-4 h-4 shrink-0" />
                <span>{error}</span>
              </div>
            )}

            <div>
              <label className="block text-[10px] font-bold text-brand-textMuted uppercase tracking-wider mb-2">
                Email Address
              </label>
              <div className="relative">
                <Mail className="absolute left-3 top-3.5 w-4 h-4 text-brand-textMuted" />
                <input
                  type="email"
                  required
                  placeholder="name@hire.ai"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full bg-brand-bgSecondary border border-brand-border rounded-xl py-3 pl-10 pr-4 text-brand-textPrimary placeholder-brand-textMuted focus:outline-none focus:border-brand-primary focus:bg-white transition text-xs font-medium"
                />
              </div>
            </div>

            <div>
              <label className="block text-[10px] font-bold text-brand-textMuted uppercase tracking-wider mb-2">
                Password
              </label>
              <div className="relative">
                <Lock className="absolute left-3 top-3.5 w-4 h-4 text-brand-textMuted" />
                <input
                  type="password"
                  required
                  placeholder="••••••••"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full bg-brand-bgSecondary border border-brand-border rounded-xl py-3 pl-10 pr-4 text-brand-textPrimary placeholder-brand-textMuted focus:outline-none focus:border-brand-primary focus:bg-white transition text-xs font-medium"
                />
              </div>
            </div>

            <button
              type="submit"
              className="w-full bg-brand-primary hover:bg-brand-primary/90 text-white font-bold py-3.5 px-4 rounded-xl transition saas-shadow-sm flex items-center justify-center gap-2 mt-6 text-xs"
            >
              <LogIn className="w-4 h-4" />
              Sign In
            </button>
          </form>

          {/* Quick preset buttons */}
          <div className="mt-8 pt-6 border-t border-brand-border">
            <h4 className="text-[10px] font-bold text-brand-textMuted uppercase tracking-wider mb-3 text-center">
              Quick Demo Accounts
            </h4>
            <div className="grid grid-cols-3 gap-2">
              <button
                type="button"
                onClick={() => handleQuickLogin('candidate@hire.ai', 'candidate123')}
                className="flex flex-col items-center justify-center py-3.5 px-1 bg-brand-bgSecondary hover:bg-brand-primary/10 border border-brand-border hover:border-brand-primary/20 rounded-xl transition-saas group"
              >
                <User className="w-4 h-4 text-brand-secondary mb-1" />
                <span className="text-[10px] font-bold text-brand-textPrimary group-hover:text-brand-primary">Candidate</span>
                <span className="text-[8px] text-brand-textMuted mt-0.5 font-medium">Sarah Jenkins</span>
              </button>

              <button
                type="button"
                onClick={() => handleQuickLogin('recruiter@hire.ai', 'recruiter123')}
                className="flex flex-col items-center justify-center py-3.5 px-1 bg-brand-bgSecondary hover:bg-brand-primary/10 border border-brand-border hover:border-brand-primary/20 rounded-xl transition-saas group"
              >
                <Users className="w-4 h-4 text-brand-primary mb-1" />
                <span className="text-[10px] font-bold text-brand-textPrimary group-hover:text-brand-primary">Recruiter</span>
                <span className="text-[8px] text-brand-textMuted mt-0.5 font-medium">Global Talent</span>
              </button>

              <button
                type="button"
                onClick={() => handleQuickLogin('admin@hire.ai', 'admin123')}
                className="flex flex-col items-center justify-center py-3.5 px-1 bg-brand-bgSecondary hover:bg-brand-primary/10 border border-brand-border hover:border-brand-primary/20 rounded-xl transition-saas group"
              >
                <ShieldCheck className="w-4 h-4 text-brand-accent mb-1" />
                <span className="text-[10px] font-bold text-brand-textPrimary group-hover:text-brand-primary">Admin</span>
                <span className="text-[8px] text-brand-textMuted mt-0.5 font-medium">Full System</span>
              </button>
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
