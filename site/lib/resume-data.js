// Structured résumé data for Sameer XP (the on-screen CV and the About Me window).
// Sourced from Sameer_Kumar_Resume-clean.pdf and github.com/sameer727.
// Deliberately excluded: phone number (keep private on public web).
// Email and LinkedIn are read from ctx.site settings so the admin panel stays the single source of truth.

export const resume = {
  name: 'Sameer Kumar',
  nickname: 'Sameer',
  tagline: 'Full-Stack Developer | AI/ML & RAG | Backend Systems',
  location: 'Andhra Pradesh, India',

  summary:
    'B.Tech Computer Science student at SRM AP University (CGPA 8.35) building full-stack and AI/ML applications. ' +
    'Built a RAG assistant with FastAPI and TF-IDF retrieval, an XGBoost flood prediction system, and a MERN travel ' +
    'platform with maps, authentication and reviews. MongoDB Associate Developer certified.',

  // the numbers a reader should leave with (a strip under the summary)
  stats: [
    { n: '8.35', l: 'B.Tech CSE CGPA at SRM AP' },
    { n: '97.14%', l: 'FloodGuard XGBoost accuracy' },
    { n: '815', l: 'automated tests in IP-SAKTI Sahayak' },
    { n: '180 hrs', l: 'industry internships completed' },
  ],

  experience: [
    {
      title: 'National Internship Program Intern',
      org: 'Pegasystems & SmartBridge',
      location: 'India',
      dates: 'Aug 2026 - Sep 2026',
      note: '60 hours of industry-integrated learning.',
      bullets: [
        'Completed 60 hours of industry-integrated learning in workflow automation and low-code technologies, with real-world project implementation.',
      ],
    },
    {
      title: 'AI/ML Intern',
      org: 'SmartBridge & APSCHE',
      location: 'Virtual, India',
      dates: 'Jun 2026 - Jul 2026',
      note: '2-month, 120-hour virtual internship.',
      bullets: [
        'Completed a 2-month, 120-hour virtual internship in Artificial Intelligence and Machine Learning with guided hands-on exercises and a capstone project.',
      ],
    },
  ],

  ventures: [],

  projects: [
    {
      title: 'IP-SAKTI Sahayak — RAG AI Assistant',
      org: 'Python, FastAPI, scikit-learn, LLM',
      location: 'SIH 26045 · Ministry of Ayush',
      dates: '2026',
      bullets: [
        'Multi-agent assistant for Ayurvedic IP rights, patent navigation and biodiversity compliance, built for SIH 26045, Ministry of Ayush.',
        'TF-IDF retrieval with cosine ranking and LLM answers grounded in retrieved evidence, with citation validation and an abstention guard against fabricated provisions. About 18,900 lines of Python with 815 tests.',
      ],
    },
    {
      title: 'Tomato AI Platform — Multi-Provider LLM Gateway',
      org: 'Python, FastAPI, Admin Console, Evals',
      location: 'github.com/sameer727/tomato-ai-platform',
      dates: '2026',
      bullets: [
        'OpenAI-compatible multi-provider LLM gateway with an admin console, refund agent, evals and observability, deployed on Vercel.',
      ],
    },
    {
      title: 'FloodGuard — Flood Prediction System',
      org: 'Python, Flask, XGBoost, Pandas, scikit-learn',
      location: 'github.com/sameer727/Flood-Prediction',
      dates: '2026',
      bullets: [
        'ML system predicting flood risk, comparing Decision Tree, Random Forest and XGBoost. Chose XGBoost at 97.14% accuracy and optimised the model to about 483 KB for serverless deployment.',
        'Flask backend with StandardScaler pipeline, SQLite, role-based access, ROC analysis and feature importance.',
      ],
    },
    {
      title: 'CityExplorer — Urban Travel Platform',
      org: 'React, Node.js, Express, MongoDB',
      location: 'cityexplorer-black.vercel.app',
      dates: '2026',
      bullets: [
        'Full-stack travel platform discovering 32 cities and 43 landmarks with map-based location discovery, JWT authentication, photos, user reviews, weather, and itinerary tools.',
        'Designed MongoDB models for cities, attractions and user interactions, with a responsive React and Tailwind interface.',
      ],
    },
    {
      title: 'ORBIT Shopping · MeterSift · Lumoslogic AI Chat',
      org: 'React, TypeScript, Vite, FastAPI, Tailwind CSS',
      location: 'Deployed on Vercel',
      dates: '2026',
      bullets: [
        'Shipped additional production demos including a five-screen TypeScript shopping flow (ORBIT), an LLM API cost audit tool (MeterSift), and a React + FastAPI AI chat app (Lumoslogic).',
      ],
    },
    {
      title: 'Sudoku Solver',
      org: 'Backtracking, Recursion',
      location: 'Algorithms',
      dates: '2025',
      bullets: [
        'Optimised backtracking engine for 9×9 Sudoku using recursion and pruning of invalid placements.',
      ],
    },
  ],

  earlier: [
    'MongoDB Associate Developer Certification',
    "National Cadet Corps (NCC) — 'A' Certificate, Grade A",
  ],

  education: [
    {
      title: 'B.Tech in Computer Science',
      org: 'SRM AP University',
      location: 'Andhra Pradesh, India',
      dates: '2024 - Present',
      note: 'CGPA: 8.35',
    },
    {
      title: 'Class 12th CBSE',
      org: 'Senior Secondary School',
      location: 'India',
      dates: '2024',
      note: 'Completed',
    },
    {
      title: 'Class 10th CBSE',
      org: 'Secondary School',
      location: 'India',
      dates: '2022',
      note: 'Completed',
    },
  ],

  skills: [
    { label: 'Languages', items: ['JavaScript', 'TypeScript', 'Python', 'C', 'HTML5', 'CSS3'] },
    { label: 'Frontend', items: ['React.js', 'Tailwind CSS', 'Vite'] },
    { label: 'Backend', items: ['Node.js', 'Express', 'FastAPI', 'Flask', 'REST APIs', 'JWT Authentication'] },
    { label: 'AI / ML', items: ['RAG', 'TF-IDF Retrieval', 'LLM Integration', 'Pandas', 'NumPy', 'scikit-learn', 'XGBoost'] },
    { label: 'Databases', items: ['MongoDB', 'MySQL', 'PostgreSQL', 'Supabase', 'Firebase', 'SQLite'] },
    { label: 'Tools', items: ['Git', 'GitHub', 'VS Code', 'Postman', 'npm', 'Vercel', 'Cursor', 'Claude Code'] },
  ],
  tools: ['Git', 'GitHub', 'VS Code', 'Postman', 'npm', 'Vercel', 'Cursor', 'Claude Code'],
  languages: ['English', 'Hindi'],
  interests: [],

  // Short, CV-backed highlight cards (About Me window)
  highlights: [
    { key: 'rag', title: 'IP-SAKTI Sahayak (SIH 26045)', text: 'Multi-agent RAG assistant for Ayurvedic IP compliance with citation validation, ~18,900 lines of Python and 815 tests.' },
    { key: 'ml', title: 'FloodGuard ML — 97.14% Accuracy', text: 'XGBoost model optimised down to ~483 KB for serverless deployment, with Flask API, RBAC and ROC analysis.' },
    { key: 'intern', title: '180 Hours of Internships', text: 'Pegasystems & SmartBridge workflow automation (60 hrs) plus SmartBridge & APSCHE AI/ML internship (120 hrs).' },
    { key: 'cert', title: 'MongoDB Certified & NCC Grade A', text: "MongoDB Associate Developer certified; National Cadet Corps 'A' Certificate (Grade A) for leadership and teamwork." },
  ],

  // Chips for the About Me window
  chips: ['JavaScript', 'TypeScript', 'Python', 'C', 'React.js', 'Tailwind CSS', 'Vite', 'Node.js', 'Express', 'FastAPI', 'Flask', 'RAG', 'LLM Integration', 'XGBoost', 'scikit-learn', 'MongoDB', 'PostgreSQL', 'Supabase', 'SQLite', 'Git & GitHub', 'Vercel'],
};

export default resume;
