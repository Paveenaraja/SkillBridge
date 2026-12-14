import {
  UserProfile,
  AssessmentQuestion,
  Career,
  Course,
  SkillGapItem,
  LearningModule,
  PracticeChallenge,
  RealWorldProject,
  SkillPassportData,
  JobMatch,
  RecruiterCandidate,
  NotificationItem
} from '../types';

export const DEMO_USER: UserProfile = {
  id: 'usr-98214',
  name: 'Praveen Kumar',
  email: 'praveen.k@skillbridge.edu.in',
  avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=250',
  role: 'student',
  education: '12th Grade / B.Tech Aspirant (AI & Data Science)',
  institutionName: 'Kendriya Vidyalaya / IIT Madras Online BSc',
  careerGoal: 'Data Analyst & AI Practitioner',
  primaryInterest: 'Technology & Computing',
  xp: 2480,
  level: 7,
  skillScore: 78,
  badges: ['Python Starter', 'SQL Explorer', 'Project Builder', 'AI Learner', 'Career Explorer']
};

export const ASSESSMENT_QUESTIONS: AssessmentQuestion[] = [
  {
    id: 1,
    question: "Which type of activity excites you the most when working on a computer?",
    category: "Interests",
    options: [
      { label: "A", text: "Building a mobile application or web page with code", weightVector: { tech: 9, data: 5, eng: 6, design: 4, business: 3 } },
      { label: "B", text: "Analyzing business trends and finding insights in large datasets", weightVector: { tech: 6, data: 10, eng: 3, design: 2, business: 7 } },
      { label: "C", text: "Designing user interfaces, posters, and creative graphics", weightVector: { tech: 4, data: 2, eng: 3, design: 10, business: 4 } },
      { label: "D", text: "Building circuit boards and microcontrollers for smart electronics", weightVector: { tech: 5, data: 3, eng: 10, design: 2, business: 2 } }
    ]
  },
  {
    id: 2,
    question: "How do you prefer to approach a complex real-world problem?",
    category: "Problem Solving",
    options: [
      { label: "A", text: "Decompose into step-by-step algorithms and code logic", weightVector: { tech: 9, data: 6, eng: 7, design: 3, business: 3 } },
      { label: "B", text: "Gather data, compute statistics, and test hypotheses", weightVector: { tech: 6, data: 10, eng: 4, design: 2, business: 6 } },
      { label: "C", text: "Visualize user journeys and brainstorm creative design flows", weightVector: { tech: 3, data: 3, eng: 2, design: 10, business: 5 } },
      { label: "D", text: "Assemble physical hardware components and measure sensor outputs", weightVector: { tech: 4, data: 3, eng: 10, design: 2, business: 2 } }
    ]
  },
  {
    id: 3,
    question: "When reading news about tech innovations, what grabs your attention first?",
    category: "Tech Interest",
    options: [
      { label: "A", text: "Generative AI models and machine learning algorithms", weightVector: { tech: 8, data: 9, eng: 6, design: 4, business: 5 } },
      { label: "B", text: "New cloud software platforms and mobile app ecosystems", weightVector: { tech: 9, data: 5, eng: 5, design: 6, business: 6 } },
      { label: "C", text: "Autonomous drones, IoT chips, and robotics systems", weightVector: { tech: 5, data: 4, eng: 10, design: 3, business: 3 } },
      { label: "D", text: "Fintech startups, market valuations, and digital business models", weightVector: { tech: 4, data: 6, eng: 2, design: 3, business: 10 } }
    ]
  },
  {
    id: 4,
    question: "Which subject or topic felt most natural to you in school?",
    category: "Academic Strengths",
    options: [
      { label: "A", text: "Mathematics & Statistics (Probability, Graphs, Functions)", weightVector: { tech: 7, data: 10, eng: 7, design: 1, business: 5 } },
      { label: "B", text: "Computer Science & Computer Programming", weightVector: { tech: 10, data: 7, eng: 6, design: 4, business: 3 } },
      { label: "C", text: "Physics, Circuits, and Electronics", weightVector: { tech: 5, data: 4, eng: 10, design: 2, business: 2 } },
      { label: "D", text: "Arts, Graphic Communication, and Media", weightVector: { tech: 2, data: 2, eng: 1, design: 10, business: 4 } }
    ]
  },
  {
    id: 5,
    question: "If you were assigned a college project, which role would you volunteer for?",
    category: "Working Style",
    options: [
      { label: "A", text: "Lead programmer writing core logic and API code", weightVector: { tech: 10, data: 5, eng: 6, design: 3, business: 3 } },
      { label: "B", text: "Data engineer gathering datasets and generating chart reports", weightVector: { tech: 5, data: 10, eng: 3, design: 4, business: 5 } },
      { label: "C", text: "UI designer creating slides, mockups, and visual assets", weightVector: { tech: 3, data: 2, eng: 1, design: 10, business: 4 } },
      { label: "D", text: "Hardware lead setting up sensors, wiring, and microcontrollers", weightVector: { tech: 4, data: 3, eng: 10, design: 2, business: 2 } }
    ]
  },
  {
    id: 6,
    question: "What type of software tools do you find most fascinating?",
    category: "Tools & Environment",
    options: [
      { label: "A", text: "Jupyter Notebooks, Pandas, SQL databases, and Power BI", weightVector: { tech: 6, data: 10, eng: 3, design: 2, business: 6 } },
      { label: "B", text: "VS Code, Git, Docker, and Web Development frameworks", weightVector: { tech: 10, data: 5, eng: 6, design: 4, business: 2 } },
      { label: "C", text: "Figma, Adobe XD, Blender, and Tailwind CSS", weightVector: { tech: 4, data: 2, eng: 1, design: 10, business: 3 } },
      { label: "D", text: "Arduino IDE, KiCad PCB software, and MATLAB", weightVector: { tech: 4, data: 3, eng: 10, design: 1, business: 2 } }
    ]
  },
  {
    id: 7,
    question: "How do you prefer to present your completed work to others?",
    category: "Communication",
    options: [
      { label: "A", text: "With interactive data charts and statistical key takeaways", weightVector: { tech: 4, data: 10, eng: 2, design: 4, business: 8 } },
      { label: "B", text: "With a live working demo of software or web application", weightVector: { tech: 10, data: 5, eng: 5, design: 5, business: 3 } },
      { label: "C", text: "With a polished visual slide deck and sleek video prototype", weightVector: { tech: 3, data: 3, eng: 1, design: 10, business: 6 } },
      { label: "D", text: "With a working physical hardware prototype displaying telemetry", weightVector: { tech: 4, data: 3, eng: 10, design: 2, business: 2 } }
    ]
  },
  {
    id: 8,
    question: "Which career milestone would make you feel most proud in 5 years?",
    category: "Aspirations",
    options: [
      { label: "A", text: "Building scalable AI solutions used by millions of users daily", weightVector: { tech: 9, data: 8, eng: 6, design: 3, business: 5 } },
      { label: "B", text: "Leading business intelligence & data strategy at a top firm", weightVector: { tech: 5, data: 10, eng: 2, design: 2, business: 9 } },
      { label: "C", text: "Designing iconic digital products with world-class user experience", weightVector: { tech: 4, data: 3, eng: 1, design: 10, business: 5 } },
      { label: "D", text: "Developing next-generation smart IoT chips and robotics", weightVector: { tech: 5, data: 3, eng: 10, design: 2, business: 3 } }
    ]
  },
  {
    id: 9,
    question: "How do you handle repetitive or tedious daily tasks?",
    category: "Automation Style",
    options: [
      { label: "A", text: "Write a Python script to automate the entire task automatically", weightVector: { tech: 10, data: 7, eng: 5, design: 2, business: 3 } },
      { label: "B", text: "Create an automated Excel macro or SQL query template", weightVector: { tech: 5, data: 10, eng: 2, design: 1, business: 7 } },
      { label: "C", text: "Design a reusable visual template to streamline future work", weightVector: { tech: 3, data: 2, eng: 1, design: 10, business: 4 } },
      { label: "D", text: "Configure a hardware timer or automated relay switch", weightVector: { tech: 4, data: 2, eng: 10, design: 1, business: 2 } }
    ]
  },
  {
    id: 10,
    question: "Which of these industry terms sounds most intriguing to master?",
    category: "Domain Curiosity",
    options: [
      { label: "A", text: "Neural Networks, Transformer Architectures & Data Pipelines", weightVector: { tech: 8, data: 10, eng: 6, design: 2, business: 4 } },
      { label: "B", text: "Microservices, Distributed Cloud & Full-Stack Architecture", weightVector: { tech: 10, data: 5, eng: 7, design: 3, business: 3 } },
      { label: "C", text: "Embedded C/C++, TinyML Edge Inference & RISC-V SoC", weightVector: { tech: 6, data: 4, eng: 10, design: 1, business: 2 } },
      { label: "D", text: "User Research, Micro-interactions & Design Systems", weightVector: { tech: 2, data: 2, eng: 1, design: 10, business: 4 } }
    ]
  },
  {
    id: 11,
    question: "When you run into a bug or error in your project, what do you do first?",
    category: "Debugging Approach",
    options: [
      { label: "A", text: "Inspect stack traces, console logs, and search GitHub issues", weightVector: { tech: 9, data: 6, eng: 6, design: 2, business: 2 } },
      { label: "B", text: "Check table schema, query outputs, and missing data values", weightVector: { tech: 5, data: 10, eng: 2, design: 1, business: 3 } },
      { label: "C", text: "Measure oscilloscope voltages and test circuit continuity", weightVector: { tech: 3, data: 2, eng: 10, design: 1, business: 1 } },
      { label: "D", text: "Re-evaluate layout grid alignment and visual contrast ratios", weightVector: { tech: 2, data: 1, eng: 1, design: 10, business: 2 } }
    ]
  },
  {
    id: 12,
    question: "What type of hackathon project would you build in 24 hours?",
    category: "Hackathon Style",
    options: [
      { label: "A", text: "An AI-powered smart decision engine or predictive dashboard", weightVector: { tech: 8, data: 10, eng: 5, design: 4, business: 6 } },
      { label: "B", text: "A real-time collaborative web application with instant chat", weightVector: { tech: 10, data: 4, eng: 5, design: 5, business: 4 } },
      { label: "C", text: "A smart wearable healthcare device using low-power sensors", weightVector: { tech: 5, data: 4, eng: 10, design: 2, business: 3 } },
      { label: "D", text: "An intuitive citizen service mobile app with high accessibility", weightVector: { tech: 5, data: 3, eng: 2, design: 9, business: 5 } }
    ]
  },
  {
    id: 13,
    question: "Which metric of success matters most to you in your career?",
    category: "Values",
    options: [
      { label: "A", text: "Accuracy, data rigor, and actionable business clarity", weightVector: { tech: 5, data: 10, eng: 3, design: 2, business: 8 } },
      { label: "B", text: "Code cleanliness, system uptime, and high scalability", weightVector: { tech: 10, data: 5, eng: 6, design: 2, business: 3 } },
      { label: "C", text: "Product aesthetics, seamless user delight, and accessibility", weightVector: { tech: 3, data: 2, eng: 1, design: 10, business: 5 } },
      { label: "D", text: "Energy efficiency, hardware reliability, and chip performance", weightVector: { tech: 4, data: 3, eng: 10, design: 1, business: 2 } }
    ]
  },
  {
    id: 14,
    question: "What is your preferred environment for learning new skills?",
    category: "Learning Style",
    options: [
      { label: "A", text: "Interactive coding environments and hands-on coding challenges", weightVector: { tech: 9, data: 7, eng: 5, design: 3, business: 2 } },
      { label: "B", text: "Working with datasets, Kaggle notebooks, and statistical cases", weightVector: { tech: 5, data: 10, eng: 2, design: 2, business: 5 } },
      { label: "C", text: "Hardware kit experimentation with breadboards and microchips", weightVector: { tech: 3, data: 2, eng: 10, design: 1, business: 1 } },
      { label: "D", text: "Visual design critique sessions and Figma prototyping labs", weightVector: { tech: 2, data: 1, eng: 1, design: 10, business: 3 } }
    ]
  },
  {
    id: 15,
    question: "Which Indian tech sector do you see growing fastest in the next decade?",
    category: "Market Outlook",
    options: [
      { label: "A", text: "AI & Data Engineering in Enterprise and Fintech", weightVector: { tech: 8, data: 10, eng: 5, design: 3, business: 7 } },
      { label: "B", text: "SaaS Software Export and Cloud Product Engineering", weightVector: { tech: 10, data: 5, eng: 6, design: 4, business: 6 } },
      { label: "C", text: "Semiconductor Manufacturing, EV & Embedded Electronics", weightVector: { tech: 4, data: 3, eng: 10, design: 1, business: 4 } },
      { label: "D", text: "Consumer Internet & Digital Design Services", weightVector: { tech: 4, data: 3, eng: 2, design: 9, business: 6 } }
    ]
  }
];

