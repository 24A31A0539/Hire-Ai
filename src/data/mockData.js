// Mock Data for HIRE.AI platform

export const initialCandidates = [
  {
    id: "cand_1",
    name: "Sarah Jenkins",
    role: "Senior Full Stack Engineer",
    company: "TechCorp",
    experience: 8,
    skills: ["React", "Node.js", "TypeScript", "AWS", "GraphQL", "PostgreSQL"],
    matchScore: 95,
    status: "shortlisted",
    careerGrowth: 2, // 2 = Accelerated
    githubActivity: "high",
    endorsements: 14,
    // AI Advanced Recruitment Features
    careerTrajectoryScore: {
      score: 96,
      rank: "Top 2%",
      analysis: "Promoted twice in 3 years. Rapidly scaling impact from individual contributor to system architect."
    },
    skillGapTrainability: {
      score: 9.5,
      missingSkills: ["Kubernetes", "Redis"],
      trainabilityText: "Exceptional trainability (9.5/10). Estimated onboarding for missing cloud tools is less than 10 days based on prior AWS/DevOps adoption."
    },
    explainLikeARecruiter: "A powerhouse engineer who blends deep frontend mastery with solid backend architecture. Her progression at TechCorp shows outstanding leadership potential, and her active GitHub contributions prove she remains highly hands-on.",
    roleFitBreakdown: {
      technical: 96,
      leadership: 90,
      mindset: 95,
      domain: 88
    },
    hiddenTalent: {
      title: "Open-source Contributor & Mentor",
      description: "Maintains a Tailwind plugin with 50k+ downloads. Actively mentored 12 junior engineers in her previous company."
    }
  },
  {
    id: "cand_2",
    name: "David Chen",
    role: "AI Research Engineer",
    company: "DeepMindings",
    experience: 4,
    skills: ["Python", "PyTorch", "Transformers", "NLP", "Docker", "Git"],
    matchScore: 92,
    status: "shortlisted",
    careerGrowth: 2,
    githubActivity: "high",
    endorsements: 12,
    careerTrajectoryScore: {
      score: 94,
      rank: "Top 5%",
      analysis: "Transited from academia to high-impact ML engineering in under 12 months with multiple published works."
    },
    skillGapTrainability: {
      score: 9.0,
      missingSkills: ["Kubernetes", "React (basics)"],
      trainabilityText: "ML pipeline automation is strong. Fast learner, estimated 2 weeks to get familiar with full-stack pipeline integration."
    },
    explainLikeARecruiter: "Deep ML specialist who doesn't just train models, but knows how to ship them. His PyTorch knowledge is top-tier. Highly research-oriented but practical enough to drive commercial AI features.",
    roleFitBreakdown: {
      technical: 95,
      leadership: 72,
      mindset: 92,
      domain: 90
    },
    hiddenTalent: {
      title: "Algorithmic Speed Solver",
      description: "Top 1% Leetcode solver and Kaggle silver medalist. Has highly optimized pipeline compute costs by 35% in prior roles."
    }
  },
  {
    id: "cand_3",
    name: "Amara Okafor",
    role: "Lead Frontend Developer",
    company: "PixelCraft Studios",
    experience: 6,
    skills: ["React", "Next.js", "Tailwind CSS", "Framer Motion", "Redux", "Figma"],
    matchScore: 88,
    status: "in_progress",
    careerGrowth: 1, // 1 = Moderate
    githubActivity: "medium",
    endorsements: 9,
    careerTrajectoryScore: {
      score: 87,
      rank: "Top 15%",
      analysis: "Consistent delivery of complex UI systems. Steadily rose from UI Designer to Lead Frontend developer."
    },
    skillGapTrainability: {
      score: 8.8,
      missingSkills: ["Node.js", "GraphQL"],
      trainabilityText: "Excellent UI/UX comprehension. Quick to pick up server-side concepts; trainability score 8.8/10."
    },
    explainLikeARecruiter: "An absolute wizard with responsive interfaces and user experience. Her ability to translate Figma mockups into pixel-perfect, animated components makes her a critical frontend asset.",
    roleFitBreakdown: {
      technical: 90,
      leadership: 85,
      mindset: 86,
      domain: 80
    },
    hiddenTalent: {
      title: "Design System Advocate",
      description: "Spearheaded the internal UI design system at PixelCraft, decreasing developer design handoff time by 40%."
    }
  },
  {
    id: "cand_4",
    name: "Liam O'Connor",
    role: "DevOps Architect",
    company: "CloudShield",
    experience: 7,
    skills: ["Kubernetes", "Terraform", "Docker", "AWS", "CI/CD", "Python", "Bash"],
    matchScore: 91,
    status: "shortlisted",
    careerGrowth: 2,
    githubActivity: "medium",
    endorsements: 15,
    careerTrajectoryScore: {
      score: 93,
      rank: "Top 8%",
      analysis: "Expanded infrastructure scope from 50 servers to thousands of multi-region nodes within a hypergrowth startup."
    },
    skillGapTrainability: {
      score: 8.5,
      missingSkills: ["Go", "Rust"],
      trainabilityText: "Solid systems foundations. Missing scripting languages like Go can be picked up in a few weeks (trainability 8.5/10)."
    },
    explainLikeARecruiter: "An infrastructure architect who prioritizes reliability and cost-efficiency. He has successfully reduced AWS spend by $120k annually in his last company while implementing zero-downtime CI/CD.",
    roleFitBreakdown: {
      technical: 94,
      leadership: 80,
      mindset: 90,
      domain: 85
    },
    hiddenTalent: {
      title: "Disaster Recovery Champion",
      description: "Successfully recovered a corrupted production database during a ransom attack with zero user data loss."
    }
  },
  {
    id: "cand_5",
    name: "Elena Rostova",
    role: "Senior Backend Engineer",
    company: "CoreFintech",
    experience: 5,
    skills: ["Java", "Spring Boot", "PostgreSQL", "Kafka", "Docker", "Redis"],
    matchScore: 85,
    status: "in_progress",
    careerGrowth: 1,
    githubActivity: "low",
    endorsements: 8,
    careerTrajectoryScore: {
      score: 84,
      rank: "Top 20%",
      analysis: "Consistently built high-throughput financial microservices. High retention and high technical reliability."
    },
    skillGapTrainability: {
      score: 8.2,
      missingSkills: ["TypeScript", "AWS CloudFormation"],
      trainabilityText: "Highly specialized in structured Java environments. Transitions to cloud configuration will require some guidance."
    },
    explainLikeARecruiter: "A stable backend developer built for secure, low-latency, transactional operations. She is an expert in data modeling and database optimization, though less active in frontend or open source.",
    roleFitBreakdown: {
      technical: 89,
      leadership: 75,
      mindset: 80,
      domain: 93
    },
    hiddenTalent: {
      title: "FinTech Compliance Expert",
      description: "Deeply knowledgeable in PCI-DSS and GDPR compliance; designed several core systems for high-standard audits."
    }
  },
  {
    id: "cand_6",
    name: "Marcus Thompson",
    role: "Technical Product Manager",
    company: "SaaSify",
    experience: 7,
    skills: ["Product Roadmap", "SQL", "Agile", "API Design", "Mixpanel", "Jira"],
    matchScore: 79,
    status: "in_progress",
    careerGrowth: 1,
    githubActivity: "low",
    endorsements: 10,
    careerTrajectoryScore: {
      score: 81,
      rank: "Top 25%",
      analysis: "Successfully shifted from QA Engineer to Tech Product Manager, launching 4 major API products in 3 years."
    },
    skillGapTrainability: {
      score: 9.2,
      missingSkills: ["Python (for scripting)", "System Architecture"],
      trainabilityText: "Incredibly high trainability (9.2/10) for technical skills. Eager to bridge the gap between product and dev."
    },
    explainLikeARecruiter: "A product leader who can actually read code and query complex databases. His technical background makes him beloved by developers, and he does a great job structuring complex requirements.",
    roleFitBreakdown: {
      technical: 70,
      leadership: 92,
      mindset: 88,
      domain: 82
    },
    hiddenTalent: {
      title: "Community Moderator",
      description: "Moderator of a major product management forum with 20k members; writes weekly technical digests."
    }
  },
  {
    id: "cand_7",
    name: "Yuki Tanaka",
    role: "Cyber Security Analyst",
    company: "SecureNet",
    experience: 5,
    skills: ["Penetration Testing", "OWASP", "Wireshark", "Python", "Linux", "SIEM"],
    matchScore: 82,
    status: "shortlisted",
    careerGrowth: 1,
    githubActivity: "medium",
    endorsements: 11,
    careerTrajectoryScore: {
      score: 86,
      rank: "Top 18%",
      analysis: "Built security postures for enterprise clients. Progressing steadily into DevSecOps integrations."
    },
    skillGapTrainability: {
      score: 8.7,
      missingSkills: ["Terraform", "AWS Security Hub"],
      trainabilityText: "Understands system vulnerabilities deeply. Adapting to infrastructure-as-code security is a natural next step."
    },
    explainLikeARecruiter: "An ethical hacker who ensures security is shifted left in the SDLC. Yuki brings valuable threat-modeling instincts that standard software engineers often overlook.",
    roleFitBreakdown: {
      technical: 88,
      leadership: 70,
      mindset: 90,
      domain: 85
    },
    hiddenTalent: {
      title: "CTF Competer",
      description: "Regularly competes in global DefCon CTF (Capture the Flag) matches, ranking in the top 200 globally."
    }
  },
  {
    id: "cand_8",
    name: "Carlos Rodriguez",
    role: "Mobile App Developer",
    company: "AppLabs",
    experience: 4,
    skills: ["React Native", "Swift", "Kotlin", "Redux", "Firebase", "App Store Connect"],
    matchScore: 74,
    status: "in_progress",
    careerGrowth: 0, // 0 = Slow/Steady
    githubActivity: "medium",
    endorsements: 6,
    careerTrajectoryScore: {
      score: 75,
      rank: "Top 40%",
      analysis: "Consistent mobile developer focused on app stores submissions and multi-platform consistency."
    },
    skillGapTrainability: {
      score: 8.0,
      missingSkills: ["GraphQL", "CI/CD pipelines"],
      trainabilityText: "Knows local device APIs inside-out. Needs support for enterprise CI/CD mobile builds."
    },
    explainLikeARecruiter: "A dependable mobile engineer with a dual-native (iOS/Android) skillset using React Native. He is great at styling UI and handling offline sync, though backend systems are not his main focus.",
    roleFitBreakdown: {
      technical: 78,
      leadership: 65,
      mindset: 80,
      domain: 72
    },
    hiddenTalent: {
      title: "UI Animation Enthusiast",
      description: "Creates micro-interactions and publishes animation blueprints for native mobile screens on Dribbble."
    }
  },
  {
    id: "cand_9",
    name: "Emily Watson",
    role: "UI/UX Designer & Engineer",
    company: "DesignFlow Agency",
    experience: 2,
    skills: ["Figma", "HTML/CSS", "JavaScript", "Adobe CC", "Tailwind CSS"],
    matchScore: 65,
    status: "rejected",
    careerGrowth: 0,
    githubActivity: "low",
    endorsements: 4,
    careerTrajectoryScore: {
      score: 68,
      rank: "Top 50%",
      analysis: "Early career designer trying to pivot into frontend engineering roles. Strong design portfolio."
    },
    skillGapTrainability: {
      score: 9.0,
      missingSkills: ["React", "Node.js", "TypeScript"],
      trainabilityText: "Incredibly high design skills. Code logic is basic, but high motivation indicates high potential for bootcamp training."
    },
    explainLikeARecruiter: "A visual artist with strong HTML/CSS skills. Her design work is stunning, but she currently lacks the deep Javascript/React experience needed for our Senior developer roles.",
    roleFitBreakdown: {
      technical: 50,
      leadership: 60,
      mindset: 92,
      domain: 75
    },
    hiddenTalent: {
      title: "Accessibility Specialist",
      description: "Deeply committed to a11y standards (WCAG). Ensures all colors and designs pass screen-reader tests."
    }
  },
  {
    id: "cand_10",
    name: "Ryan Patel",
    role: "Junior Data Scientist",
    company: "DataPulse Corp",
    experience: 3,
    skills: ["Python", "Pandas", "SQL", "Tableau", "Scikit-Learn"],
    matchScore: 58,
    status: "rejected",
    careerGrowth: 0,
    githubActivity: "low",
    endorsements: 3,
    careerTrajectoryScore: {
      score: 60,
      rank: "Top 60%",
      analysis: "Focused on reporting, dashboarding, and basic regressions. Solid entry level data engineer."
    },
    skillGapTrainability: {
      score: 8.3,
      missingSkills: ["PyTorch", "NLP", "Docker"],
      trainabilityText: "Strong mathematical fundamentals. Needs practical training in advanced deep learning."
    },
    explainLikeARecruiter: "A junior analyst who writes excellent SQL queries and clean Pandas transformations. However, he does not yet have the deep learning, NLP, or deployment experience required for our engineering roles.",
    roleFitBreakdown: {
      technical: 58,
      leadership: 55,
      mindset: 75,
      domain: 60
    },
    hiddenTalent: {
      title: "Data Storytelling Trainer",
      description: "Volunteers at a non-profit, teaching data visualizations to high school students."
    }
  }
];

