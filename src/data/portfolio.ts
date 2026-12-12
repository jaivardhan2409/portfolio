export interface ProjectItem {
  id: string;
  index: string;
  title: string;
  subtitle: string;
  description: string;
  tags: string[];
  github: string;
  demo: string;
  featured?: boolean;
  metrics?: string[];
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
    "My journey in software engineering began with C++ problem-solving and evolved into architecting full-stack web applications with React, Next.js, Node.js, and relational databases.",
    "Outside of shipping products, I explore cybersecurity fundamentals, cloud architecture, and competitive hackathons—constantly seeking sharp engineering challenges.",
  ],
  resumeUrl: "/Jai_updated2.pdf",
  email: "jaivardhanr107@gmail.com",
  github: "https://github.com/jaivardhan2409",
  linkedin: "https://linkedin.com/in/jaivardhan2409",
  location: "India",
};

export const TECH_STACK = [
  { name: "C++", category: "Core" },
  { name: "JavaScript", category: "Language" },
  { name: "TypeScript", category: "Language" },
  { name: "Java", category: "Language" },
  { name: "C", category: "Core" },
  { name: "React", category: "Frontend" },
  { name: "Next.js", category: "Framework" },
  { name: "Node.js", category: "Backend" },
  { name: "Bootstrap", category: "Styling" },
  { name: "MySQL", category: "Database" },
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
    id: "podify",
    index: "01",
    title: "Podify",
    subtitle: "AI Podcast Recommender",
    description:
      "An intelligent podcast recommendation engine powered by Google Gemini LLM. Built around a modular LLM orchestration pipeline that delivers personalized audio discovery inside a responsive, high-contrast interface.",
    tags: ["Google Gemini LLM", "React", "Node.js", "AI Orchestration"],
    github: "https://github.com/jaivardhan2409",
    demo: "https://github.com/jaivardhan2409",
    featured: true,
    metrics: [
      "Modular Gemini prompt orchestration",
      "Real-time personalized episode matching",
      "Responsive audio-wave UI",
    ],
  },
  {
    id: "poll-app",
    index: "02",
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
    index: "03",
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
    id: "dsa",
    title: "Data Structures & Algorithms",
    issuer: "Lovely Professional University (LPU)",
    category: "Core Computer Science",
    year: "2023",
  },
  {
    id: "cloud",
    title: "Cloud Computing",
    issuer: "NPTEL",
    category: "Cloud Architecture",
    year: "2023",
  },
  {
    id: "java",
    title: "Java Programming",
    issuer: "Neo Colab",
    category: "Software Development",
    year: "2022",
  },
];
