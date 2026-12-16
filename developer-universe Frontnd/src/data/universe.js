export const PLANETS = [
  { id: 'identity', name: 'Identity Planet', section: 'About Me', path: '/about', desc: 'Who I am and what drives me.', pos: [-4.2, 1.2, -2], size: 1.1, c1: '#38BDF8', c2: '#0B1026' },
  { id: 'technology', name: 'Technology Planet', section: 'Skills', path: '/skills', desc: 'Languages, frameworks and tools I use.', pos: [-1.6, -1.7, -1], size: 0.9, c1: '#A855F7', c2: '#1e1b4b' },
  { id: 'projects', name: 'Project Galaxy', section: 'Projects', path: '/projects', desc: 'Things I have designed and built.', pos: [1.8, 1.5, -3], size: 1.3, ring: true, c1: '#22D3EE', c2: '#0c4a6e' },
  { id: 'knowledge', name: 'Knowledge Planet', section: 'Education', path: '/journey', desc: 'My academic and learning journey.', pos: [4.6, -0.6, -1.5], size: 1, c1: '#818cf8', c2: '#1e293b' },
  { id: 'achievements', name: 'Achievement Constellation', section: 'Achievements', path: '/achievements', desc: 'Milestones and certifications.', pos: [-5.6, -1.9, -4], size: 0.7, c1: '#fbbf24', c2: '#78350f' },
  { id: 'ai', name: 'AI Planet', section: 'AI Assistant', path: '/assistant', desc: 'Ask an AI assistant about my work.', pos: [0.4, 0.2, -5.5], size: 1.2, ring: true, c1: '#A855F7', c2: '#38BDF8' },
  { id: 'communication', name: 'Communication Planet', section: 'Contact', path: '/contact', desc: 'Start a conversation with me.', pos: [3.2, 2.7, -4.5], size: 0.8, c1: '#34d399', c2: '#064e3b' },
  { id: 'terminal', name: 'Developer Terminal', section: 'Terminal', path: '/terminal', desc: 'Explore everything from a command line.', pos: [6, 1.9, -3.5], size: 0.7, c1: '#94A3B8', c2: '#0f172a' },
];
export const NAV = [
  { to: '/', label: 'Universe', end: true }, { to: '/about', label: 'About' }, { to: '/skills', label: 'Skills' },
  { to: '/projects', label: 'Projects' }, { to: '/journey', label: 'Journey' }, { to: '/achievements', label: 'Achievements' },
  { to: '/assistant', label: 'AI Assistant' }, { to: '/contact', label: 'Contact' },
];
export const PROFILE = {
  name: 'Waqas Aziz',
  title: 'Software Engineering Student | Frontend Developer | Python Developer',
  university: 'University of Engineering and Technology (UET), Lahore, Pakistan',
  bio: [
    'I am a Software Engineering student at UET Lahore who enjoys building interactive web experiences and practical software.',
    'My work spans frontend development with React, Python programming and academic software systems that combine databases, algorithms and clean interfaces.',
    'I am open to internships, collaborations and freelance work where I can learn, contribute and ship.',
  ],
  status: 'Open to internships and collaborations',
};
export const SKILLS = [
  { name: 'Python', group: 'Languages', blurb: 'Scripting, problem solving and data-oriented coursework.' },
  { name: 'JavaScript (ES6+)', group: 'Languages', blurb: 'Modern JavaScript for interactive interfaces.' },
  { name: 'HTML & CSS', group: 'Frontend', blurb: 'Semantic, responsive and accessible layouts.' },
  { name: 'React', group: 'Frontend', blurb: 'Component-driven single page applications.' },
  { name: 'Three.js / R3F', group: 'Frontend', blurb: 'Real-time 3D scenes on the web.' },
  { name: 'Framer Motion & GSAP', group: 'Frontend', blurb: 'UI transitions and timeline animation.' },
  { name: 'Node.js & Express', group: 'Backend', blurb: 'REST APIs for web projects.' },
  { name: 'SQL', group: 'Backend', blurb: 'Relational schema design and queries.' },
  { name: 'Git & GitHub', group: 'Tools', blurb: 'Version control and collaboration.' },
  { name: 'Data Structures & Algorithms', group: 'Foundations', blurb: 'Core coursework in my degree.' },
];
export const PROJECTS = [
  { slug: 'studypilot-ai', title: 'StudyPilot AI', category: 'AI', tags: ['AI', 'Education', 'Web'], summary: 'An AI-assisted study companion concept for students.', description: 'StudyPilot AI explores how an AI assistant can help students plan study sessions and understand course material.', highlights: ['Student-focused assistant experience', 'Designed around real coursework needs'] },
  { slug: 'academic-management-system', title: 'AI-Powered Student Academics Management System', category: 'Academic', tags: ['SRS', 'Database', 'AI'], summary: 'A student academics platform with a personal study assistant.', description: 'A semester project for BS Software Engineering covering requirements specification and system design for managing academic records with an AI study assistant.', highlights: ['Software Requirements Specification', 'Role-based academic workflows', 'AI study assistant component'] },
  { slug: 'smart-banking-system', title: 'Smart Banking Management System', category: 'Academic', tags: ['Python', 'Database'], summary: 'A banking management application built as a course project.', description: 'A management system modelling accounts and transactions, built to practise structured programming and data handling.', highlights: ['Account and transaction management', 'Structured, modular code'] },
  { slug: 'hostel-management-system', title: 'Hostel Management System', category: 'Academic', tags: ['Python', 'Database'], summary: 'A system for managing hostel residents and rooms.', description: 'A management application covering residents, room allocation and records.', highlights: ['Room allocation workflow', 'Resident record management'] },
];
export const TIMELINE = [
  { period: '2025 — Present', title: 'BS Software Engineering', place: 'UET Lahore', text: 'Studying software engineering with coursework in data structures, networks and software requirements.' },
  { period: 'Pre-university', title: 'FSc (Pre-Engineering)', place: 'Pakistan', text: 'Completed intermediate education before joining university.' },
  { period: 'Self-directed', title: 'Web development', place: 'Projects & practice', text: 'Building React, JavaScript and Python projects alongside university.' },
];
export const ACHIEVEMENTS = [
  { title: 'Kaggle Python Certificate', detail: 'Completed Kaggle\u2019s Python course certification.' },
  { title: 'UET Lahore admission', detail: 'Admitted to BS Software Engineering at the University of Engineering and Technology, Lahore.' },
  { title: 'Academic projects portfolio', detail: 'Delivered multiple management-system and AI-assisted projects during coursework.' },
];