export const initialJobs = [
  {
    id: "job_1",
    title: "Senior Full Stack Engineer",
    company: "HIRE.AI",
    location: "Remote / San Francisco",
    description: "Join us in revolutionizing recruitments. You will design, build, and optimize semantic candidate ranking algorithms and construct modern, glassmorphism interfaces.",
    requiredSkills: ["React", "Node.js", "TypeScript", "Tailwind CSS", "PostgreSQL", "AWS"],
    experienceRequired: 6,
    salaryRange: "$140,000 - $180,000",
    postedDate: "2026-06-15"
  },
  {
    id: "job_2",
    title: "AI Research Scientist",
    company: "OpenMinds",
    location: "New York, NY",
    description: "Develop cutting-edge transformer models for resume parser, semantic query matching, and career progression models. Focus on latency reduction and high-quality representations.",
    requiredSkills: ["Python", "PyTorch", "Transformers", "NLP", "Docker"],
    experienceRequired: 4,
    salaryRange: "$160,000 - $210,000",
    postedDate: "2026-06-18"
  },
  {
    id: "job_3",
    title: "Lead Frontend Developer",
    company: "PixelCraft Studios",
    location: "Hybrid / Austin, TX",
    description: "Lead our creative team of developers in building breathtaking web app dashboards. You must have outstanding animations expertise and a passion for responsive layout excellence.",
    requiredSkills: ["React", "Next.js", "Tailwind CSS", "Framer Motion", "Redux", "Figma"],
    experienceRequired: 5,
    salaryRange: "$130,000 - $160,000",
    postedDate: "2026-06-10"
  },
  {
    id: "job_4",
    title: "DevSecOps Architect",
    company: "CloudShield",
    location: "Remote (US/Canada)",
    description: "Architect high-availability infrastructure deployments. Secure CI/CD pipelines, integrate static analysis tools, and manage multi-region Kubernetes clusters on AWS/GCP.",
    requiredSkills: ["Kubernetes", "Terraform", "Docker", "AWS", "CI/CD", "Python"],
    experienceRequired: 7,
    salaryRange: "$150,000 - $190,000",
    postedDate: "2026-06-12"
  },
  {
    id: "job_5",
    title: "Senior Backend Engineer",
    company: "RustDB",
    location: "London, UK",
    description: "Build robust, low-latency microservices with focus on relational data stores and streaming architectures. Ensure high transactional safety and concurrency controls.",
    requiredSkills: ["Java", "Spring Boot", "PostgreSQL", "Kafka", "Docker", "Redis"],
    experienceRequired: 5,
    salaryRange: "£90,000 - £120,000",
    postedDate: "2026-06-14"
  },
  {
    id: "job_6",
    title: "Technical Product Manager",
    company: "ScaleUp SaaS",
    location: "San Francisco, CA",
    description: "Bridge developers and customers by outlining technical specifications for our APIs. Actively build integrations, manage release schedules, and run database metrics.",
    requiredSkills: ["Product Roadmap", "SQL", "Agile", "API Design", "Mixpanel"],
    experienceRequired: 5,
    salaryRange: "$130,000 - $165,000",
    postedDate: "2026-06-08"
  },
  {
    id: "job_7",
    title: "Cyber Security Analyst",
    company: "SecureNet",
    location: "Remote / Chicago, IL",
    description: "Perform penetration testing, implement secure firewalls, analyze network vulnerabilities, and automate reporting tools to ensure 100% security compliance.",
    requiredSkills: ["Penetration Testing", "OWASP", "Wireshark", "Python", "Linux"],
    experienceRequired: 4,
    salaryRange: "$110,000 - $140,000",
    postedDate: "2026-06-11"
  },
  {
    id: "job_8",
    title: "Lead Mobile Developer",
    company: "SwiftApp Co",
    location: "Miami, FL",
    description: "Maintain and grow our iOS and Android applications. Create modular UI elements, orchestrate local database state, and optimize offline syncing capabilities.",
    requiredSkills: ["React Native", "Swift", "Kotlin", "Redux", "Firebase"],
    experienceRequired: 5,
    salaryRange: "$125,000 - $155,000",
    postedDate: "2026-06-07"
  },
  {
    id: "job_9",
    title: "UI/UX Designer",
    company: "DesignFlow Agency",
    location: "Remote / Seattle",
    description: "Design stunning wireframes, components libraries, and system mockups in Figma. Collaborate with developers to audit layout CSS accessibility and color contrast compliance.",
    requiredSkills: ["Figma", "HTML/CSS", "JavaScript", "Adobe CC", "Tailwind CSS"],
    experienceRequired: 3,
    salaryRange: "$80,000 - $110,000",
    postedDate: "2026-06-09"
  },
  {
    id: "job_10",
    title: "Senior Data Scientist",
    company: "DataPulse Corp",
    location: "Boston, MA",
    description: "Analyze large-scale application tracking metrics to predict candidate retention and company culture fit. Implement models and visualize findings using BI dashboards.",
    requiredSkills: ["Python", "Pandas", "SQL", "Tableau", "Scikit-Learn"],
    experienceRequired: 5,
    salaryRange: "$135,000 - $170,000",
    postedDate: "2026-06-16"
  }
];