export const CAREERS_LIST: Career[] = [
  {
    id: 'car-1',
    title: 'Data Analyst',
    category: 'AI & Data',
    demand: 'Very High',
    avgSalaryRange: '₹6.5L - ₹14L / yr',
    growthRate: '+28% annually',
    difficulty: 'Intermediate',
    description: 'Data Analysts translate raw numerical data into actionable business intelligence using SQL, Python, statistics, and interactive BI dashboards.',
    requiredSkills: ['Python', 'SQL', 'Statistics', 'Power BI', 'Excel', 'Data Storytelling'],
    recommendedCourseAreas: ['B.Tech AI & Data Science', 'B.Sc Data Analytics', 'B.Tech CS (Data Specialization)'],
    careerPathways: ['Junior Data Analyst', 'BI Engineer', 'Senior Data Analyst', 'Lead Analytics Manager'],
    topEmployers: ['Flipkart', 'TCS', 'Jio Platforms', 'Fractal Analytics', 'Mu Sigma', 'Swiggy']
  },
  {
    id: 'car-2',
    title: 'Machine Learning Engineer',
    category: 'AI & Data',
    demand: 'Very High',
    avgSalaryRange: '₹9L - ₹22L / yr',
    growthRate: '+34% annually',
    difficulty: 'Advanced',
    description: 'ML Engineers design, train, evaluate, and deploy predictive models and deep learning pipelines into enterprise production systems.',
    requiredSkills: ['Python', 'PyTorch / TensorFlow', 'Machine Learning', 'Mathematics & Linear Algebra', 'MLOps', 'Docker'],
    recommendedCourseAreas: ['B.Tech Artificial Intelligence', 'B.Tech CS with AI Electives', 'M.Tech Data Science'],
    careerPathways: ['Junior ML Developer', 'ML Engineer', 'Senior ML Architect', 'AI Research Scientist'],
    topEmployers: ['Google India', 'Microsoft India', 'Ola Electric', 'Zoho', 'InMobi', 'PhonePe']
  },
  {
    id: 'car-3',
    title: 'Full Stack Software Engineer',
    category: 'Software Development',
    demand: 'Very High',
    avgSalaryRange: '₹7L - ₹18L / yr',
    growthRate: '+24% annually',
    difficulty: 'Intermediate',
    description: 'Full Stack Developers create modern web and cloud applications using modern frontend frameworks, backend APIs, and database technologies.',
    requiredSkills: ['React / Next.js', 'Node.js / Express', 'TypeScript', 'SQL / PostgreSQL', 'Git & CI/CD', 'REST APIs'],
    recommendedCourseAreas: ['B.Tech Computer Science', 'B.Tech Information Technology', 'BCA / MCA'],
    careerPathways: ['Software Engineer Trainee', 'Full Stack Developer', 'Senior Software Engineer', 'Engineering Manager'],
    topEmployers: ['Razorpay', 'CRED', 'Postman', 'Info Edge', 'Atlassian India', 'Freshworks']
  },
  {
    id: 'car-4',
    title: 'Embedded Systems & TinyML Developer',
    category: 'Electronics',
    demand: 'High',
    avgSalaryRange: '₹6L - ₹16L / yr',
    growthRate: '+30% annually',
    difficulty: 'Advanced',
    description: 'Embedded Developers engineer firmware for microcontrollers like VEGA RISC-V SoC, integrating TinyML models for low-power edge intelligence.',
    requiredSkills: ['C / C++', 'Embedded C', 'TinyML', 'RISC-V / ARM Architecture', 'RTOS', 'SPI / I2C / UART Protocol'],
    recommendedCourseAreas: ['B.Tech Electronics & Communication', 'B.Tech IoT & Embedded Systems', 'B.Tech Hardware Engineering'],
    careerPathways: ['Firmware Engineer', 'Embedded Developer', 'Edge AI Architect', 'Hardware R&D Director'],
    topEmployer: ['C-DAC India', 'Texas Instruments', 'Qualcomm India', 'L&T Technology Services', 'Bosch India'],
    topEmployers: ['C-DAC India', 'Texas Instruments', 'Qualcomm India', 'L&T Technology Services', 'Bosch India']
  },
  {
    id: 'car-5',
    title: 'Cybersecurity Analyst',
    category: 'Cybersecurity',
    demand: 'Very High',
    avgSalaryRange: '₹7L - ₹16L / yr',
    growthRate: '+31% annually',
    difficulty: 'Intermediate',
    description: 'Cybersecurity Analysts protect networks, cloud systems, and user data by auditing vulnerabilities, detecting threats, and managing SOC incidents.',
    requiredSkills: ['Network Security', 'Linux', 'Ethical Hacking', 'SIEM Tools', 'Python for Security', 'Cryptography'],
    recommendedCourseAreas: ['B.Tech Cybersecurity & Digital Forensics', 'B.Tech IT (Security Electives)', 'B.Sc Cyber Security'],
    careerPathways: ['SOC Analyst Level 1', 'Cybersecurity Specialist', 'Penetration Tester', 'Chief Information Security Officer (CISO)'],
    topEmployers: ['Wipro Cyber Security', 'Infosys Cobalt', 'KPMG India', 'Quick Heal Technologies', 'PwC India']
  },
  {
    id: 'car-6',
    title: 'UI/UX Product Designer',
    category: 'Design',
    demand: 'High',
    avgSalaryRange: '₹6L - ₹15L / yr',
    growthRate: '+22% annually',
    difficulty: 'Beginner',
    description: 'Product Designers research user needs, craft wireframes, interactive Figma prototypes, and establish scalable design systems.',
    requiredSkills: ['Figma', 'User Research', 'Wireframing', 'Prototyping', 'Design Systems', 'Micro-interactions'],
    recommendedCourseAreas: ['B.Des User Experience', 'B.Tech with HCI Minor', 'B.Sc Multimedia & Design'],
    careerPathways: ['Junior UI Designer', 'UI/UX Designer', 'Lead Product Designer', 'Head of Design'],
    topEmployers: ['Zomato', 'MakeMyTrip', 'Unacademy', 'Groww', 'Nykaa', 'Goibibo']
  }
];

