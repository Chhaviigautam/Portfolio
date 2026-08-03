import "dotenv/config";
import mongoose from "mongoose";
import connectDB from "./db.js";
import Profile from "../models/profile.js";
import Project from "../models/project.js";
import Skill from "../models/skill.js";
import Experience from "../models/experience.js";
import Achievement from "../models/achievement.js";

const profileData = {
  name: "Chhavi Gautam",
  tagline: "Full-Stack Developer & AI/ML Engineer",
  bio: [
    "I'm Chhavi, a final-year Electronics and Communication Engineering student who fell in love with building things end to end — from a model that predicts fantasy football points to a resume builder used by 100+ people.",
    "I work across the MERN stack and dabble heavily in applied ML — LightGBM, scikit-learn, and increasingly LangChain-based tooling. I like projects that force me to touch every layer: schema design, API contracts, model tuning, and the last 10% of UI polish that actually makes something feel finished.",
    "Outside of code, I'm usually deep in a competitive programming set, mentoring juniors through Hash Define, or prototyping the next hackathon idea at 2am.",
  ],
  location: "New Delhi, India",
  resumeUrl: "/resume-chhavi-gautam.pdf",
  education: [
    {
      institute: "Guru Gobind Singh Indraprastha University, New Delhi",
      degree: "B.Tech in Electronics and Communication Engineering",
      score: "CGPA: 8.63 / 10",
      period: "Graduating 2027",
    },
    {
      institute: "Moti Ram Memorial Girls Senior Secondary School",
      degree: "Senior Secondary (CBSE)",
      score: "90%",
      period: "Completed 2022",
    },
  ],
  socials: {
    github: "https://github.com/Chhaviigautam",
    linkedin: "https://www.linkedin.com/in/chhavi-gautam/",
    leetcode: "https://leetcode.com/",
    email: "gautamchhavi13@gmail.com",
    phone: "+91 95403 14548",
  },
  stats: {
    cgpa: "8.63",
    problemsSolved: "500+",
    hackathonWins: 2,
  },
};

const projectsData = [
  {
    name: "Offside-XI",
    description:
      "An AI-powered Fantasy Premier League prediction platform. Trained and compared Linear Regression, Random Forest, and LightGBM models on 10k+ processed data points to surface high-confidence player picks each gameweek.",
    highlights: [
      "Improved prediction accuracy by 34–36% over a baseline heuristic model",
      "Processed 10k+ data points using Pandas and NumPy for training",
      "Won 1st position at Build with TRAE, NIT Delhi",
    ],
    techs: ["React", "Node.js", "Scikit-learn", "LightGBM", "Pandas", "NumPy"],
    github: "https://github.com/Vdubey165/offside-xi",
    live: "https://offside-xi.vercel.app/",
    image: "/projects/offside-xi.png",
    featured: true,
    order: 1,
  },
  {
    name: "ResuMeow",
    description:
      "A full-stack resume builder with real-time preview and dynamic form editing, built to help students ship a polished resume in minutes, not hours.",
    highlights: [
      "Firebase Authentication and MongoDB integration serving 100+ users",
      "Custom PDF export pipeline",
      "Vite-based build optimizations cut build time by 40%",
    ],
    techs: ["React", "Node.js", "MongoDB", "Firebase", "Tailwind CSS", "Vite"],
    github: "https://github.com/Chhaviigautam/ResuMeow-Resume-Xpert",
    live: "https://resu-meow-resume-xpert.vercel.app/",
    image: "/projects/resumeow.png",
    featured: true,
    order: 2,
  },
  {
    name: "Shuddhi",
    description:
      "An AI/GenAI-driven web and mobile platform for AI-verified household waste segregation, rewarding citizens with tokens for responsible disposal.",
    highlights: [
      "Designed dual verification with AI image checks and collector approval",
      "Planned an AI chatbot for practical waste-management guidance",
      "Included an analytics dashboard for municipal bodies",
    ],
    techs: ["React", "Next.js", "Node.js", "MongoDB", "Gemini API", "GPT-4"],
    github: "https://github.com/Chhaviigautam/Shuddhi",
    live: "",
    image: "/projects/shuddhi.jpeg",
    featured: true,
    order: 3,
  },
];

