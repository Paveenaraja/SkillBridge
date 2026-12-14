export type UserRole = 'student' | 'recruiter' | 'institution' | 'admin';

export interface UserProfile {
  id: string;
  name: string;
  email: string;
  avatar: string;
  role: UserRole;
  education: string;
  institutionName?: string;
  careerGoal: string;
  primaryInterest?: string;
  xp: number;
  level: number;
  skillScore: number;
  badges: string[];
}

export interface AssessmentQuestion {
  id: number;
  question: string;
  category: string;
  options: {
    label: string;
    text: string;
    weightVector: {
      tech: number;
      data: number;
      eng: number;
      design: number;
      business: number;
    };
  }[];
}

export interface EdgeInferenceResult {
  primaryInterest: string;
  confidence: number;
  latencyMs: number;
  ramUsage: string;
  breakdown: { category: string; score: number }[];
  explainableFactors: string[];
  recommendedCourseAreas: string[];
}

export interface Career {
  id: string;
  title: string;
  category: string;
  demand: 'Very High' | 'High' | 'Moderate';
  avgSalaryRange: string;
  growthRate: string;
  difficulty: 'Beginner' | 'Intermediate' | 'Advanced';
  description: string;
  requiredSkills: string[];
  recommendedCourseAreas: string[];
  careerPathways: string[];
  topEmployers: string[];
}

export interface Course {
  id: string;
  title: string;
  code: string;
  domain: string;
  durationYears: number;
  difficulty: 'Beginner' | 'Intermediate' | 'Advanced';
  overview: string;
  coreSubjects: string[];
  skillsBuilt: string[];
  suggestedProjects: string[];
  careerOpportunities: string[];
  roadmap: { year: string; title: string; subjects: string[] }[];
  industryDemandScore: number;
}

export interface SkillGapItem {
  skill: string;
  category: string;
  currentProficiency: number; // 0 - 100
  requiredProficiency: number; // 0 - 100
  status: 'Ready' | 'Minor Gap' | 'Critical Gap';
  recommendation: string;
}

export interface LearningModule {
  id: string;
  title: string;
  skill: string;
  progress: number;
  status: 'Completed' | 'In Progress' | 'Not Started';
  estimatedHours: number;
  resources: {
    learn: { type: string; title: string; link: string; duration: string }[];
    practice: { id: string; title: string; difficulty: string; xp: number }[];
    apply: { id: string; title: string; duration: string }[];
  };
}

export interface PracticeChallenge {
  id: string;
  title: string;
  category: 'Coding' | 'SQL' | 'Data Analysis' | 'Aptitude' | 'Technical MCQ';
  difficulty: 'Easy' | 'Intermediate' | 'Hard';
  xp: number;
  timeLimitMins: number;
  description: string;
  questionPrompt: string;
  codeTemplate?: string;
  options?: string[];
  correctAnswer?: string | number;
  sampleInput?: string;
  expectedOutput?: string;
  hints: string[];
}

export interface ProjectMilestone {
  id: number;
  title: string;
  description: string;
  status: 'Completed' | 'In Progress' | 'Locked';
  taskChecklist: string[];
}

export interface RealWorldProject {
  id: string;
  title: string;
  industry: string;
  companySponsor?: string;
  skills: string[];
  difficulty: 'Beginner' | 'Intermediate' | 'Advanced';
  estimatedHours: number;
  xp: number;
  summary: string;
  problemStatement: string;
  datasetInfo: string;
  milestones: ProjectMilestone[];
  skillEvidenceGenerated: string;
}

export interface VerifiedSkill {
  name: string;
  proficiency: number;
  verifiedBy: string;
  verifiedDate: string;
  badgeUrl?: string;
}

export interface SkillPassportData {
  passportId: string;
  issueDate: string;
  overallScore: number;
  verifiedSkills: VerifiedSkill[];
  completedProjectsCount: number;
  challengesSolvedCount: number;
  assessmentsCompletedCount: number;
  certificatesCount: number;
  projectsList: { title: string; date: string; score: string }[];
  certificationsList: { title: string; issuer: string; date: string }[];
  qrCodeValue: string;
}

export interface JobMatch {
  id: string;
  title: string;
  company: string;
  location: string;
  isRemote: boolean;
  salary: string;
  experienceLevel: string;
  overallMatch: number; // e.g. 92
  skillsMatchBreakdown: {
    matchedSkills: string[];
    missingSkills: string[];
  };
  scoreBreakdown: {
    requiredSkills: number; // 50% max
    assessmentScore: number; // 20% max
    projectsScore: number; // 15% max
    experienceScore: number; // 15% max
  };
  recommendedBeforeApplying: string;
  description: string;
  postedDaysAgo: number;
}

export interface RecruiterCandidate {
  id: string;
  name: string;
  role: string;
  matchPercentage: number;
  verifiedSkills: string[];
  projectsCompleted: number;
  skillScore: number;
  location: string;
  education: string;
  passportVerified: boolean;
}

export interface NotificationItem {
  id: string;
  title: string;
  message: string;
  time: string;
  type: 'skill' | 'project' | 'job' | 'system';
  read: boolean;
}