export const COURSES_LIST: Course[] = [
  {
    id: 'crs-101',
    title: 'B.Tech Artificial Intelligence & Data Science',
    code: 'AI-DS-401',
    domain: 'AI & Data Science',
    durationYears: 4,
    difficulty: 'Intermediate',
    overview: 'A 4-year premier undergraduate engineering program blending computer science fundamentals with deep specialization in Python, Data Engineering, Machine Learning, and Edge AI deployment.',
    coreSubjects: [
      'Data Structures & Algorithms',
      'Database Management Systems (SQL)',
      'Probability & Inferential Statistics',
      'Machine Learning Algorithms',
      'Deep Learning & Computer Vision',
      'Big Data Pipelines & MLOps',
      'Edge AI & Embedded Inference'
    ],
    skillsBuilt: ['Python', 'SQL', 'Pandas & NumPy', 'Machine Learning', 'Power BI', 'Deep Learning', 'PyTorch'],
    suggestedProjects: [
      'Retail Sales Intelligence & Forecasting',
      'Smart Waste Classification with Edge AI',
      'Crop Disease Detection using Computer Vision'
    ],
    careerOpportunities: ['Data Analyst', 'Machine Learning Engineer', 'Data Engineer', 'AI Solutions Architect'],
    roadmap: [
      { year: 'Year 1', title: 'Foundation & Logic', subjects: ['Engineering Mathematics', 'Python Fundamentals', 'Digital Logic Design', 'C Programming'] },
      { year: 'Year 2', title: 'Core Computer Science', subjects: ['Data Structures in C++', 'Database Management Systems (SQL)', 'Probability & Statistics', 'Object Oriented Programming'] },
      { year: 'Year 3', title: 'Specialization & ML', subjects: ['Machine Learning', 'Data Visualization (Power BI)', 'Natural Language Processing', 'Computer Vision'] },
      { year: 'Year 4', title: 'Industry & Edge AI', subjects: ['Edge AI & TinyML', 'Capstone Industry Project', 'MLOps & Deployment', '6-Month Internship'] }
    ],
    industryDemandScore: 96
  },
  {
    id: 'crs-102',
    title: 'B.Tech Computer Science & Engineering',
    code: 'CSE-402',
    domain: 'Software Engineering',
    durationYears: 4,
    difficulty: 'Intermediate',
    overview: 'Comprehensive computer science engineering degree covering software systems, web technologies, cloud computing, data structures, and computer networks.',
    coreSubjects: [
      'Programming in C & Java',
      'Data Structures & Algorithm Analysis',
      'Operating Systems & Kernel',
      'Computer Networks & Protocols',
      'Full Stack Web Development (React/Node)',
      'Cloud Computing & DevOps'
    ],
    skillsBuilt: ['Java / C++', 'React / TypeScript', 'Node.js', 'PostgreSQL', 'Docker', 'Git'],
    suggestedProjects: ['Microservices E-Commerce API', 'Real-time Collaborative Whiteboard', 'Cloud File Management System'],
    careerOpportunities: ['Full Stack Developer', 'Backend Software Engineer', 'DevOps Engineer', 'Cloud Architect'],
    roadmap: [
      { year: 'Year 1', title: 'Fundamentals', subjects: ['Calculus', 'C Programming', 'Physics for Computing', 'Basic Electrical Engineering'] },
      { year: 'Year 2', title: 'Core Systems', subjects: ['Data Structures', 'Discrete Mathematics', 'Java OOP', 'Database Systems'] },
      { year: 'Year 3', title: 'Web & Networks', subjects: ['Computer Networks', 'Operating Systems', 'Full Stack Development', 'Software Engineering'] },
      { year: 'Year 4', title: 'Cloud & Capstone', subjects: ['Distributed Cloud Systems', 'System Design', 'Major Industry Project', 'Placement Internship'] }
    ],
    industryDemandScore: 94
  },
  {
    id: 'crs-103',
    title: 'B.Tech Electronics & Embedded Systems (IoT)',
    code: 'ECE-IoT-403',
    domain: 'Electronics & Hardware',
    durationYears: 4,
    difficulty: 'Advanced',
    overview: 'An industry-aligned hardware-software degree focused on microcontrollers (VEGA RISC-V SoC), sensor telemetry, embedded C programming, and low-power TinyML edge computing.',
    coreSubjects: [
      'Microprocessors & Microcontrollers',
      'Embedded C & Hardware Protocols',
      'VLSI & SoC Architecture',
      'IoT Sensor Networks',
      'TinyML & Edge AI Deployment',
      'Digital Signal Processing'
    ],
    skillsBuilt: ['C / Embedded C', 'RISC-V Architecture', 'TinyML', 'Sensors & Hardware', 'RTOS', 'KiCad'],
    suggestedProjects: ['VEGA RISC-V Edge AI Smart Meter', 'IoT Environmental Sensor Station', 'Low-power Wearable Health Tracker'],
    careerOpportunities: ['Embedded Developer', 'TinyML Firmware Engineer', 'IoT Architect', 'Hardware R&D Specialist'],
    roadmap: [
      { year: 'Year 1', title: 'Circuit Essentials', subjects: ['Circuit Theory', 'Linear Algebra', 'C Programming', 'Electronic Devices'] },
      { year: 'Year 2', title: 'Microcontrollers', subjects: ['Analog Circuits', 'Digital Electronics', '8051 / ARM Assembly', 'Embedded C'] },
      { year: 'Year 3', title: 'SoC & TinyML', subjects: ['RISC-V SoC Design', 'Sensors & Interfacing', 'TinyML Edge Models', 'RTOS Kernels'] },
      { year: 'Year 4', title: 'Hardware Capstone', subjects: ['Hardware Prototype Lab', 'Edge IoT Capstone', 'Industry Internship'] }
    ],
    industryDemandScore: 89
  }
];

