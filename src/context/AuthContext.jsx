import React, { createContext, useContext, useState, useEffect } from 'react';
import { 
  initialCandidates, 
  initialJobs, 
  initialHackathons, 
  initialMockInterviews, 
  initialCodingChallenges 
} from '../data/mockData';

const AuthContext = createContext();

export const useAuth = () => {
  return useContext(AuthContext);
};

export const AuthProvider = ({ children }) => {
  // Load state from localStorage if it exists, otherwise use mock data
  const [user, setUser] = useState(() => {
    const savedUser = localStorage.getItem('hireai_user');
    return savedUser ? JSON.parse(savedUser) : null;
  });

  const [candidates, setCandidates] = useState(() => {
    const savedCandidates = localStorage.getItem('hireai_candidates');
    return savedCandidates ? JSON.parse(savedCandidates) : initialCandidates;
  });

  const [jobs, setJobs] = useState(() => {
    const savedJobs = localStorage.getItem('hireai_jobs');
    return savedJobs ? JSON.parse(savedJobs) : initialJobs;
  });

  const [hackathons, setHackathons] = useState(() => {
    const savedHackathons = localStorage.getItem('hireai_hackathons');
    return savedHackathons ? JSON.parse(savedHackathons) : initialHackathons;
  });

  const [appliedJobIds, setAppliedJobIds] = useState(() => {
    const savedApplied = localStorage.getItem('hireai_applied_jobs');
    return savedApplied ? JSON.parse(savedApplied) : [];
  });

  const [registeredHackathonIds, setRegisteredHackathonIds] = useState(() => {
    const savedRegistered = localStorage.getItem('hireai_registered_hacks');
    return savedRegistered ? JSON.parse(savedRegistered) : [];
  });

  // Timed challenges & AI Mock interviews
  const [codingChallenges, setCodingChallenges] = useState(() => {
    const saved = localStorage.getItem('hireai_coding_challenges');
    return saved ? JSON.parse(saved) : initialCodingChallenges;
  });

  const [registeredChallengeIds, setRegisteredChallengeIds] = useState(() => {
    const saved = localStorage.getItem('hireai_registered_challenges');
    return saved ? JSON.parse(saved) : [];
  });

  const [mockInterviews, setMockInterviews] = useState(() => {
    const saved = localStorage.getItem('hireai_mock_interviews');
    return saved ? JSON.parse(saved) : initialMockInterviews;
  });

  // Sync to localStorage
  useEffect(() => {
    if (user) {
      localStorage.setItem('hireai_user', JSON.stringify(user));
    } else {
      localStorage.removeItem('hireai_user');
    }
  }, [user]);

  useEffect(() => {
    localStorage.setItem('hireai_candidates', JSON.stringify(candidates));
  }, [candidates]);

  useEffect(() => {
    localStorage.setItem('hireai_jobs', JSON.stringify(jobs));
  }, [jobs]);

  useEffect(() => {
    localStorage.setItem('hireai_hackathons', JSON.stringify(hackathons));
  }, [hackathons]);

  useEffect(() => {
    localStorage.setItem('hireai_applied_jobs', JSON.stringify(appliedJobIds));
  }, [appliedJobIds]);

  useEffect(() => {
    localStorage.setItem('hireai_registered_hacks', JSON.stringify(registeredHackathonIds));
  }, [registeredHackathonIds]);

  useEffect(() => {
    localStorage.setItem('hireai_coding_challenges', JSON.stringify(codingChallenges));
  }, [codingChallenges]);

  useEffect(() => {
    localStorage.setItem('hireai_registered_challenges', JSON.stringify(registeredChallengeIds));
  }, [registeredChallengeIds]);

  useEffect(() => {
    localStorage.setItem('hireai_mock_interviews', JSON.stringify(mockInterviews));
  }, [mockInterviews]);

  // Auth Functions
  const login = (email, password) => {
    const trimmedEmail = email.toLowerCase().trim();
    
    let role = null;
    let name = "";
    
    if (trimmedEmail === 'admin@hire.ai' && password === 'admin123') {
      role = 'admin';
      name = 'Admin User';
    } else if (trimmedEmail === 'recruiter@hire.ai' && password === 'recruiter123') {
      role = 'recruiter';
      name = 'Global Recruiter';
    } else if (trimmedEmail === 'candidate@hire.ai' && password === 'candidate123') {
      role = 'candidate';
      name = 'Sarah Jenkins'; // Mapping to our top candidate in mock data for a seamless demo
    }

    if (role) {
      const loggedUser = { email: trimmedEmail, role, name };
      setUser(loggedUser);
      return { success: true, user: loggedUser };
    }
    
    return { success: false, message: 'Invalid credentials. Please check the pre-fills.' };
  };

  const logout = () => {
    setUser(null);
  };

  // Recruiter Dashboard Action
  const updateCandidateStatus = (candidateId, newStatus) => {
    setCandidates(prev => 
      prev.map(c => c.id === candidateId ? { ...c, status: newStatus } : c)
    );
  };

  // Admin Dashboard Actions
  const addJob = (newJob) => {
    const jobWithId = {
      ...newJob,
      id: `job_${Date.now()}`,
      postedDate: new Date().toISOString().split('T')[0]
    };
    setJobs(prev => [jobWithId, ...prev]);
  };

  const deleteJob = (jobId) => {
    setJobs(prev => prev.filter(j => j.id !== jobId));
  };

  // Candidate Actions
  const applyToJob = (jobId) => {
    if (!appliedJobIds.includes(jobId)) {
      setAppliedJobIds(prev => [...prev, jobId]);
      
      // Update Sarah Jenkins' status in the candidate list if she applies
      if (user && user.role === 'candidate') {
        setCandidates(prev =>
          prev.map(c => c.name === 'Sarah Jenkins' ? { ...c, status: 'in_progress' } : c)
        );
      }
    }
  };

  const registerForHackathon = (hackId) => {
    if (!registeredHackathonIds.includes(hackId)) {
      setRegisteredHackathonIds(prev => [...prev, hackId]);
      
      // Increment participant count in the hackathons list
      setHackathons(prev =>
        prev.map(h => h.id === hackId ? { ...h, participantsCount: h.participantsCount + 1 } : h)
      );
    }
  };

  // Timed Coding Challenges actions
  const registerForChallenge = (challengeId) => {
    if (!registeredChallengeIds.includes(challengeId)) {
      setRegisteredChallengeIds(prev => [...prev, challengeId]);
      setCodingChallenges(prev =>
        prev.map(ch => ch.id === challengeId ? { ...ch, participantsCount: ch.participantsCount + 1 } : ch)
      );
    }
  };

  const submitChallengeCode = (challengeId, code, score = 95, runtime = "5.1ms") => {
    const userName = user ? user.name : "Sarah Jenkins";
    
    setCodingChallenges(prev =>
      prev.map(ch => {
        if (ch.id === challengeId) {
          const exists = ch.leaderboard.some(l => l.name === userName);
          let newLeaderboard = [...ch.leaderboard];
          if (exists) {
            newLeaderboard = newLeaderboard.map(l => l.name === userName ? { ...l, score, runtime } : l);
          } else {
            newLeaderboard.push({ name: userName, score, runtime });
          }
          newLeaderboard.sort((a, b) => b.score - a.score);
          return { ...ch, leaderboard: newLeaderboard };
        }
        return ch;
      })
    );

    // Boost Sarah's score upon submission
    if (userName === 'Sarah Jenkins') {
      setCandidates(prev =>
        prev.map(c => c.name === 'Sarah Jenkins' ? {
          ...c,
          matchScore: Math.min(100, c.matchScore + 2),
          endorsements: c.endorsements + 1
        } : c)
      );
    }
  };

  // Mock Interview actions
  const addMockInterviewResult = (newInterview) => {
    setMockInterviews(prev => [newInterview, ...prev]);

    // Boost Sarah's score upon completing a mock interview
    const userName = user ? user.name : "Sarah Jenkins";
    if (userName === 'Sarah Jenkins') {
      setCandidates(prev =>
        prev.map(c => c.name === 'Sarah Jenkins' ? {
          ...c,
          matchScore: Math.min(100, Math.round((c.matchScore + newInterview.overallScore) / 2 + 5)),
          endorsements: c.endorsements + 2
        } : c)
      );
    }
  };

  // Reset demo back to initial state
  const resetDemoData = () => {
    setUser(null);
    setCandidates(initialCandidates);
    setJobs(initialJobs);
    setHackathons(initialHackathons);
    setMockInterviews(initialMockInterviews);
    setCodingChallenges(initialCodingChallenges);
    setAppliedJobIds([]);
    setRegisteredHackathonIds([]);
    setRegisteredChallengeIds([]);
    localStorage.clear();
  };

  return (
    <AuthContext.Provider value={{
      user,
      candidates,
      jobs,
      hackathons,
      appliedJobIds,
      registeredHackathonIds,
      codingChallenges,
      registeredChallengeIds,
      mockInterviews,
      login,
      logout,
      updateCandidateStatus,
      addJob,
      deleteJob,
      applyToJob,
      registerForHackathon,
      registerForChallenge,
      submitChallengeCode,
      addMockInterviewResult,
      resetDemoData
    }}>
      {children}
    </AuthContext.Provider>
  );
};