export const initialHackathons = [
  {
    id: "hack_1",
    title: "AI-Rank 2026",
    description: "Build semantic search search engines using open-source embeddings that parse unstructured resumes and match jobs with >90% precision. Must deploy a live working prototype API.",
    timeLimit: "48 Hours",
    prize: "$15,000 USD",
    participantsCount: 382,
    deadline: "2026-06-25",
    isActive: true
  },
  {
    id: "hack_2",
    title: "Web3-Connect Recruit",
    description: "Construct decentralized application workflows where candidate credentials (certifications, degrees, contributions) are verified on-chain to guarantee zero resume tampering.",
    timeLimit: "72 Hours",
    prize: "$10,000 USD",
    participantsCount: 194,
    deadline: "2026-06-28",
    isActive: true
  },
  {
    id: "hack_3",
    title: "DataMatch Hackathon",
    description: "Train predictive ML hiring models using anonymized historical performance logs to identify factors predicting candidate success and long-term retention. Bias-mitigation features required.",
    timeLimit: "36 Hours",
    prize: "$8,000 USD",
    participantsCount: 421,
    deadline: "2026-06-30",
    isActive: true
  },
  {
    id: "hack_4",
    title: "UI-Wow Glassmorphism '25",
    description: "Design and implement beautiful UI landing pages and dashboard concepts using advanced modern CSS glassmorphism, blur styling, and Framer Motion micro-animations.",
    timeLimit: "24 Hours",
    prize: "$5,000 USD",
    participantsCount: 512,
    deadline: "2025-11-12",
    isActive: false
  },
  {
    id: "hack_5",
    title: "CodeFest Algorithm Optimization v2",
    description: "Optimize high-volume data stream parsing algorithms. The target is to reduce computational overhead in JSON serialization/deserialization by at least 60%.",
    timeLimit: "48 Hours",
    prize: "$12,000 USD",
    participantsCount: 689,
    deadline: "2026-04-18",
    isActive: false
  }
];