export const SKILL_GAP_ITEMS: SkillGapItem[] = [
  { skill: 'Python', category: 'Programming', currentProficiency: 82, requiredProficiency: 80, status: 'Ready', recommendation: 'Great proficiency! Maintain by building automation scripts.' },
  { skill: 'SQL & Database Queries', category: 'Data Management', currentProficiency: 65, requiredProficiency: 85, status: 'Minor Gap', recommendation: 'Complete SQL Intermediate & Practice Window Functions.' },
  { skill: 'Inferential Statistics', category: 'Mathematics', currentProficiency: 55, requiredProficiency: 75, status: 'Minor Gap', recommendation: 'Complete Statistics Quiz & Hypothesis Testing module.' },
  { skill: 'Power BI Dashboarding', category: 'Data Visualization', currentProficiency: 40, requiredProficiency: 75, status: 'Critical Gap', recommendation: 'Build Retail Sales Intelligence Project to gain hands-on practice.' },
  { skill: 'Excel & Data Cleaning', category: 'Tools', currentProficiency: 78, requiredProficiency: 80, status: 'Ready', recommendation: 'Solid skills in formulas and pivot tables.' }
];

export const LEARNING_MODULES: LearningModule[] = [
  {
    id: 'mod-1',
    title: 'Python for Data Analysis',
    skill: 'Python',
    progress: 100,
    status: 'Completed',
    estimatedHours: 12,
    resources: {
      learn: [
        { type: 'Documentation', title: 'Pandas & NumPy Quickstart', link: 'https://pandas.pydata.org', duration: '25 min' },
        { type: 'Video', title: 'Data Cleaning & Wrangling Masterclass', link: '#', duration: '45 min' }
      ],
      practice: [
        { id: 'chal-101', title: 'Array Manipulation in NumPy', difficulty: 'Easy', xp: 50 },
        { id: 'chal-102', title: 'Dataframe Filtering with Pandas', difficulty: 'Intermediate', xp: 80 }
      ],
      apply: [
        { id: 'prj-1', title: 'Clean and Structure E-Commerce Transaction Logs', duration: '2 hours' }
      ]
    }
  },
  {
    id: 'mod-2',
    title: 'SQL & Relational Databases',
    skill: 'SQL',
    progress: 80,
    status: 'In Progress',
    estimatedHours: 15,
    resources: {
      learn: [
        { type: 'Guide', title: 'SQL Joins & Grouping Deep Dive', link: '#', duration: '30 min' },
        { type: 'Video', title: 'Window Functions & Subqueries', link: '#', duration: '50 min' }
      ],
      practice: [
        { id: 'chal-201', title: 'Customer Churn SQL Query Challenge', difficulty: 'Intermediate', xp: 100 },
        { id: 'chal-202', title: 'Aggregating Monthly Revenue by Region', difficulty: 'Intermediate', xp: 90 }
      ],
      apply: [
        { id: 'prj-2', title: 'Build a Relational Database for E-Learning Platform', duration: '3 hours' }
      ]
    }
  },
  {
    id: 'mod-3',
    title: 'Business Intelligence with Power BI',
    skill: 'Power BI',
    progress: 40,
    status: 'In Progress',
    estimatedHours: 18,
    resources: {
      learn: [
        { type: 'Course', title: 'DAX Language & Data Modeling in Power BI', link: '#', duration: '1 hour' },
        { type: 'Article', title: 'Designing High-Impact Executive Dashboards', link: '#', duration: '20 min' }
      ],
      practice: [
        { id: 'chal-301', title: 'Creating Measures using DAX CALCULATE()', difficulty: 'Intermediate', xp: 110 }
      ],
      apply: [
        { id: 'prj-3', title: 'Build Executive Sales Performance Dashboard', duration: '4 hours' }
      ]
    }
  }
];

