import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  ShieldCheck, Cpu, BarChart3, Users, Zap, Terminal, 
  ArrowRight, ChevronDown, ChevronUp, AlertCircle, CheckCircle2,
  TrendingUp, Compass, Award, Briefcase, HelpCircle, Code, ShieldAlert
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';

export default function LandingPage({ onGetStarted, onOpenLogin }) {
  const { user } = useAuth();
  const [activeFaq, setActiveFaq] = useState(null);

  // FAQ mock data
  const faqs = [
    {
      q: "How does semantic matching differ from keyword parsing?",
      a: "Traditional ATS systems search for exact word matches (e.g. 'React'). HIRE.AI analyzes the candidate's career progression, project complexity, and repository code structure to determine if they understand underlying design patterns, state distribution, and systems design—regardless of specific resume buzzwords."
    },
    {
      q: "How is the Trainability Index calculated?",
      a: "Our model reviews the candidate's skill acquisition history. If they mastered AWS after knowing basic networking in 2 weeks, we estimate their velocity to pick up missing cloud configurations (like Redis or Kubernetes). This provides recruiters with a realistic timeline of how fast a candidate can onboard."
    },
    {
      q: "Can candidates verify their skills through sandbox projects?",
      a: "Yes. HIRE.AI features integrated timed 3-Day Coding Challenges and Hackathons. Candidates write and submit code inside our sandbox, where our system checks efficiency, edge cases, and runtime before dynamically updating their profile rank and leaderboard position."
    },
    {
      q: "How does the AI ensure objectivity and reduce hiring bias?",
      a: "Our core scoring algorithms focus on structured performance data, code execution metrics, and career trajectory indicators. Recruiter scorecards are evidence-based, eliminating subjective resume flags and providing auditable transparency for all screening stages."
    }
  ];

  const toggleFaq = (index) => {
    setActiveFaq(activeFaq === index ? null : index);
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1 }
    }
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: { type: "spring", stiffness: 100, damping: 15 }
    }
  };

  return (
    <div className="bg-brand-bgSecondary min-h-screen relative overflow-hidden">
      {/* Background Subtle Shapes */}
      <div className="absolute top-[10%] left-[-10%] w-[500px] h-[500px] bg-brand-primary/5 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-[20%] right-[-10%] w-[600px] h-[600px] bg-brand-secondary/5 rounded-full blur-[140px] pointer-events-none" />

      {/* 2. Hero Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-20 sm:pt-24 sm:pb-28 relative z-10">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="text-center max-w-4xl mx-auto flex flex-col items-center"
        >
          {/* Badge */}
          <motion.div
            variants={itemVariants}
            className="flex items-center gap-1.5 bg-brand-primary/10 border border-brand-primary/20 rounded-full py-1 px-4 mb-8"
          >
            <Zap className="w-3.5 h-3.5 text-brand-primary" />
            <span className="text-[10px] font-bold text-brand-primary tracking-wider uppercase">AI-Powered Recruitment 2.0</span>
          </motion.div>

          {/* Heading */}
          <motion.h1
            variants={itemVariants}
            className="heading-large text-brand-textPrimary tracking-tight"
          >
            Rank candidates the way a <br />
            <span className="text-brand-primary bg-gradient-to-r from-brand-primary to-brand-secondary bg-clip-text text-transparent">
              great recruiter
            </span>{" "}
            would.
          </motion.h1>

          {/* Tagline */}
          <motion.p
            variants={itemVariants}
            className="text-base sm:text-lg text-brand-textMuted max-w-2xl mt-6 leading-relaxed font-normal"
          >
            Beyond keyword stuffing—HIRE.AI uses deep semantic parsing to evaluate candidate trajectory, gap trainability, and verified coding sandbox achievements.
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            variants={itemVariants}
            className="flex flex-col sm:flex-row gap-4 mt-10 w-full sm:w-auto"
          >
            {user ? (
              <button
                onClick={onGetStarted}
                className="bg-brand-primary hover:bg-brand-primary/95 text-white font-bold py-3.5 px-8 rounded-xl transition duration-200 saas-shadow-lg flex items-center justify-center gap-2 text-sm"
              >
                Go to Workspace <ArrowRight className="w-4 h-4" />
              </button>
            ) : (
              <>
                <button
                  onClick={onOpenLogin}
                  className="bg-brand-primary hover:bg-brand-primary/90 text-white font-bold py-3.5 px-8 rounded-xl transition duration-200 saas-shadow-lg text-sm flex items-center justify-center gap-2"
                >
                  Get Started <ArrowRight className="w-4 h-4" />
                </button>
                <button
                  onClick={onGetStarted}
                  className="bg-white hover:bg-brand-bgSecondary border border-brand-border text-brand-textPrimary font-semibold py-3.5 px-8 rounded-xl transition duration-200 saas-shadow-sm text-sm"
                >
                  Explore Jobs & Challenges
                </button>
              </>
            )}
          </motion.div>
        </motion.div>
      </div>

      {/* 3. Trusted Companies Section */}
      <div className="border-t border-b border-brand-border bg-white py-10 relative z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-[10px] font-bold text-brand-textMuted uppercase tracking-wider mb-6">
            Trusted by hiring teams at modern organizations
          </p>
          <div className="grid grid-cols-2 md:grid-cols-5 gap-8 items-center justify-center opacity-60 filter grayscale">
            <div className="text-sm font-extrabold text-brand-textPrimary font-mono">STRIPE.CORP</div>
            <div className="text-sm font-extrabold text-brand-textPrimary font-mono">VERCEL_LABS</div>
            <div className="text-sm font-extrabold text-brand-textPrimary font-mono">LINEAR_SaaS</div>
            <div className="text-sm font-extrabold text-brand-textPrimary font-mono">NOTION_INC</div>
            <div className="text-sm font-extrabold text-brand-textPrimary font-mono">WELLFOUND_AI</div>
          </div>
        </div>
      </div>

      {/* 4. Why Hiring Is Broken Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="heading-section text-brand-textPrimary">
            Why Traditional Hiring Is Broken
          </h2>
          <p className="text-sm text-brand-textMuted mt-4 max-w-xl mx-auto font-medium">
            Keyword-based parsers and generic portals encourage candidates to optimize resumes with buzzwords, hiding real capabilities.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          {/* Traditional ATS card */}
          <div className="bg-white border border-brand-border p-8 rounded-2xl saas-shadow-sm space-y-4">
            <div className="flex items-center gap-2 text-brand-accent">
              <AlertCircle className="w-5 h-5" />
              <h4 className="text-sm font-bold uppercase tracking-wider">Traditional Keyword Screening</h4>
            </div>
            <ul className="space-y-3 text-xs text-brand-textMuted font-medium pt-2">
              <li className="flex items-start gap-2">
                <span className="text-brand-accent font-bold">✕</span>
                <span>Filters out great engineers missing exact keyword strings.</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-brand-accent font-bold">✕</span>
                <span>Encourages resume buzzword inflation over clean coding.</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-brand-accent font-bold">✕</span>
                <span>Does not estimate adaptabilities or trainability velocities.</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-brand-accent font-bold">✕</span>
                <span>Black box AI models give score percentages with zero recruiter logic.</span>
              </li>
            </ul>
          </div>

          {/* HIRE.AI Card */}
          <div className="bg-white border-2 border-brand-primary p-8 rounded-2xl saas-shadow space-y-4 relative">
            <div className="absolute top-4 right-4 bg-brand-primary/10 text-brand-primary text-[8px] font-extrabold uppercase py-0.5 px-2 rounded-full">
              The AI Standard
            </div>
            <div className="flex items-center gap-2 text-brand-secondary">
              <CheckCircle2 className="w-5 h-5 text-brand-secondary" />
              <h4 className="text-sm font-bold uppercase tracking-wider">HIRE.AI Semantic Matching</h4>
            </div>
            <ul className="space-y-3 text-xs text-brand-textPrimary font-medium pt-2">
              <li className="flex items-start gap-2">
                <span className="text-brand-secondary font-bold">✓</span>
                <span>Analyzes codebase architectures, project depth, and role fit.</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-brand-secondary font-bold">✓</span>
                <span>Estimates onboarding velocity through trainability models.</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-brand-secondary font-bold">✓</span>
                <span>Verifies candidate skills live using timed sandbox sandboxes.</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-brand-secondary font-bold">✓</span>
                <span>Explains reasoning clearly, mimicking a professional recruiter's voice.</span>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* 5. Why HIRE.AI Section */}
      <div className="bg-white border-t border-b border-brand-border py-20 relative z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <span className="text-[10px] font-extrabold text-brand-primary uppercase tracking-wider bg-brand-primary/10 py-1 px-3 rounded-full">
                AI Deep Sourcing
              </span>
              <h2 className="heading-section text-brand-textPrimary mt-4 leading-tight">
                Understand the complete candidate profile semantically.
              </h2>
              <p className="text-sm text-brand-textMuted mt-4 leading-relaxed font-medium">
                Our model acts like a seasoned recruiter. It reads resumes, parses code contributions, measures leadership mindset, and projects career growths to output comprehensive candidate matching reports.
              </p>
              
              <div className="grid grid-cols-2 gap-6 mt-8">
                <div className="flex gap-3">
                  <div className="w-8 h-8 rounded-lg bg-brand-primary/10 flex items-center justify-center shrink-0">
                    <TrendingUp className="w-4 h-4 text-brand-primary" />
                  </div>
                  <div>
                    <h4 className="text-xs font-bold text-brand-textPrimary uppercase">Accelerated Trajectory</h4>
                    <p className="text-[11px] text-brand-textMuted mt-1">Identifies fast-promotion and high impact engineers.</p>
                  </div>
                </div>
                
                <div className="flex gap-3">
                  <div className="w-8 h-8 rounded-lg bg-brand-primary/10 flex items-center justify-center shrink-0">
                    <Compass className="w-4 h-4 text-brand-primary" />
                  </div>
                  <div>
                    <h4 className="text-xs font-bold text-brand-textPrimary uppercase">Trainability Velocity</h4>
                    <p className="text-[11px] text-brand-textMuted mt-1">Projects boarding times for missing skill requirements.</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-brand-bgSecondary border border-brand-border p-6 rounded-2xl saas-shadow-lg">
              <div className="bg-white p-4 rounded-xl border border-brand-border saas-shadow-sm">
                <div className="flex items-center gap-2 mb-3 border-b border-brand-border pb-2.5">
                  <Cpu className="w-4.5 h-4.5 text-brand-primary" />
                  <span className="text-xs font-bold text-brand-textPrimary">AI MATCH EVALUATION ENGINE</span>
                </div>
                <div className="space-y-3 text-xs">
                  <div>
                    <div className="flex justify-between font-semibold mb-1">
                      <span>Sarah Jenkins</span>
                      <span className="text-brand-secondary">95% Match</span>
                    </div>
                    <div className="w-full bg-brand-bgSecondary rounded-full h-1.5 overflow-hidden">
                      <div className="bg-brand-primary h-1.5 rounded-full" style={{ width: '95%' }} />
                    </div>
                  </div>
                  <p className="text-[10px] text-brand-textMuted leading-relaxed italic bg-brand-bgSecondary p-3 rounded-lg border border-brand-border font-medium">
                    \"A powerhouse engineer who blends frontend mastery with backend scaling. Fast trajectory showing rapid promotions.\"
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* 6. Interactive Product Preview */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-[10px] font-bold text-brand-secondary uppercase tracking-wider bg-brand-secondary/10 py-1 px-3 rounded-full">
            Product Preview
          </span>
          <h2 className="heading-section text-brand-textPrimary mt-4">
            Interactive Recruitment Workspace
          </h2>
          <p className="text-sm text-brand-textMuted mt-4 max-w-xl mx-auto font-medium">
            Explore the layout of our recruiter intelligence workspace detailing candidate progress, score breakdowns, and skill sets.
          </p>
        </div>

        {/* Mockup Dashboard Container */}
        <div className="bg-white border border-brand-border rounded-2xl saas-shadow-lg overflow-hidden max-w-5xl mx-auto">
          {/* Header Bar */}
          <div className="bg-brand-bgSecondary border-b border-brand-border px-4 py-3 flex items-center justify-between">
            <div className="flex items-center gap-1.5">
              <div className="w-2.5 h-2.5 rounded-full bg-red-400" />
              <div className="w-2.5 h-2.5 rounded-full bg-yellow-400" />
              <div className="w-2.5 h-2.5 rounded-full bg-green-400" />
              <span className="text-[10px] font-semibold text-brand-textMuted ml-3">workspace.hire.ai/recruiter</span>
            </div>
            <div className="flex gap-2">
              <span className="text-[8px] bg-brand-primary/10 text-brand-primary px-2 py-0.5 rounded border border-brand-primary/20 font-bold uppercase">Active Nodes: 14</span>
            </div>
          </div>

          <div className="grid grid-cols-3 divide-x divide-brand-border min-h-[320px]">
            {/* List column */}
            <div className="col-span-1 p-4 space-y-2 bg-brand-bgSecondary">
              <div className="text-[9px] font-extrabold text-brand-textMuted uppercase mb-3">Applicants (10)</div>
              <div className="bg-white border-2 border-brand-primary p-3 rounded-xl saas-shadow-sm text-xs">
                <div className="flex justify-between font-bold">
                  <span>Sarah Jenkins</span>
                  <span className="text-brand-secondary">95%</span>
                </div>
                <div className="text-[10px] text-brand-textMuted mt-0.5">Senior Full Stack Engineer</div>
              </div>
              <div className="bg-white border border-brand-border p-3 rounded-xl opacity-60 text-xs">
                <div className="flex justify-between font-bold">
                  <span>David Chen</span>
                  <span>92%</span>
                </div>
                <div className="text-[10px] text-brand-textMuted mt-0.5">AI Research Engineer</div>
              </div>
            </div>

            {/* Profile details column */}
            <div className="col-span-2 p-6 space-y-4">
              <div className="flex justify-between items-center pb-2 border-b border-brand-border">
                <div>
                  <h3 className="text-sm font-bold text-brand-textPrimary">Sarah Jenkins</h3>
                  <p className="text-[10px] text-brand-primary font-bold">Senior Full Stack Engineer • 8 Yrs Exp</p>
                </div>
                <span className="text-[8px] font-bold bg-brand-secondary/15 text-brand-secondary border border-brand-secondary/20 uppercase px-2.5 py-1 rounded-full">
                  Shortlisted
                </span>
              </div>
              
              <div className="grid grid-cols-2 gap-4 text-xs">
                <div className="border border-brand-border p-3 rounded-xl">
                  <div className="font-bold text-brand-textPrimary mb-1">Career Trajectory</div>
                  <div className="text-lg font-extrabold text-brand-textPrimary">96 <span className="text-[10px] font-medium text-brand-textMuted">Top 2%</span></div>
                  <p className="text-[9px] text-brand-textMuted leading-relaxed mt-1">Accelerated promotions at prior roles.</p>
                </div>

                <div className="border border-brand-border p-3 rounded-xl">
                  <div className="font-bold text-brand-textPrimary mb-1">Trainability Index</div>
                  <div className="text-lg font-extrabold text-brand-textPrimary">9.5 <span className="text-[10px] font-medium text-brand-textMuted">/ 10</span></div>
                  <p className="text-[9px] text-brand-textMuted leading-relaxed mt-1">Excellent AWS/DevOps upskilling velocity.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* 7. Core AI Features Section */}
      <div className="bg-white border-t border-b border-brand-border py-20 relative z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="heading-section text-brand-textPrimary">
              Next-Generation Sourcing Features
            </h2>
            <p className="text-sm text-brand-textMuted mt-4 max-w-xl mx-auto font-medium">
              We compile technical competency scores that represent candidate capability fairly and objectively.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-brand-bgSecondary border border-brand-border p-6 rounded-2xl saas-shadow-sm space-y-4">
              <div className="w-10 h-10 rounded-xl bg-brand-primary/10 flex items-center justify-center">
                <TrendingUp className="w-5 h-5 text-brand-primary" />
              </div>
              <h3 className="font-bold text-lg text-brand-textPrimary">Semantic Matching</h3>
              <p className="text-xs text-brand-textMuted leading-relaxed font-medium">
                Instead of searching exact strings, our AI compares codebase quality, design pattern habits, and documentation depth to map true technical competencies.
              </p>
            </div>

            <div className="bg-brand-bgSecondary border border-brand-border p-6 rounded-2xl saas-shadow-sm space-y-4">
              <div className="w-10 h-10 rounded-xl bg-brand-secondary/10 flex items-center justify-center">
                <Compass className="w-5 h-5 text-brand-secondary" />
              </div>
              <h3 className="font-bold text-lg text-brand-textPrimary">Trainability & Adaptability</h3>
              <p className="text-xs text-brand-textMuted leading-relaxed font-medium">
                Calculates upskilling velocity based on historical transition metrics, giving managers clarity on how long a candidate needs to master new stack components.
              </p>
            </div>

            <div className="bg-brand-bgSecondary border border-brand-border p-6 rounded-2xl saas-shadow-sm space-y-4">
              <div className="w-10 h-10 rounded-xl bg-brand-accent/10 flex items-center justify-center">
                <Award className="w-5 h-5 text-brand-accent" />
              </div>
              <h3 className="font-bold text-lg text-brand-textPrimary">Verified Project Sandboxes</h3>
              <p className="text-xs text-brand-textMuted leading-relaxed font-medium">
                Integrated coding challenges verify developers' hands-on capabilities before they enter the pipeline, eliminating mockups and resume manipulation.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* 8. How It Works Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-[10px] font-bold text-brand-primary uppercase tracking-wider bg-brand-primary/10 py-1 px-3 rounded-full">
            Process Flow
          </span>
          <h2 className="heading-section text-brand-textPrimary mt-4">
            How HIRE.AI Works
          </h2>
          <p className="text-sm text-brand-textMuted mt-4 max-w-xl mx-auto font-medium">
            A seamless, structured recruitment flow built for speed, transparency, and capability validation.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="space-y-3 relative">
            <div className="w-10 h-10 rounded-xl bg-white border border-brand-border flex items-center justify-center font-extrabold text-brand-primary text-sm saas-shadow-sm">
              01
            </div>
            <h4 className="text-xs font-bold uppercase text-brand-textPrimary">Profile Sourcing</h4>
            <p className="text-[11px] text-brand-textMuted leading-relaxed font-medium">
              Applicants parse their profiles natively or upload GitHub/LinkedIn data.
            </p>
          </div>

          <div className="space-y-3 relative">
            <div className="w-10 h-10 rounded-xl bg-white border border-brand-border flex items-center justify-center font-extrabold text-brand-primary text-sm saas-shadow-sm">
              02
            </div>
            <h4 className="text-xs font-bold uppercase text-brand-textPrimary">Semantic Analysis</h4>
            <p className="text-[11px] text-brand-textMuted leading-relaxed font-medium">
              HIRE.AI maps competencies, estimates adaptabilities, and constructs recruiter-voice reports.
            </p>
          </div>

          <div className="space-y-3 relative">
            <div className="w-10 h-10 rounded-xl bg-white border border-brand-border flex items-center justify-center font-extrabold text-brand-primary text-sm saas-shadow-sm">
              03
            </div>
            <h4 className="text-xs font-bold uppercase text-brand-textPrimary">Sandbox challenges</h4>
            <p className="text-[11px] text-brand-textMuted leading-relaxed font-medium">
              Candidates verify skills in timed coding challenges and structured hackathon sandboxes.
            </p>
          </div>

          <div className="space-y-3 relative">
            <div className="w-10 h-10 rounded-xl bg-white border border-brand-border flex items-center justify-center font-extrabold text-brand-primary text-sm saas-shadow-sm">
              04
            </div>
            <h4 className="text-xs font-bold uppercase text-brand-textPrimary">Recruiter Shortlist</h4>
            <p className="text-[11px] text-brand-textMuted leading-relaxed font-medium">
              Managers review parsed match score reports and coordinate fast-tracked interview workflows.
            </p>
          </div>
        </div>
      </div>

      {/* 9. Platform Screenshots */}
      <div className="bg-white border-t border-b border-brand-border py-20 relative z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="heading-section text-brand-textPrimary">
              Visual Platform Previews
            </h2>
            <p className="text-sm text-brand-textMuted mt-4 max-w-xl mx-auto font-medium">
              Optimized workspace setups configured specifically for candidate, recruiter, and administrator needs.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-brand-bgSecondary border border-brand-border rounded-xl overflow-hidden saas-shadow-sm">
              <div className="bg-white border-b border-brand-border p-3 text-[10px] font-bold text-brand-textPrimary">
                Candidate Roadmap View
              </div>
              <div className="p-4 space-y-3 text-[10px]">
                <div className="flex justify-between items-center font-bold">
                  <span>Sarah Jenkins</span>
                  <span className="text-brand-primary">Resume Score: 92%</span>
                </div>
                <div className="border border-brand-border bg-white p-3 rounded-lg space-y-2">
                  <div className="font-semibold">Application: Senior Engineer</div>
                  <div className="flex gap-2 text-[8px] font-bold text-brand-secondary">
                    <span>✓ Applied</span>
                    <span>✓ Screening</span>
                    <span className="animate-pulse">⏱ Recruiter Review</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-brand-bgSecondary border border-brand-border rounded-xl overflow-hidden saas-shadow-sm">
              <div className="bg-white border-b border-brand-border p-3 text-[10px] font-bold text-brand-textPrimary">
                Recruiter Analytics Board
              </div>
              <div className="p-4 space-y-3 text-[10px]">
                <div className="grid grid-cols-2 gap-2">
                  <div className="bg-white p-2.5 border border-brand-border rounded-lg">
                    <span className="text-brand-textMuted block text-[8px] uppercase">Shortlisted</span>
                    <span className="text-xs font-bold text-brand-secondary">4 Candidates</span>
                  </div>
                  <div className="bg-white p-2.5 border border-brand-border rounded-lg">
                    <span className="text-brand-textMuted block text-[8px] uppercase">Avg Latency</span>
                    <span className="text-xs font-bold text-brand-primary">48ms</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-brand-bgSecondary border border-brand-border rounded-xl overflow-hidden saas-shadow-sm">
              <div className="bg-white border-b border-brand-border p-3 text-[10px] font-bold text-brand-textPrimary">
                Admin Directory Node
              </div>
              <div className="p-4 space-y-3 text-[10px]">
                <div className="border border-brand-border bg-white p-3 rounded-lg space-y-2">
                  <div className="flex justify-between">
                    <span className="font-bold">System Status</span>
                    <span className="text-brand-secondary font-bold">Uptime 99.98%</span>
                  </div>
                  <div className="text-[8px] text-brand-textMuted font-mono">
                    13:48:20 [Semantic assessment] synchronized node replicas.
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* 10. Statistics Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center divide-y md:divide-y-0 md:divide-x divide-brand-border">
          <div className="py-6 md:py-0">
            <span className="text-4xl font-extrabold text-brand-textPrimary tracking-tight">12,847</span>
            <p className="text-[10px] font-bold text-brand-textMuted uppercase tracking-wider mt-2">Active Candidates</p>
          </div>
          <div className="py-6 md:py-0">
            <span className="text-4xl font-extrabold text-brand-primary tracking-tight">2,341</span>
            <p className="text-[10px] font-bold text-brand-textMuted uppercase tracking-wider mt-2">Verified Skill Maps</p>
          </div>
          <div className="py-6 md:py-0">
            <span className="text-4xl font-extrabold text-brand-secondary tracking-tight">847</span>
            <p className="text-[10px] font-bold text-brand-textMuted uppercase tracking-wider mt-2">Corporate Partners</p>
          </div>
        </div>
      </div>

      {/* 11. Testimonials Section */}
      <div className="bg-white border-t border-b border-brand-border py-20 relative z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="heading-section text-brand-textPrimary">
              Hiring Teams Appreciate HIRE.AI
            </h2>
            <p className="text-sm text-brand-textMuted mt-4 max-w-xl mx-auto font-medium">
              Read how companies save screen times and identify talent velocities efficiently.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            <div className="border border-brand-border p-6 rounded-2xl bg-brand-bgSecondary space-y-4">
              <p className="text-xs text-brand-textMuted leading-relaxed italic font-medium">
                \"We reduced manual screening time by over 70%. The Career Trajectory metric is incredibly accurate at surfacing fast-promotion, high-impact engineers who don't optimize for keyword parsers.\"
              </p>
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-full bg-brand-primary text-white flex items-center justify-center font-bold text-xs">
                  MR
                </div>
                <div>
                  <h4 className="text-xs font-bold text-brand-textPrimary">Marcus Rivera</h4>
                  <p className="text-[9px] text-brand-textMuted">VP of Talent, SaaSify</p>
                </div>
              </div>
            </div>

            <div className="border border-brand-border p-6 rounded-2xl bg-brand-bgSecondary space-y-4">
              <p className="text-xs text-brand-textMuted leading-relaxed italic font-medium">
                \"Unlike other mock interviews or coding challenges, HIRE.AI's sandbox evaluations map code quality directly to our job specifications, saving developer interview hours.\"
              </p>
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-full bg-brand-secondary text-white flex items-center justify-center font-bold text-xs">
                  AT
                </div>
                <div>
                  <h4 className="text-xs font-bold text-brand-textPrimary">Amara Okafor</h4>
                  <p className="text-[9px] text-brand-textMuted">Hiring Manager, PixelCraft</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* 12. FAQ Section */}
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-20 relative z-10">
        <div className="text-center mb-16">
          <h2 className="heading-section text-brand-textPrimary">
            Frequently Asked Questions
          </h2>
          <p className="text-sm text-brand-textMuted mt-4 font-medium">
            Learn more about the security, evaluation, and scoring engines of HIRE.AI.
          </p>
        </div>

        <div className="space-y-4">
          {faqs.map((faq, idx) => {
            const isOpen = activeFaq === idx;
            return (
              <div 
                key={idx}
                className="bg-white border border-brand-border rounded-xl overflow-hidden transition-all duration-200"
              >
                <button
                  onClick={() => toggleFaq(idx)}
                  className="w-full flex justify-between items-center px-6 py-4.5 text-left font-bold text-xs text-brand-textPrimary hover:bg-brand-bgSecondary/40 transition-colors focus:outline-none"
                >
                  <span className="flex items-center gap-2">
                    <HelpCircle className="w-4 h-4 text-brand-primary" />
                    {faq.q}
                  </span>
                  {isOpen ? <ChevronUp className="w-4 h-4 text-brand-textMuted" /> : <ChevronDown className="w-4 h-4 text-brand-textMuted" />}
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.2 }}
                    >
                      <div className="px-6 pb-5 pt-1 text-xs text-brand-textMuted leading-relaxed border-t border-brand-border bg-brand-bgSecondary/20 font-medium">
                        {faq.a}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