export const initialMockInterviews = [
  {
    id: "int_1",
    role: "Senior Full Stack Engineer",
    date: "2026-06-19",
    overallScore: 88,
    scores: {
      technical: 90,
      communication: 85,
      confidence: 90
    },
    feedback: "Sarah shows exceptional depth in React concurrent render cycles and state distribution patterns. Her explanation of Node event loop mechanics was flawless. Suggest reading up on modern Kubernetes replication strategies to optimize DevOps match indexes.",
    strengths: ["React Architecture", "Distributed State Management", "Node.js Event Optimization"],
    improvements: ["Kubernetes Deployment Models", "Caching Layer Latency (Redis)"],
    questionsAnswers: [
      {
        question: "Explain the difference between useEffect layout effects and standard renders in React.",
        answer: "useLayoutEffect fires synchronously after all DOM mutations but before the browser paints. Standard useEffect fires asynchronously after paint, making useLayoutEffect suitable for reads/mutations that affect visual layout to prevent flickering."
      },
      {
        question: "How do you secure server-to-server microservices APIs communication?",
        answer: "I leverage mutual TLS (mTLS) with internal service mesh proxies like Istio, alongside signed JWT tokens mapping specific service identities and scopes."
      }
    ]
  }
];

export const initialCodingChallenges = [
  {
    id: "ch_1",
    title: "3-Day Backend Eviction Challenge",
    difficulty: "Hard",
    techStack: "Node.js / Python",
    description: "Write an in-memory cache eviction service implementing an LRU policy with strict O(1) read/write complexity. The engine must support concurrent operations and optimize memory overhead to hold up to 10k key-value stores under 20MB.",
    rules: [
      "Strict O(1) search and replacement complexities required.",
      "Write solutions using core language modules only (no lodash/external containers).",
      "Benchmark metrics will assess latency stability under high parallel load."
    ],
    timeLimit: "3 Days",
    endsIn: "2 days 18 hours 14 mins",
    isActive: true,
    prize: "$10,000 USD",
    participantsCount: 142,
    leaderboard: [
      { name: "Sarah Jenkins", score: 98, runtime: "4.8ms" },
      { name: "Alex Rivera", score: 92, runtime: "6.2ms" },
      { name: "Marcus Thompson", score: 85, runtime: "7.9ms" }
    ],
    starterCode: `// Write an LRU Cache Eviction Service
class LRUCache {
  constructor(capacity) {
    this.capacity = capacity;
    this.cache = new Map();
  }

  get(key) {
    if (!this.cache.has(key)) return -1;
    const value = this.cache.get(key);
    this.cache.delete(key);
    this.cache.set(key, value);
    return value;
  }

  put(key, value) {
    if (this.cache.has(key)) {
      this.cache.delete(key);
    } else if (this.cache.size >= this.capacity) {
      const firstKey = this.cache.keys().next().value;
      this.cache.delete(firstKey);
    }
    this.cache.set(key, value);
  }
}
`
  },
  {
    id: "ch_2",
    title: "3-Day Reactive Stream Parser",
    difficulty: "Medium",
    techStack: "Go / Node.js",
    description: "Create a reactive stream parser that reads log streams, aggregates threat counts per IP within a 5-second sliding window, and flushes report logs containing unauthorized login flags.",
    rules: [
      "Process up to 50k log entries per second.",
      "Ensure thread safety and clean up memory pools after window closure."
    ],
    timeLimit: "Expired",
    endsIn: "Closed",
    isActive: false,
    prize: "$5,000 USD",
    participantsCount: 289,
    leaderboard: [
      { name: "Yuki Tanaka", score: 94, runtime: "12.4ms" },
      { name: "Liam O'Connor", score: 90, runtime: "14.1ms" }
    ],
    starterCode: `// Stream Parser Template`
  }
];