export const PRACTICE_CHALLENGES: PracticeChallenge[] = [
  {
    id: 'chal-sql-101',
    title: 'Customer Order Aggregation Query',
    category: 'SQL',
    difficulty: 'Intermediate',
    xp: 100,
    timeLimitMins: 15,
    description: 'Write a SQL query to calculate the total order value and total number of orders placed by each customer in 2026, filtered for customers with at least 3 orders.',
    questionPrompt: `Given a table 'orders' with columns (order_id, customer_id, order_date, total_amount):
Write SQL to return (customer_id, order_count, total_spent) for orders in 2026 where order_count >= 3.`,
    codeTemplate: `SELECT 
  customer_id, 
  COUNT(order_id) AS order_count, 
  SUM(total_amount) AS total_spent 
FROM orders 
WHERE strftime('%Y', order_date) = '2026'
GROUP BY customer_id
HAVING order_count >= 3
ORDER BY total_spent DESC;`,
    hints: [
      'Use GROUP BY customer_id to aggregate orders per user',
      'Filter grouped results using HAVING COUNT(order_id) >= 3',
      'Filter dates using WHERE clause for year 2026'
    ]
  },
  {
    id: 'chal-py-102',
    title: 'Detect Outliers in Sensor Dataset',
    category: 'Coding',
    difficulty: 'Intermediate',
    xp: 120,
    timeLimitMins: 20,
    description: 'Implement a Python function using Pandas to compute the IQR (Interquartile Range) and flag readings that exceed 1.5 times the IQR.',
    questionPrompt: 'Complete the Python function `detect_outliers(df, column_name)` returning a boolean mask series.',
    codeTemplate: `import pandas as pd
import numpy as np

def detect_outliers(df, column_name):
    q1 = df[column_name].quantile(0.25)
    q3 = df[column_name].quantile(0.75)
    iqr = q3 - q1
    lower_bound = q1 - 1.5 * iqr
    upper_bound = q3 + 1.5 * iqr
    return (df[column_name] < lower_bound) | (df[column_name] > upper_bound)`,
    hints: ['Calculate quantile(0.25) and quantile(0.75)', 'Lower bound = Q1 - 1.5 * IQR']
  },
  {
    id: 'chal-mcq-103',
    title: 'Model Evaluation & Confusion Matrix',
    category: 'Technical MCQ',
    difficulty: 'Easy',
    xp: 60,
    timeLimitMins: 10,
    description: 'In a medical diagnostic classifier for rare disease detection, which metric should be prioritized to minimize missed positive diagnoses?',
    questionPrompt: 'Select the primary evaluation metric:',
    options: ['Accuracy', 'Recall (Sensitivity)', 'Precision', 'Specific Gravity'],
    correctAnswer: 'Recall (Sensitivity)',
    hints: ['Recall measures the proportion of actual positives correctly identified, avoiding False Negatives.']
  }
];

