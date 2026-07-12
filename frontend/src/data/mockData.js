export const mockUser = {
  id: '1',
  name: 'Vansh Sharma',
  email: 'vansh@example.com',
  role: 'student',
  college: 'IIT Delhi',
  branch: 'Computer Science',
  year: 3,
  skills: ['React', 'Node.js', 'Python', 'MongoDB', 'TypeScript'],
  resumeUrl: '/resume.pdf',
  avatar: null,
};

export const mockJobs = [
  {
    id: '1',
    title: 'Frontend Developer Intern',
    company: 'TechNova Labs',
    location: 'Remote',
    type: 'Internship',
    salary: '₹25,000/mo',
    skills: ['React', 'JavaScript', 'Tailwind CSS'],
    posted: '2 days ago',
    applicants: 48,
    description:
      'Join our product team to build beautiful, performant UIs using React and modern tooling. You will work closely with designers and backend engineers.',
    requirements: [
      'Strong knowledge of React and JavaScript',
      'Experience with Tailwind CSS or similar',
      'Good understanding of responsive design',
      'Currently pursuing CS or related degree',
    ],
    matchScore: 92,
  },
  {
    id: '2',
    title: 'Full Stack Developer',
    company: 'DataPulse AI',
    location: 'Bangalore',
    type: 'Full-time',
    salary: '₹12–18 LPA',
    skills: ['Node.js', 'React', 'MongoDB', 'AWS'],
    posted: '1 week ago',
    applicants: 124,
    description:
      'Build scalable AI-powered applications end-to-end. Work on our core hiring platform used by 50,000+ students.',
    requirements: [
      '2+ years experience with MERN stack',
      'Experience with cloud services (AWS/GCP)',
      'Strong problem-solving skills',
      'Passion for AI/ML products',
    ],
    matchScore: 85,
  },
  {
    id: '3',
    title: 'ML Engineer Intern',
    company: 'NeuralHire',
    location: 'Hyderabad',
    type: 'Internship',
    salary: '₹30,000/mo',
    skills: ['Python', 'TensorFlow', 'NLP', 'PyTorch'],
    posted: '3 days ago',
    applicants: 67,
    description:
      'Work on NLP models for resume parsing and job matching. Contribute to our ATS scoring engine.',
    requirements: [
      'Strong Python and ML fundamentals',
      'Experience with NLP libraries',
      'Familiarity with deep learning frameworks',
      'Published projects or Kaggle experience preferred',
    ],
    matchScore: 71,
  },
  {
    id: '4',
    title: 'Backend Engineer',
    company: 'CloudStack',
    location: 'Mumbai',
    type: 'Full-time',
    salary: '₹10–15 LPA',
    skills: ['Node.js', 'PostgreSQL', 'Redis', 'Docker'],
    posted: '5 days ago',
    applicants: 89,
    description:
      'Design and build robust APIs powering our enterprise SaaS platform. Focus on performance and reliability.',
    requirements: [
      'Expertise in Node.js/Express',
      'Database design experience',
      'Knowledge of caching and message queues',
      'DevOps familiarity is a plus',
    ],
    matchScore: 78,
  },
  {
    id: '5',
    title: 'UI/UX Designer',
    company: 'PixelCraft Studio',
    location: 'Remote',
    type: 'Contract',
    salary: '₹8–12 LPA',
    skills: ['Figma', 'UI Design', 'Prototyping', 'Design Systems'],
    posted: '1 day ago',
    applicants: 32,
    description:
      'Create stunning interfaces for our job portal and resume analyzer. Own the design system.',
    requirements: [
      'Portfolio demonstrating SaaS UI work',
      'Proficiency in Figma',
      'Understanding of design systems',
      'Ability to collaborate with developers',
    ],
    matchScore: 45,
  },
  {
    id: '6',
    title: 'DevOps Engineer',
    company: 'InfraCore',
    location: 'Pune',
    type: 'Full-time',
    salary: '₹14–20 LPA',
    skills: ['Docker', 'Kubernetes', 'CI/CD', 'AWS'],
    posted: '4 days ago',
    applicants: 56,
    description:
      'Manage cloud infrastructure and CI/CD pipelines for our high-traffic hiring platform.',
    requirements: [
      'Experience with Kubernetes and Docker',
      'Strong AWS/GCP knowledge',
      'CI/CD pipeline setup experience',
      'Monitoring and logging expertise',
    ],
    matchScore: 62,
  },
];

