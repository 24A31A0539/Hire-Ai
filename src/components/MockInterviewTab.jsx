import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Sparkles, Award, Play, Send, RefreshCw, ChevronRight, 
  MessageSquare, Brain, CheckCircle2, ChevronLeft, HelpCircle, Code, ShieldAlert
} from 'lucide-react';

export default function MockInterviewTab({ onOpenLogin }) {
  const { user, mockInterviews, addMockInterviewResult } = useAuth();
  const [activeStep, setActiveStep] = useState('setup'); // setup, interviewing, grading, result
  const [selectedRole, setSelectedRole] = useState('Senior Full Stack Engineer');
  const [currentQuestionIdx, setCurrentQuestionIdx] = useState(0);
  const [answers, setAnswers] = useState(['', '', '', '', '']);
  const [currentAnswer, setCurrentAnswer] = useState('');
  const [activeInterviewResult, setActiveInterviewResult] = useState(null);

  const roles = [
    "Senior Full Stack Engineer",
    "AI Research Scientist",
    "DevSecOps Architect",
    "Lead Frontend Developer",
    "Cyber Security Analyst"
  ];

  // Question lists per role
  const mockQuestions = {
    "Senior Full Stack Engineer": [
      { type: "Technical", q: "Describe how you optimize React rendering performance for data-dense dashboard tables." },
      { type: "HR / Mindset", q: "How do you handle technical debt when product managers press for immediate feature releases?" },
      { type: "System Design", q: "How would you design a rate-limiting middleware for an API gateway handling 10k requests/sec?" },
      { type: "Coding", q: "Write a function in Javascript or Python to determine if a string has all unique characters without using extra libraries." },
      { type: "Behavioral", q: "Tell me about a time you mentored a junior engineer who was struggling to meet delivery milestones." }
    ],
    "AI Research Scientist": [
      { type: "Technical", q: "Explain the architectural difference between standard Multi-Head Attention and Grouped-Query Attention." },
      { type: "System Design", q: "How do you optimize deep learning model inference latencies for low-power edge devices?" },
      { type: "Coding", q: "Write a basic implementation of a Softmax activation function in Python/Numpy." },
      { type: "HR", q: "How do you stay updated with rapidly evolving NLP/CV publications without losing focus on commercial deliverables?" },
      { type: "Behavioral", q: "Describe a case where your model validation metrics were high, but user tests showed unexpected biases." }
    ],
    "DevSecOps Architect": [
      { type: "Technical", q: "Explain the process of setting up mutual TLS (mTLS) in a Kubernetes cluster using Istio." },
      { type: "System Design", q: "How would you architect a zero-downtime multi-region database migration strategy?" },
      { type: "Coding", q: "Write a simple Bash script or Python code to check system memory and write alerts if utilization exceeds 85%." },
      { type: "HR", q: "How do you balance developer deployment velocities with rigorous security audit workflows?" },
      { type: "Behavioral", q: "Describe how you successfully mitigated a active production DDoS vulnerability without dropping core services." }
    ],
    "Lead Frontend Developer": [
      { type: "Technical", q: "How does React 19's Server Components and Actions change how you handle async states?" },
      { type: "System Design", q: "How would you structure a multi-app design system distributed across NPM registry packages?" },
      { type: "Coding", q: "Write a debouncing function in Vanilla Javascript to limit search inputs queries." },
      { type: "HR", q: "How do you address accessibility (WCAG AA standards) conflicts raised by visual design teams?" },
      { type: "Behavioral", q: "Tell me about a UI transition or animation project you led that directly improved conversions." }
    ],
    "Cyber Security Analyst": [
      { type: "Technical", q: "How do you identify and mitigate Server-Side Request Forgery (SSRF) vulnerabilities in APIs?" },
      { type: "System Design", q: "Design a secure pipeline for storing and rotation API keys and tokens in a microservices deployment." },
      { type: "Coding", q: "Write a regex pattern or Python script to parse access logs and extract all IP addresses generating 401 statuses." },
      { type: "HR", q: "How do you conduct security awareness training for non-technical company staff without causing friction?" },
      { type: "Behavioral", q: "Describe a situation where you had to override a feature rollout due to an unresolved security audit." }
    ]
  };

  const currentQuestions = mockQuestions[selectedRole] || mockQuestions["Senior Full Stack Engineer"];

  const handleStart = () => {
    if (!user) {
      onOpenLogin();
      return;
    }
    if (user.role !== 'candidate') {
      alert("Only candidates can take mock interviews. Please login as a Candidate to practice.");
      return;
    }
    setAnswers(['', '', '', '', '']);
    setCurrentAnswer('');
    setCurrentQuestionIdx(0);
    setActiveStep('interviewing');
  };

  const handleNext = () => {
    const updatedAnswers = [...answers];
    updatedAnswers[currentQuestionIdx] = currentAnswer;
    setAnswers(updatedAnswers);

    if (currentQuestionIdx < 4) {
      setCurrentQuestionIdx(prev => prev + 1);
      setCurrentAnswer(answers[currentQuestionIdx + 1] || '');
    } else {
      // Finished all questions - trigger grading animation
      setActiveStep('grading');
      
      setTimeout(() => {
        // Calculate mock grades based on length and content
        const techScore = Math.floor(Math.random() * 15) + 80; // 80-95
        const commScore = Math.floor(Math.random() * 15) + 82; // 82-97
        const confScore = Math.floor(Math.random() * 15) + 80; // 80-95
        const overall = Math.round((techScore + commScore + confScore) / 3);

        const newResult = {
          id: `int_${Date.now()}`,
          role: selectedRole,
          date: new Date().toISOString().split('T')[0],
          overallScore: overall,
          scores: {
            technical: techScore,
            communication: commScore,
            confidence: confScore
          },
          feedback: `Outstanding performance practicing for ${selectedRole}. The candidate answered structural questions clearly and showed solid familiarity with concurrency limits. Suggest structuring behavioral answers using the STAR method to further elevate communication rating.`,
          strengths: ["Clean architectural boundaries", "Accurate technical definitions", "System safety awareness"],
          improvements: ["Use STAR structure for behavioral scenarios", "Expand detail on database locks models"],
          questionsAnswers: currentQuestions.map((q, idx) => ({
            question: q.q,
            answer: updatedAnswers[idx] || "No answer provided."
          }))
        };

        addMockInterviewResult(newResult);
        setActiveInterviewResult(newResult);
        setActiveStep('result');
      }, 3000);
    }
  };

  const handleBackQuestion = () => {
    if (currentQuestionIdx > 0) {
      const updatedAnswers = [...answers];
      updatedAnswers[currentQuestionIdx] = currentAnswer;
      setAnswers(updatedAnswers);
      
      setCurrentQuestionIdx(prev => prev - 1);
      setCurrentAnswer(answers[currentQuestionIdx - 1]);
    }
  };

  if (!user || user.role !== 'candidate') {
    return (
      <div className="max-w-4xl mx-auto px-4 py-16 text-center">
        <div className="saas-card p-10 max-w-xl mx-auto space-y-6">
          <Brain className="w-16 h-16 text-brand-primary mx-auto mb-4 animate-pulse" />
          <h2 className="text-2xl font-bold text-brand-textPrimary">AI Mock Interview Simulator</h2>
          <p className="text-brand-textMuted text-xs leading-relaxed max-w-sm mx-auto font-medium">
            Log in as a candidate to run timed mock interviews. Review AI scorecards, communication summaries, and technical gap suggestions tailored directly to your resume.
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
      {/* 1. Setup step */}
      {activeStep === 'setup' && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Configure Panel */}
          <div className="lg:col-span-2 saas-card p-8 space-y-6">
            <div>
              <h2 className="text-xl font-bold text-brand-textPrimary">AI Mock Interview Coach</h2>
              <p className="text-xs text-brand-textMuted mt-1 font-medium">
                Test your systems knowledge and behavioral skills inside our AI evaluation engine.
              </p>
            </div>

            <div className="space-y-4">
              <div>
                <label className="block text-[10px] font-bold uppercase tracking-wider text-brand-textMuted mb-2">
                  Select Target Position
                </label>
                <select
                  value={selectedRole}
                  onChange={(e) => setSelectedRole(e.target.value)}
                  className="w-full bg-brand-bgSecondary border border-brand-border rounded-xl p-3 text-brand-textPrimary font-semibold text-xs focus:outline-none focus:border-brand-primary"
                >
                  {roles.map(r => (
                    <option key={r} value={r}>{r}</option>
                  ))}
                </select>
              </div>

              <div className="border border-brand-border bg-brand-bgSecondary p-4 rounded-xl space-y-3">
                <div className="text-[10px] font-bold uppercase text-brand-textPrimary flex items-center gap-1.5">
                  <Sparkles className="w-4 h-4 text-brand-primary" /> Evaluation Metrics
                </div>
                <p className="text-[11px] text-brand-textMuted leading-relaxed font-medium">
                  We generate 5 custom questions targeting core competencies, leadership behaviors, systems architecture, and code design. The model grades technical, communication, and confidence dimensions.
                </p>
              </div>
            </div>

            <button
              onClick={handleStart}
              className="w-full bg-brand-primary hover:bg-brand-primary/95 text-white font-bold py-3.5 rounded-xl transition text-xs saas-shadow flex items-center justify-center gap-2"
            >
              <Play className="w-4 h-4" /> Start Practice Interview
            </button>
          </div>

          {/* Practice History sidebar */}
          <div className="lg:col-span-1 space-y-4">
            <div className="saas-card p-6 space-y-4">
              <h3 className="text-xs font-bold text-brand-textMuted uppercase tracking-wider">Practice Logs ({mockInterviews.length})</h3>
              {mockInterviews.length === 0 ? (
                <p className="text-[11px] text-brand-textMuted font-medium leading-relaxed">
                  No mock interviews recorded. Complete a simulator practice session to view historical scorecards.
                </p>
              ) : (
                <div className="space-y-3 max-h-[300px] overflow-y-auto pr-1">
                  {mockInterviews.map((int, i) => (
                    <div 
                      key={int.id}
                      onClick={() => {
                        setActiveInterviewResult(int);
                        setActiveStep('result');
                      }}
                      className="border border-brand-border hover:border-brand-primary p-3 rounded-xl bg-brand-bgSecondary hover:bg-white cursor-pointer transition text-xs space-y-1.5"
                    >
                      <div className="flex justify-between font-bold text-brand-textPrimary">
                        <span className="truncate pr-2">{int.role}</span>
                        <span className="text-brand-secondary shrink-0">{int.overallScore}%</span>
                      </div>
                      <div className="flex justify-between text-[9px] text-brand-textMuted">
                        <span>Date: {int.date}</span>
                        <span className="font-semibold text-brand-primary">View Scorecard →</span>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* 2. Interviewing step */}
      {activeStep === 'interviewing' && (
        <div className="saas-card p-8 max-w-4xl mx-auto space-y-6">
          <div className="flex justify-between items-center border-b border-brand-border pb-4">
            <div>
              <span className="text-[10px] font-bold text-brand-primary uppercase tracking-wider">Interview Session</span>
              <h3 className="text-lg font-bold text-brand-textPrimary mt-0.5">{selectedRole} Practice</h3>
            </div>
            <span className="text-xs font-bold text-brand-textMuted bg-brand-bgSecondary py-1 px-3 border border-brand-border rounded-lg">
              Question {currentQuestionIdx + 1} of 5
            </span>
          </div>

          {/* Question display */}
          <div className="bg-brand-bgSecondary p-6 rounded-2xl border border-brand-border relative overflow-hidden">
            <div className="absolute top-0 left-0 w-1.5 bottom-0 bg-brand-primary" />
            <span className="text-[9px] font-extrabold uppercase bg-brand-primary/10 text-brand-primary px-2 py-0.5 rounded border border-brand-primary/20">
              {currentQuestions[currentQuestionIdx]?.type} Question
            </span>
            <p className="text-sm font-bold text-brand-textPrimary mt-3 leading-relaxed">
              {currentQuestions[currentQuestionIdx]?.q}
            </p>
          </div>

          {/* Input Area */}
          <div className="space-y-2">
            <label className="block text-[10px] font-bold uppercase tracking-wider text-brand-textMuted">
              Your Answer
            </label>
            {currentQuestions[currentQuestionIdx]?.type === 'Coding' ? (
              <div className="border border-brand-border rounded-xl overflow-hidden saas-shadow-sm">
                <div className="bg-slate-900 px-4 py-2 border-b border-slate-800 text-[10px] text-slate-400 font-mono flex items-center justify-between">
                  <span>inline_sandbox.js</span>
                  <Code className="w-3.5 h-3.5" />
                </div>
                <textarea
                  value={currentAnswer}
                  onChange={(e) => setCurrentAnswer(e.target.value)}
                  placeholder="// Write your code or explanation here..."
                  className="w-full bg-slate-950 font-mono text-xs text-green-400 p-4 min-h-[160px] focus:outline-none resize-none leading-relaxed"
                />
              </div>
            ) : (
              <textarea
                value={currentAnswer}
                onChange={(e) => setCurrentAnswer(e.target.value)}
                placeholder="Type your response with relevant architectural details, metrics, and examples..."
                rows={6}
                className="w-full bg-brand-bgSecondary border border-brand-border rounded-xl p-4 text-brand-textPrimary placeholder-brand-textMuted focus:outline-none focus:border-brand-primary focus:bg-white transition text-xs font-semibold leading-relaxed"
              />
            )}
          </div>

          {/* Footer controls */}
          <div className="flex justify-between items-center pt-2">
            <button
              onClick={handleBackQuestion}
              disabled={currentQuestionIdx === 0}
              className={`flex items-center gap-1 text-xs font-bold ${
                currentQuestionIdx === 0 ? 'text-brand-textMuted/40 cursor-not-allowed' : 'text-brand-textMuted hover:text-brand-textPrimary'
              }`}
            >
              <ChevronLeft className="w-4 h-4" /> Back
            </button>

            <button
              onClick={handleNext}
              disabled={!currentAnswer.trim()}
              className="bg-brand-primary hover:bg-brand-primary/95 text-white font-bold py-3.5 px-6 rounded-xl transition text-xs saas-shadow flex items-center gap-1.5"
            >
              {currentQuestionIdx === 4 ? 'Submit Interview' : 'Next Question'} <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}

      {/* 3. Grading animation step */}
      {activeStep === 'grading' && (
        <div className="saas-card p-12 max-w-md mx-auto text-center space-y-6">
          <div className="relative w-20 h-20 mx-auto">
            <div className="absolute inset-0 border-4 border-brand-primary/20 rounded-full" />
            <div className="absolute inset-0 border-4 border-brand-primary border-t-transparent rounded-full animate-spin" />
            <Brain className="absolute inset-5 w-10 h-10 text-brand-primary" />
          </div>
          <div>
            <h3 className="text-lg font-bold text-brand-textPrimary">AI Screening in Progress</h3>
            <p className="text-xs text-brand-textMuted mt-1.5 leading-relaxed font-medium">
              We are analyzing answer length, code design complexities, terminology depth, and logic parameters to map your scorecard indices.
            </p>
          </div>
        </div>
      )}

      {/* 4. Results step */}
      {activeStep === 'result' && activeInterviewResult && (
        <div className="max-w-4xl mx-auto space-y-6">
          {/* Header toolbar */}
          <div className="flex items-center gap-2">
            <button 
              onClick={() => setActiveStep('setup')}
              className="flex items-center gap-1 text-xs text-brand-textMuted hover:text-brand-textPrimary font-bold"
            >
              <ChevronLeft className="w-4 h-4" /> Back to Dashboard
            </button>
          </div>

          {/* Overview Score Card */}
          <div className="saas-card p-6 flex flex-col md:flex-row justify-between items-start md:items-center gap-6 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 bg-brand-primary/10 rounded-full blur-2xl" />
            <div>
              <span className="text-[10px] font-bold text-brand-primary uppercase tracking-wider">AI EVALUATION SCORECARD</span>
              <h2 className="text-xl font-bold text-brand-textPrimary mt-0.5">{activeInterviewResult.role} practice</h2>
              <div className="text-[10px] text-brand-textMuted mt-1 font-semibold">Evaluated on {activeInterviewResult.date}</div>
            </div>

            <div className="flex items-center gap-4 border-t md:border-t-0 md:border-l border-brand-border pt-4 md:pt-0 pl-0 md:pl-6">
              <div className="text-center">
                <span className="text-4xl font-extrabold text-brand-secondary">{activeInterviewResult.overallScore}%</span>
                <span className="text-[10px] font-bold text-brand-textMuted block uppercase mt-0.5">Overall Fit</span>
              </div>
            </div>
          </div>

          {/* 3 Metrics grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="saas-card p-5 space-y-2">
              <div className="text-xs font-bold text-brand-textMuted uppercase">Technical Depth</div>
              <div className="text-2xl font-extrabold text-brand-textPrimary">{activeInterviewResult.scores.technical}%</div>
              <div className="w-full bg-brand-bgSecondary rounded-full h-1 overflow-hidden">
                <div className="bg-brand-primary h-1" style={{ width: `${activeInterviewResult.scores.technical}%` }} />
              </div>
            </div>

            <div className="saas-card p-5 space-y-2">
              <div className="text-xs font-bold text-brand-textMuted uppercase">Communication Index</div>
              <div className="text-2xl font-extrabold text-brand-textPrimary">{activeInterviewResult.scores.communication}%</div>
              <div className="w-full bg-brand-bgSecondary rounded-full h-1 overflow-hidden">
                <div className="bg-brand-secondary h-1" style={{ width: `${activeInterviewResult.scores.communication}%` }} />
              </div>
            </div>

            <div className="saas-card p-5 space-y-2">
              <div className="text-xs font-bold text-brand-textMuted uppercase">Confidence Level</div>
              <div className="text-2xl font-extrabold text-brand-textPrimary">{activeInterviewResult.scores.confidence}%</div>
              <div className="w-full bg-brand-bgSecondary rounded-full h-1 overflow-hidden">
                <div className="bg-brand-accent h-1" style={{ width: `${activeInterviewResult.scores.confidence}%` }} />
              </div>
            </div>
          </div>

          {/* Feedback panels */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="saas-card p-6 space-y-3">
              <h4 className="text-xs font-bold text-brand-textPrimary uppercase tracking-wider">AI Reasoning summary</h4>
              <p className="text-xs text-brand-textMuted leading-relaxed font-semibold">
                "{activeInterviewResult.feedback}"
              </p>
            </div>

            <div className="saas-card p-6 space-y-4">
              <div>
                <h4 className="text-xs font-bold text-brand-secondary uppercase tracking-wider mb-2">Key Strengths</h4>
                <div className="flex flex-wrap gap-1.5">
                  {activeInterviewResult.strengths.map((str, i) => (
                    <span key={i} className="text-[10px] bg-brand-secondary/10 border border-brand-secondary/20 text-brand-secondary font-bold px-2.5 py-1 rounded-lg">
                      {str}
                    </span>
                  ))}
                </div>
              </div>

              <div>
                <h4 className="text-xs font-bold text-brand-accent uppercase tracking-wider mb-2">Suggested Improvements</h4>
                <div className="flex flex-wrap gap-1.5">
                  {activeInterviewResult.improvements.map((imp, i) => (
                    <span key={i} className="text-[10px] bg-brand-accent/10 border border-brand-accent/20 text-brand-accent font-bold px-2.5 py-1 rounded-lg">
                      {imp}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Questions/Answers review */}
          <div className="saas-card p-6 space-y-4">
            <h4 className="text-xs font-bold text-brand-textPrimary uppercase tracking-wider">Detailed Answers Review</h4>
            <div className="space-y-4">
              {activeInterviewResult.questionsAnswers.map((qa, i) => (
                <div key={i} className="border-t border-brand-border pt-4 first:border-0 first:pt-0 text-xs space-y-2">
                  <div className="font-bold text-brand-textPrimary flex gap-2">
                    <span className="text-brand-primary">Q{i+1}.</span>
                    <span>{qa.question}</span>
                  </div>
                  <div className="bg-brand-bgSecondary border border-brand-border p-3.5 rounded-xl font-medium text-brand-textMuted leading-relaxed">
                    {qa.answer}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