export const REAL_WORLD_PROJECTS: RealWorldProject[] = [
  {
    id: 'proj-101',
    title: 'Retail Sales Intelligence & Revenue Forecasting',
    industry: 'Retail & E-Commerce',
    companySponsor: 'Flipkart / Smart Retail Lab',
    skills: ['Python', 'Pandas', 'SQL', 'Power BI', 'Time Series Analysis'],
    difficulty: 'Intermediate',
    estimatedHours: 12,
    xp: 500,
    summary: 'Analyze 500,000+ retail transaction records across Indian metro cities, build automated SQL data pipelines, clean anomaly values, and construct an executive Power BI dashboard.',
    problemStatement: 'Retail executives lack real-time visibility into regional sales drops, top-performing SKUs, and inventory stock-outs across 12 distribution centers in South India.',
    datasetInfo: '500,000+ CSV transactions containing order_id, product_category, store_location, total_amount, discount, customer_rating, date.',
    milestones: [
      { id: 1, title: 'Dataset Acquisition & Schema Setup', description: 'Download CSV and load into SQLite/PostgreSQL database table', status: 'Completed', taskChecklist: ['Load dataset into Pandas', 'Audit missing values & duplicates', 'Create database schema'] },
      { id: 2, title: 'Exploratory Data Analysis (EDA)', description: 'Perform statistical analysis on average basket value and sales trends', status: 'Completed', taskChecklist: ['Compute monthly sales growth', 'Identify top 10 revenue SKUs', 'Calculate category discount impact'] },
      { id: 3, title: 'SQL Data Pipeline Construction', description: 'Write SQL views for daily sales summaries and regional breakdown', status: 'In Progress', taskChecklist: ['Create SQL view for store metrics', 'Optimize query performance with indexes'] },
      { id: 4, title: 'Power BI Dashboard Development', description: 'Design interactive dashboard with slicers and KPI cards', status: 'Locked', taskChecklist: ['Build DAX measures for YoY Growth', 'Design executive summary page'] },
      { id: 5, title: 'Final Project Submission & Review', description: 'Export interactive dashboard & record 3-minute video walkthrough', status: 'Locked', taskChecklist: ['Submit GitHub repository', 'Mint Skill Passport Evidence'] }
    ],
    skillEvidenceGenerated: 'Verified Competency in SQL Pipeline Engineering & Power BI Executive Dashboarding'
  },
  {
    id: 'proj-102',
    title: 'Smart Waste Classification with Edge AI',
    industry: 'Smart Cities & CleanTech',
    companySponsor: 'C-DAC & Smart City Mission',
    skills: ['Python', 'Computer Vision', 'TinyML', 'VEGA RISC-V', 'OpenCV'],
    difficulty: 'Advanced',
    estimatedHours: 18,
    xp: 650,
    summary: 'Train a lightweight MobileNet model on waste images (biodegradable vs recyclable), quantize the model for TinyML, and deploy onto the VEGA ARIES V2 RISC-V board for bin sorting.',
    problemStatement: 'Municipal smart bins require instant, low-power image classification at under 20ms without depending on continuous internet connectivity.',
    datasetInfo: '10,000 labeled images of plastic bottles, organic waste, paper, and glass containers.',
    milestones: [
      { id: 1, title: 'Dataset Preprocessing & Augmentation', description: 'Resize images to 96x96 grayscale for microcontroller deployment', status: 'Completed', taskChecklist: ['Resize & normalize image tensor', 'Split train/val/test split'] },
      { id: 2, title: 'Model Training & Quantization', description: 'Train CNN model and convert to TensorFlow Lite Micro float16/int8', status: 'Completed', taskChecklist: ['Train MobileNet backbone', 'Quantize model to <120KB footprint'] },
      { id: 3, title: 'VEGA ARIES Board Flashing', description: 'Flash C++ array header onto VEGA RISC-V SoC firmware', status: 'In Progress', taskChecklist: ['Integrate TFLite Micro runtime in C++', 'Test camera sensor SPI feed'] },
      { id: 4, title: 'Real-time Telemetry & Sorting', description: 'Measure classification latency and servo motor actuation trigger', status: 'Locked', taskChecklist: ['Measure SRAM memory footprint', 'Benchmark latency <15ms'] },
      { id: 5, title: 'Verification & Skill Passport', description: 'Submit edge hardware logs and project demonstration video', status: 'Locked', taskChecklist: ['Verify TinyML badge'] }
    ],
    skillEvidenceGenerated: 'Verified Capability in Edge AI Hardware Deployment & Computer Vision Quantization'
  },
  {
    id: 'proj-103',
    title: 'Crop Disease Detection for Agriculture',
    industry: 'AgriTech',
    companySponsor: 'ICAR & AgriStartup Accelerator',
    skills: ['Python', 'Convolutional Neural Networks', 'PyTorch', 'Data Augmentation'],
    difficulty: 'Intermediate',
    estimatedHours: 15,
    xp: 550,
    summary: 'Build a deep learning classifier that detects early tomato and paddy leaf blights from smartphone photos to guide smallholder farmers.',
    problemStatement: 'Crop losses due to undetected fungal leaf blights cost Indian farmers over ₹15,000 crore annually.',
    datasetInfo: '15,000 plant village leaf disease images across 8 major crop species.',
    milestones: [
      { id: 1, title: 'Image Data Preparation', description: 'Apply color jittering and rotation augmentation', status: 'Completed', taskChecklist: ['Data pipeline setup'] },
      { id: 2, title: 'ResNet Classifier Training', description: 'Achieve 94%+ accuracy on leaf disease classification', status: 'In Progress', taskChecklist: ['Train PyTorch ResNet18 model'] },
      { id: 3, title: 'Web App Deployment', description: 'Build drag-and-drop web portal for instant crop diagnosis', status: 'Locked', taskChecklist: ['Deploy inference API'] }
    ],
    skillEvidenceGenerated: 'Verified Expertise in PyTorch Deep Learning & Image Classification'
  }
];

