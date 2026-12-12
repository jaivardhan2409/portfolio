export interface ProjectItem {
  id: string;
  date?: string;
  title: string;
  subtitle: string;
  description: string;
  highlights?: string[];
  tags: string[];
  github: string;
  demo: string;
  featured?: boolean;
}

export interface JourneyItem {
  id: string;
  category: "Education" | "Achievement";
  title: string;
  organization: string;
  period: string;
  highlight: string;
  description: string;
}

export interface CertificationItem {
  id: string;
  title: string;
  issuer: string;
  category: string;
  year: string;
  link?: string;
}

export interface SkillGroup {
  id: string;
  title: string;
  items: string[];
}

export const PROFILE = {
  name: "Jaivardhan Singh",
  handle: "jaivardhan2409",
  role: "Full Stack Developer",
  rolesRotating: [
    "Full Stack Developer",
    "AI Pipeline Builder",
    "UI Systems Architect",
    "B.Tech CSE Engineer",
  ],
  university: "Lovely Professional University",
  bio: "B.Tech CSE student at Lovely Professional University. I engineer scalable full-stack web applications and AI-powered experiences, turning complex problems into tactile, high-craft interfaces.",
  aboutParagraphs: [
    "My journey in software engineering began with C++ problem-solving and evolved into architecting full-stack web applications with React, Next.js, FastAPI, Node.js, and relational/NoSQL databases.",
    "Outside of shipping products, I explore cybersecurity forensics, applied machine learning, cloud architecture, and competitive hackathons.",
  ],
  resumeUrl: "/Jai_updated2.pdf",
  email: "jaivardhanr107@gmail.com",
  github: "https://github.com/jaivardhan2409",
  linkedin: "https://linkedin.com/in/jaivardhan2409",
  location: "India",
};

export const SKILL_GROUPS: SkillGroup[] = [
  {
    id: "languages",
    title: "Core Languages",
    items: ["Python", "TypeScript", "JavaScript", "C++", "Java", "C"],
  },
  {
    id: "backend-web",
    title: "Backend & Web Systems",
    items: [
      "FastAPI",
      "Node.js",
      "Express",
      "Flask",
      "Next.js",
      "React",
      "Tailwind CSS",
      "GraphQL",
    ],
  },
  {
    id: "ai-ml",
    title: "AI Systems & Machine Learning",
    items: [
      "PyTorch",
      "TensorFlow",
      "Keras",
      "Scikit-learn",
      "OpenCV",
      "LangChain",
      "MediaPipe",
    ],
  },
  {
    id: "databases-infra",
    title: "Databases & Infrastructure",
    items: [
      "PostgreSQL",
      "MySQL",
      "MongoDB",
      "Redis",
      "Docker",
      "Linux",
      "Git",
    ],
  },
];

export const SOFT_SKILLS = [
  "Problem-Solving",
  "Team Player",
  "Time-Management",
  "Adaptability",
  "Communication",
];