const skillsData = [
  { category: "Languages", items: ["C++", "Python", "JavaScript"], order: 1 },
  {
    category: "Frontend",
    items: ["React.js", "Tailwind CSS", "HTML", "CSS", "Responsive UI"],
    order: 2,
  },
  {
    category: "Backend",
    items: ["Node.js", "Express.js", "REST API Design", "JWT Authentication"],
    order: 3,
  },
  { category: "Databases", items: ["MongoDB", "PostgreSQL", "Redis"], order: 4 },
  {
    category: "AI / ML",
    items: ["Scikit-learn", "Pandas", "NumPy", "LightGBM", "LangChain", "FAISS", "HuggingFace APIs"],
    order: 5,
  },
  {
    category: "DevOps & Tools",
    items: ["Git", "GitHub", "Docker", "Postman", "Vercel", "Render"],
    order: 6,
  },
  {
    category: "Core Concepts",
    items: ["Data Structures & Algorithms", "OOP", "DBMS", "Operating Systems", "Computer Networks"],
    order: 7,
  },
];

const experienceData = [
  {
    organization: "TechBotX",
    role: "Software Developer Intern",
    period: "June 2025 – July 2025",
    type: "work",
    points: [
      "Developed a centralized admin dashboard to monitor operations, manage robot inventory, and organize organizational data",
      "Built responsive, reusable UIs with React.js, HTML5, CSS, and JavaScript, translating UI/UX designs into functional web applications",
      "Collaborated with the development team in daily stand-ups, contributing to feature implementation, debugging, and iterative improvements",
    ],
    order: 1,
  },
  {
    organization: "Hash Define",
    role: "Senior Council",
    period: "Sept 2023 – Present",
    type: "leadership",
    points: [
      "Organized 6+ technical events and coding contests, managing logistics and outreach",
      "Mentored 25+ students in Data Structures & Algorithms and Web Development",
      "Created digital content and managed social media campaigns for society initiatives",
    ],
    order: 2,
  },
];

const achievementsData = [
  {
    title: "Build with TRAE @ NIT Delhi — 1st Position",
    date: "March 2026",
    points: [
      "Built an AI/ML-based FPL prediction system achieving a 34–36% accuracy improvement",
      "Designed models using Linear Regression, Random Forest, and LightGBM",
      "Applied feature engineering and model evaluation techniques to improve prediction performance",
    ],
    order: 1,
  },
  {
    title: "Innovicon 3.0 & MR Hackathon — 1st Position",
    date: "April 2025",
    points: [
      "Won 1st position in two national-level hackathons among 100+ participants",
      "Led system design and collaborated on an end-to-end solution",
      "Delivered the final technical pitch and demo",
    ],
    order: 2,
  },
  {
    title: "Competitive Programming",
    date: "Ongoing",
    points: [
      "Solved 500+ problems across LeetCode (1491), Codeforces (923), and CodeChef (1107)",
      "Ranked among top performers in the college coding community",
    ],
    order: 3,
  },
];

const seed = async () => {
  await connectDB();

  await Promise.all([
    Profile.deleteMany({}),
    Project.deleteMany({}),
    Skill.deleteMany({}),
    Experience.deleteMany({}),
    Achievement.deleteMany({}),
  ]);

  await Profile.create(profileData);
  await Project.insertMany(projectsData);
  await Skill.insertMany(skillsData);
  await Experience.insertMany(experienceData);
  await Achievement.insertMany(achievementsData);

  console.log("Database seeded with Chhavi Gautam's portfolio data.");
  await mongoose.connection.close();
  process.exit(0);
};

seed().catch((err) => {
  console.error("Seeding failed:", err);
  process.exit(1);
});