export const SKILL_PASSPORT_DATA: SkillPassportData = {
  passportId: 'SBE-2026-IND-98214',
  issueDate: '12 August 2026',
  overallScore: 78,
  verifiedSkills: [
    { name: 'Python Data Science', proficiency: 82, verifiedBy: 'SkillBridge Automated Code Evaluator', verifiedDate: '02 Aug 2026' },
    { name: 'SQL & Database Queries', proficiency: 85, verifiedBy: 'Flipkart Retail Sales Project Benchmark', verifiedDate: '10 Aug 2026' },
    { name: 'TinyML Edge Classification', proficiency: 76, verifiedBy: 'VEGA ARIES V2 Hardware Simulator', verifiedDate: '08 Aug 2026' },
    { name: 'Statistical Hypothesis Testing', proficiency: 72, verifiedBy: 'NPTEL / SkillBridge AI Assessment', verifiedDate: '11 Aug 2026' },
    { name: 'Power BI Visualization', proficiency: 68, verifiedBy: 'SkillBridge Industry Project Evaluation', verifiedDate: '05 Aug 2026' }
  ],
  completedProjectsCount: 3,
  challengesSolvedCount: 18,
  assessmentsCompletedCount: 7,
  certificatesCount: 4,
  projectsList: [
    { title: 'Retail Sales Intelligence & Revenue Forecasting', date: 'August 2026', score: '94/100' },
    { title: 'Smart Waste Classification with Edge AI', date: 'July 2026', score: '91/100' },
    { title: 'Customer Churn SQL Pipeline & Analytics', date: 'June 2026', score: '88/100' }
  ],
  certificationsList: [
    { title: 'VEGA RISC-V Edge AI Specialist Certification', issuer: 'SkillBridge & C-DAC', date: 'July 2026' },
    { title: 'SQL & Data Engineering Fundamentals', issuer: 'SkillBridge Edge', date: 'June 2026' },
    { title: 'Python for Data Analysis Badge', issuer: 'SkillBridge Edge', date: 'May 2026' },
    { title: 'Career Interest & Aptitude Verified', issuer: 'VEGA ARIES TinyML Engine', date: 'August 2026' }
  ],
  qrCodeValue: 'https://ais-dev-popkzod5ffsnvqszl46xgs-732584678700.asia-east1.run.app/passport?id=SBE-2026-IND-98214'
};