export const PROJECTS: ProjectItem[] = [
  {
    id: "threat-variance-authority",
    date: "Oct 2026",
    title: "Threat Variance Authority",
    subtitle: "Email Forensics & Phishing Verdict Engine",
    description:
      "Built a tool that takes an .eml or .msg email and gives a verdict along with the reasons for that verdict, plus a map showing the path the message took. The backend uses FastAPI and PostgreSQL, and the frontend is built with React.",
    highlights: [
      "Rule-based SPF, DKIM, DMARC & relay-chain header checks combined with a fine-tuned DistilBERT phishing classifier (98%+ F1 score) into a weighted score.",
      "IOC extraction, STIX 2.1 and CSV export, plus PDF reporting; runs offline via Docker Compose.",
    ],
    tags: ["Python", "FastAPI", "React", "PostgreSQL", "Docker"],
    github: "https://github.com/jaivardhan2409",
    demo: "https://github.com/jaivardhan2409",
    featured: true,
  },
  {
    id: "sign-language-translator",
    date: "May 2026",
    title: "Sign Language Translator",
    subtitle: "Real-Time ASL to Hindi & Speech",
    description:
      "Developed a web application that uses a webcam to recognize American Sign Language letters, converts signs into English text, translates the text into Hindi, and reads it aloud using MediaPipe (21 hand points) and a Flask + Keras API (29 categories on Kaggle ASL Alphabet).",
    highlights: [
      "10-frame prediction averaging with adjustable confidence threshold to prevent flickering; local English-to-Hindi translation via Argos Translate and browser speech + gTTS.",
      "In-browser recording feature to capture new signs and retrain the model with a single script.",
    ],
    tags: ["Python", "Flask", "TensorFlow/Keras", "MediaPipe", "JavaScript"],
    github: "https://github.com/jaivardhan2409",
    demo: "https://github.com/jaivardhan2409",
  },
  {
    id: "podify",
    date: "Dec 2025",
    title: "Podify AI: Podcast Recommender",
    subtitle: "Conversational AI Discovery Engine",
    description:
      "Created a chat application where you type or speak about your mood or learning goals and receive real podcast recommendations. Llama 3.1 on Groq extracts topic and mood, matched against the Podchaser GraphQL API.",
    highlights: [
      "Modular AI pipeline (message analysis, reply formatting, conversation memory) so follow-ups like 'show me more' paginate fresh results.",
      "Voice input, dark and light themes, Framer Motion animations, deployed on Vercel.",
    ],
    tags: ["React", "Vite", "Tailwind CSS", "Groq (Llama 3.1)", "GraphQL"],
    github: "https://github.com/jaivardhan2409",
    demo: "https://github.com/jaivardhan2409",
  },
  {
    id: "poll-app",
    title: "Poll App",
    subtitle: "Real-Time Polling Platform",
    description:
      "A dynamic polling platform engineered with predictable state management and REST API integrations for instant vote aggregation and clean analytics.",
    tags: ["React", "Node.js", "Express", "REST API"],
    github: "https://github.com/jaivardhan2409",
    demo: "https://github.com/jaivardhan2409",
  },
  {
    id: "cineselect",
    title: "CineSelect",
    subtitle: "Cinema Seat & Showtime Engine",
    description:
      "A full-stack movie ticket booking platform featuring interactive seat-map selection, real-time showtime availability, and relational booking persistence.",
    tags: ["PHP", "MySQL", "Bootstrap", "JavaScript"],
    github: "https://github.com/jaivardhan2409",
    demo: "https://github.com/jaivardhan2409",
  },
];

export const JOURNEY: JourneyItem[] = [
  {
    id: "lpu",
    category: "Education",
    title: "B.Tech Computer Science & Engineering",
    organization: "Lovely Professional University",
    period: "Ongoing",
    highlight: "CGPA: 6.7",
    description:
      "Focused on Data Structures, Algorithms, Full-Stack Web Engineering, Cloud Computing, and AI application development.",
  },
  {
    id: "cybersec",
    category: "Achievement",
    title: "Cyber Security Workshop",
    organization: "Intensive Training Program",
    period: "10 Days",
    highlight: "Hands-On Security",
    description:
      "Completed intensive practical training covering ethical hacking methodologies, network security, and vulnerability assessment.",
  },
  {
    id: "hackathon",
    category: "Achievement",
    title: "Build-a-Thon Hackathon",
    organization: "Tech Competition",
    period: "Participant",
    highlight: "500+ Competitors",
    description:
      "Collaborated under tight time constraints against 500+ participants to design and ship a working software prototype.",
  },
  {
    id: "intermediate",
    category: "Education",
    title: "Intermediate (Class XII)",
    organization: "Higher Secondary School",
    period: "Completed",
    highlight: "Score: 83%",
    description:
      "Completed higher secondary education with strong foundations in Mathematics and Computer Science.",
  },
  {
    id: "matriculation",
    category: "Education",
    title: "Matriculation (Class X)",
    organization: "Secondary School",
    period: "Completed",
    highlight: "Score: 78%",
    description:
      "Completed secondary schooling with distinction in science and analytical coursework.",
  },
];

export const CERTIFICATIONS: CertificationItem[] = [
  {
    id: "oracle-agentic-ai",
    title: "Agentic AI Certified Foundations Associate",
    issuer: "Oracle",
    category: "Artificial Intelligence",
    year: "Nov 2026",
    link: "#",
  },
  {
    id: "oracle-oci",
    title: "Cloud Infrastructure Foundations (OCI)",
    issuer: "Oracle",
    category: "Cloud Infrastructure",
    year: "Nov 2026",
    link: "#",
  },
  {
    id: "dsa-cpp",
    title: "Data Structures and Algorithms in C++",
    issuer: "Lovely Professional University",
    category: "Core Computer Science",
    year: "Aug 2025",
    link: "#",
  },
  {
    id: "cloud-nptel",
    title: "Cloud Computing",
    issuer: "IIT Kharagpur, NPTEL",
    category: "Cloud Architecture",
    year: "2023",
    link: "#",
  },
  {
    id: "java",
    title: "Java Programming",
    issuer: "Neo Colab",
    category: "Software Development",
    year: "2022",
    link: "#",
  },
];
