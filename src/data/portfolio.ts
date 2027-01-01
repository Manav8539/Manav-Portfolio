export const profile = {
  name: "Manav Kumar Barnwal",
  intro: "Full-stack developer and Computer Science student at Chandigarh University. From Koderma, Jharkhand.",
  about: "I'm an aspiring software engineer fascinated by what happens behind the scenes of technology. I enjoy designing APIs, working with databases, solving complex problems, and building applications that connect different technologies. I'm also exploring AI and how intelligent systems can make everyday applications more efficient and impactful.",
  email: "manavkumar0801@gmail.com",
  github: "https://github.com/Manav8539",
  linkedin: "https://www.linkedin.com/in/manav-kumar-barnwal-9a4508292",
};

// image: put a screenshot in public/images and write "/images/name.png". github: add the repo URL.
export const projects = [
  { title: "SmartCRM", label: "AI-powered CRM, May – Jul 2026", image: "", github: "",
    live: "https://smartcrm-kdeh.onrender.com",
    text: "A full-stack CRM to manage contacts, leads, tasks and sales pipelines, backed by PostgreSQL.",
    features: ["JWT login, OTP verification and password recovery", "Drag-and-drop Kanban pipeline and Recharts dashboard", "OpenAI lead scoring, sentiment analysis and email drafts"],
    tech: ["Next.js", "TypeScript", "PostgreSQL", "OpenAI"] },
  { title: "Notes Sharing Platform", label: "MERN app, Oct – Dec 2025", image: "", github: "",
    live: "https://campus-notes-frontend-444p-mauve.vercel.app/",
    text: "A full-stack platform where users upload, search and share notes.",
    features: ["JWT authentication and role-based access control", "REST APIs with full CRUD", "Note search with a responsive React frontend"],
    tech: ["JavaScript", "React", "Node.js", "MongoDB"] },
];

export const skills: [string, string[]][] = [
  ["Programming languages", ["C", "C++", "Python", "JavaScript", "SQL"]],
  ["Frontend", ["React", "HTML", "CSS"]],
  ["Backend", ["Node.js", "Express.js", "FastAPI", "REST APIs", "JWT", "Authentication", "Authorization"]],
  ["Databases", ["MongoDB", "MySQL", "Redis", "Mongoose", "Database design", "Indexing"]],
  ["AI and LLM", ["RAG", "Embeddings", "FAISS", "LLM APIs", "Prompt engineering", "LangChain"]],
  ["Developer tools", ["Git", "GitHub", "Postman", "VS Code", "npm", "Docker (basics)"]],
  ["Core CS", ["Data structures", "Algorithms", "OOP", "DBMS", "Operating systems", "Computer networks"]],
];

export const journey: [string, string][] = [
  ["Web Developer Intern, Pinnacle Labs", "Jul – Sep 2025. Built and maintained REST endpoints with Node.js and Express.js, handled data operations, integrated services and debugged workflows."],
  ["B.E. Computer Science and Engineering", "Chandigarh University, Aug 2023 – Aug 2027. CGPA 7.73."],
  ["Intermediate of Science", "R. M. M. M. + 2 High School, 2020 – 2022. 89.4%."],
];

export const achievements = [
  "Finalist, Zinnovatio 2.0 Hackathon.",
  "500+ DSA problems solved on LeetCode, GeeksforGeeks and Coding Studio.",
  "Full-Stack Development certification (Angular, Spring Boot).",
];

export const certificates: [string, string][] = [
  ["Database and SQL certificate (Sep 2025)", "https://drive.google.com/file/d/1dY_XbfDIgJx46BwdLPhUJl2-piCrpOrZ/view"],
  ["DSA using Java certificate (Jul 2025)", "https://drive.google.com/file/d/1nAPxNSUbGQSGL2qfpDSivvT81Tn6ZtVh/view"],
];
