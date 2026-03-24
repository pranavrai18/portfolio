// ============================================================
// Portfolio Data — Edit this file to customize your portfolio
// ============================================================

export const personalInfo = {
  name: "Pranav Rai",
  roles: ["Software Developer", "Full-Stack Engineer", "Problem Solver", "AI Enthusiast"],
  tagline: "Building elegant solutions to complex problems — one line of code at a time.",
  email: "[raipranav2987@gmail.com]",
  location: "India",
  resumeLink: "/resume.pdf",
  socialLinks: {
    github: "https://github.com/pranavrai18",
    linkedin: "https://linkedin.com/in/pranavrai18",
    email: "mailto:[raipranav2987@gmail.com]",
  },
};

export const aboutText = `I'm a passionate Computer Science Engineering student with a deep interest in 
building impactful software. I specialize in full-stack web development and love exploring 
the intersection of AI and real-world applications. When I'm not coding, you'll find me 
solving competitive programming problems or experimenting with new technologies. 
I believe in writing clean, maintainable code and crafting experiences that delight users.`;

export const skills = [
  {
    category: "Languages",
    icon: "💻",
    items: [
      { name: "C++", level: 85 },
      { name: "JavaScript", level: 90 },
      { name: "Python", level: 80 },
      { name: "PHP", level: 70 },
      { name: "TypeScript", level: 75 },
      { name: "Java", level: 65 },
    ],
  },
  {
    category: "Web Technologies",
    icon: "🌐",
    items: [
      { name: "React", level: 90 },
      { name: "Node.js", level: 85 },
      { name: "HTML/CSS", level: 95 },
      { name: "Next.js", level: 75 },
      { name: "Express.js", level: 80 },
      { name: "MongoDB", level: 75 },
    ],
  },
  {
    category: "Tools & Platforms",
    icon: "🛠️",
    items: [
      { name: "Git & GitHub", level: 90 },
      { name: "Docker", level: 70 },
      { name: "VS Code", level: 95 },
      { name: "Linux", level: 75 },
      { name: "Firebase", level: 70 },
      { name: "Figma", level: 65 },
    ],
  },
];

export const projects = [
  {
    id: 1,
    title: "Real-Time Collaborative Whiteboard",
    description:
      "A multiplayer whiteboard app with real-time drawing synchronization, room management, and user presence indicators using WebSockets.",
    techStack: ["React", "Socket.io", "Node.js", "Canvas API"],
    github: "https://github.com/pranav/collab-whiteboard",
    liveDemo: "https://collab-whiteboard.onrender.com",
    featured: true,
    category: "Web",
  },
  {
    id: 2,
    title: "Ride Hailing Web App",
    description:
      "A ride hailing web app with real-time location tracking, ride booking, and payment integration.",
    techStack: ["React", "Node.js", "MongoDB", "Socket.io"],
    github: "https://github.com/pranavrai18/sawaari",
    liveDemo: "https://ai-code-review.vercel.app",
    featured: true,
    category: "Web",
  },
  {
    id: 3,
    title: "Smart Expense Tracker",
    description:
      "A full-stack expense management app with data visualization, budget alerts, and AI-categorized transactions. Features Google OAuth and export to CSV.",
    techStack: ["Next.js", "MongoDB", "Chart.js", "Tailwind"],
    github: "https://github.com/pranav/expense-tracker",
    liveDemo: "https://expense-tracker.vercel.app",
    featured: false,
    category: "Web",
  },
  {
    id: 4,
    title: "Competitive Programming Toolkit",
    description:
      "A CLI tool for competitive programmers that auto-generates test cases, compiles and runs solutions, and benchmarks performance across multiple languages.",
    techStack: ["C++", "Python", "Bash"],
    github: "https://github.com/pranav/cp-toolkit",
    liveDemo: null,
    featured: false,
    category: "Tools",
  },
  {
    id: 5,
    title: "Portfolio Website Builder",
    description:
      "A drag-and-drop portfolio builder that lets users create stunning portfolio sites without writing code. Features theming, custom domains, and SEO optimization.",
    techStack: ["React", "Firebase", "Node.js", "CSS"],
    github: "https://github.com/pranav/portfolio-builder",
    liveDemo: "https://portfolio-builder.vercel.app",
    featured: false,
    category: "Web",
  },
  {
    id: 6,
    title: "Neural Style Transfer App",
    description:
      "A deep learning application that applies artistic styles to images using convolutional neural networks. Built with a React frontend and Flask API backend.",
    techStack: ["Python", "TensorFlow", "React", "Flask"],
    github: "https://github.com/pranav/style-transfer",
    liveDemo: "https://style-transfer.onrender.com",
    featured: false,
    category: "AI",
  },
];

export const certifications = [
  {
    title: "NPTEL Cloud Computing",
    issuer: "NPTEL",
    date: "Apr 2025",
    icon: "☁️",
  },
  {
    title: "Android Developer Pro Certificate",
    issuer: "Lovely Professional University",
    date: "Jun 2025",
    icon: "⚛️",
  },
  {
    title: "Introduction to Hardware and Operating Systems",
    issuer: "IBM (Coursera)",
    date: "Nov 2024",
    icon: "🤖",
  },
  {
    title: "Packet Switching Networks and Algorithms",
    issuer: "University of Colorado Boulder (Coursera)",
    date: "Oct 2024",
    icon: "📊",
  },
];

export const education = [
  {
    degree: "B.Tech in Computer Science & Engineering",
    institution: "Lovely Professional University",
    duration: "2023 – 2027",
    coursework: [
      "Data Structures & Algorithms",
      "Operating Systems",
      "Database Management",
      "Computer Networks",
      "Software Engineering",
    ],
    achievements: [
      "2nd Runner Up — RCS EncryptEdge 2024",
    ],
  },
  {
    degree: "Senior Secondary (XII) — PCM + P.Ed",
    institution: "Lucknow Public School",
    duration: "2022 – 2023",
    coursework: ["Physical Education", "Mathematics", "Physics"],
    achievements: ["Inter-School Olympiad Winner"],
  },
  {
    degree: "Secondary (X)",
    institution: "Lucknow Public School",
    duration: "2020 – 2021",
    coursework: ["Mathematics", "Science", "Information Technology"],
    achievements: ["Distinction in Science"],
  },
];

export const navLinks = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Certifications", href: "#certifications" },
  { label: "Education", href: "#education" },
  { label: "Contact", href: "#contact" },
];