export const JOBS_LIST: JobMatch[] = [
  {
    id: 'job-501',
    title: 'Junior Data Analyst',
    company: 'TechNova Solutions',
    location: 'Bengaluru, Karnataka',
    isRemote: true,
    salary: '₹6.5L - ₹9.0L / yr',
    experienceLevel: '0-2 Years (Freshers Welcome)',
    overallMatch: 92,
    skillsMatchBreakdown: {
      matchedSkills: ['Python', 'SQL', 'Excel', 'Data Storytelling'],
      missingSkills: ['Power BI', 'Statistics']
    },
    scoreBreakdown: {
      requiredSkills: 46, // out of 50
      assessmentScore: 18, // out of 20
      projectsScore: 14, // out of 15
      experienceScore: 14  // out of 15
    },
    recommendedBeforeApplying: 'Complete the Power BI DAX Challenge in the Practice tab to reach 98% match!',
    description: 'TechNova is seeking an enthusiastic Junior Data Analyst to query operational databases, clean customer transaction logs, construct weekly reports, and present data insights to product managers.',
    postedDaysAgo: 2
  },
  {
    id: 'job-502',
    title: 'Associate Business Intelligence Engineer',
    company: 'Jio Platforms Ltd',
    location: 'Navi Mumbai, Maharashtra',
    isRemote: false,
    salary: '₹7.5L - ₹11.0L / yr',
    experienceLevel: '0-1 Years',
    overallMatch: 88,
    skillsMatchBreakdown: {
      matchedSkills: ['SQL', 'Python', 'Excel', 'Statistics'],
      missingSkills: ['Power BI', 'Tableau']
    },
    scoreBreakdown: {
      requiredSkills: 42,
      assessmentScore: 19,
      projectsScore: 13,
      experienceScore: 14
    },
    recommendedBeforeApplying: 'Finish the Power BI Executive Dashboard project to prove visualization skills.',
    description: 'Join Jio Platforms analytics team building massive scale subscriber usage dashboards, ETL queries in SQL, and real-time revenue trend visualization.',
    postedDaysAgo: 1
  },
  {
    id: 'job-503',
    title: 'Machine Learning Associate',
    company: 'Fractal Analytics',
    location: 'Gurugram / Hybrid',
    isRemote: true,
    salary: '₹8.5L - ₹13.0L / yr',
    experienceLevel: 'Fresher / B.Tech Graduate',
    overallMatch: 76,
    skillsMatchBreakdown: {
      matchedSkills: ['Python', 'Statistics', 'Machine Learning'],
      missingSkills: ['PyTorch', 'MLOps', 'Docker']
    },
    scoreBreakdown: {
      requiredSkills: 35,
      assessmentScore: 17,
      projectsScore: 12,
      experienceScore: 12
    },
    recommendedBeforeApplying: 'Complete the Crop Disease Deep Learning PyTorch Project.',
    description: 'Fractal Analytics is hiring entry-level ML engineers to assist senior data scientists in feature engineering, model validation, and predictive analytics for Fortune 500 clients.',
    postedDaysAgo: 4
  },
  {
    id: 'job-504',
    title: 'Embedded TinyML Systems Engineer',
    company: 'C-DAC Innovations',
    location: 'Pune / Hyderabad',
    isRemote: false,
    salary: '₹7.0L - ₹12.0L / yr',
    experienceLevel: '0-2 Years',
    overallMatch: 85,
    skillsMatchBreakdown: {
      matchedSkills: ['Python', 'TinyML', 'C / C++', 'Sensors'],
      missingSkills: ['RTOS', 'SoC Design']
    },
    scoreBreakdown: {
      requiredSkills: 40,
      assessmentScore: 18,
      projectsScore: 14,
      experienceScore: 13
    },
    recommendedBeforeApplying: 'Complete the Smart Waste Edge AI Project for direct interview fast-track.',
    description: 'Work on cutting-edge VEGA RISC-V microcontrollers deploying TinyML classifiers for smart grid and IoT industrial monitoring.',
    postedDaysAgo: 3
  }
];

export const RECRUITER_CANDIDATES: RecruiterCandidate[] = [
  {
    id: 'cand-1',
    name: 'Praveen Kumar',
    role: 'Data Analyst & AI Aspirant',
    matchPercentage: 92,
    verifiedSkills: ['Python', 'SQL', 'Data Analytics', 'TinyML'],
    projectsCompleted: 3,
    skillScore: 78,
    location: 'Chennai, Tamil Nadu',
    education: 'B.Tech AI & DS (2026 Batch)',
    passportVerified: true
  },
  {
    id: 'cand-2',
    name: 'Ananya Sharma',
    role: 'Full Stack Engineer',
    matchPercentage: 95,
    verifiedSkills: ['React', 'Node.js', 'TypeScript', 'PostgreSQL'],
    projectsCompleted: 5,
    skillScore: 88,
    location: 'Bengaluru, Karnataka',
    education: 'B.Tech CSE (2025 Batch)',
    passportVerified: true
  },
  {
    id: 'cand-3',
    name: 'Rohan Verma',
    role: 'Embedded & Edge AI Developer',
    matchPercentage: 89,
    verifiedSkills: ['C++', 'Embedded C', 'TinyML', 'VEGA RISC-V'],
    projectsCompleted: 4,
    skillScore: 82,
    location: 'Pune, Maharashtra',
    education: 'B.Tech ECE (2026 Batch)',
    passportVerified: true
  },
  {
    id: 'cand-4',
    name: 'Sneha Patel',
    role: 'Cybersecurity Analyst',
    matchPercentage: 86,
    verifiedSkills: ['Network Security', 'Linux', 'Ethical Hacking', 'Python'],
    projectsCompleted: 3,
    skillScore: 79,
    location: 'Ahmedabad, Gujarat',
    education: 'B.Tech Cybersecurity (2026 Batch)',
    passportVerified: true
  }
];

export const NOTIFICATIONS_LIST: NotificationItem[] = [
  {
    id: 'notif-1',
    title: 'New Job Match Found!',
    message: 'Junior Data Analyst role at TechNova matches 92% of your verified skills!',
    time: '10 mins ago',
    type: 'job',
    read: false
  },
  {
    id: 'notif-2',
    title: 'VEGA Edge AI Assessment Complete',
    message: 'Your TinyML interest classification result is ready: Primary interest Technology & Computing (87%).',
    time: '1 hour ago',
    type: 'system',
    read: false
  },
  {
    id: 'notif-3',
    title: 'Skill Milestone Achieved',
    message: 'Congratulations! You unlocked the "SQL Explorer" badge and earned +100 XP.',
    time: 'Yesterday',
    type: 'skill',
    read: true
  },
  {
    id: 'notif-4',
    title: 'Project Milestone Verified',
    message: 'Milestone 2 for Retail Sales Intelligence project passed automated code review.',
    time: '2 days ago',
    type: 'project',
    read: true
  }
];