export const mockAppliedJobs = [
  { ...mockJobs[0], status: 'Under Review', appliedDate: 'Jan 15, 2026' },
  { ...mockJobs[1], status: 'Shortlisted', appliedDate: 'Jan 10, 2026' },
];

export const mockApplicants = [
  {
    id: 'a1',
    name: 'Priya Patel',
    email: 'priya@example.com',
    college: 'NIT Surat',
    atsScore: 88,
    skills: ['React', 'Node.js', 'MongoDB'],
    status: 'Shortlisted',
    appliedDate: 'Jan 18, 2026',
  },
  {
    id: 'a2',
    name: 'Rahul Verma',
    email: 'rahul@example.com',
    college: 'BITS Pilani',
    atsScore: 76,
    skills: ['Python', 'Django', 'PostgreSQL'],
    status: 'Under Review',
    appliedDate: 'Jan 17, 2026',
  },
  {
    id: 'a3',
    name: 'Ananya Singh',
    email: 'ananya@example.com',
    college: 'IIIT Hyderabad',
    atsScore: 94,
    skills: ['React', 'TypeScript', 'GraphQL'],
    status: 'Interview',
    appliedDate: 'Jan 16, 2026',
  },
  {
    id: 'a4',
    name: 'Karan Mehta',
    email: 'karan@example.com',
    college: 'DTU Delhi',
    atsScore: 65,
    skills: ['Java', 'Spring Boot', 'MySQL'],
    status: 'Rejected',
    appliedDate: 'Jan 14, 2026',
  },
];

export const mockResumeAnalysis = {
  atsScore: 82,
  skillsFound: ['React', 'Node.js', 'Python', 'MongoDB', 'JavaScript', 'Git', 'REST APIs'],
  missingSkills: ['Docker', 'AWS', 'TypeScript', 'CI/CD'],
  suggestions: [
    'Add quantifiable achievements to your experience section (e.g., "Improved load time by 40%")',
    'Include Docker and cloud deployment experience to match more full-stack roles',
    'Add a dedicated Projects section highlighting 2-3 strong portfolio pieces',
    'Use standard section headings (Experience, Education, Skills) for better ATS parsing',
    'Incorporate keywords from target job descriptions naturally into your summary',
  ],
  summary:
    'Strong full-stack profile with solid React and Node.js experience. Resume is well-structured but lacks cloud/DevOps keywords that appear in 68% of matching job postings. Adding TypeScript and containerization skills would boost your ATS score by an estimated 12-15 points.',
};

export const mockRecruiterStats = {
  totalJobs: 12,
  activeJobs: 8,
  totalApplicants: 347,
  shortlisted: 42,
  interviews: 18,
  hires: 5,
};

export const features = [
  {
    icon: 'Brain',
    title: 'AI Resume Analysis',
    description:
      'Get instant ATS scores, skill gap analysis, and personalized improvement suggestions powered by NLP.',
  },
  {
    icon: 'Target',
    title: 'Smart Job Matching',
    description:
      'Our AI matches your profile to the best opportunities based on skills, experience, and career goals.',
  },
  {
    icon: 'Zap',
    title: 'One-Click Apply',
    description:
      'Apply to multiple jobs with your optimized resume. Track applications in real-time from one dashboard.',
  },
  {
    icon: 'BarChart3',
    title: 'Recruiter Analytics',
    description:
      'Powerful dashboards for recruiters to manage postings, review applicants, and make data-driven hires.',
  },
  {
    icon: 'Shield',
    title: 'ATS-Optimized',
    description:
      'Resumes formatted and scored to pass Applicant Tracking Systems used by 98% of Fortune 500 companies.',
  },
  {
    icon: 'Users',
    title: 'Campus Connect',
    description:
      'Bridge the gap between students and recruiters with college-specific job feeds and placement drives.',
  },
];
