/**
 * Centralized portfolio content & identity data.
 * All personal details, education, hero copy, stats, navigation, project entries,
 * and the 12 collaborative AI agent cursor identities live here.
 */

export const portfolioData = {
  identity: {
    name: 'Atharva Randive',
    firstName: 'Atharva',
    lastName: 'Randive',
    monogram: 'AR.',
    greeting: "Hello, I'm",
    role: 'Backend Developer & Software Engineer',
    roleLines: ['Backend Developer', '& Software Engineer'],
    heroDescription:
      'I build backend systems, APIs and intelligent software that solve real-world problems.',
    location: 'Kolhapur, Maharashtra, India',
    basedLabel: 'Based in Kolhapur, India',
    availabilityLabel: 'Open to internships',
    timezone: 'IST (UTC+5:30)',
    portrait: '/images/atharva.webp',
    portraitAlt: 'Monochrome portrait of Atharva Randive, Backend Developer and Software Engineer',
    resumeUrl: '/resume/atharva-randive-resume.pdf',
  },

  heroStats: [
    { id: 'hackathons', value: '07', label: 'Hackathon Wins' },
    { id: 'leetcode', value: '101+', label: 'LeetCode Problems' },
    { id: 'cgpa', value: '8.5', label: 'CGPA' },
  ],

  about: {
    mantra: [
      { text: 'BUILD.', accent: false },
      { text: 'TEST.', accent: true },
      { text: 'SHIP.', accent: false },
    ],
    featuredStat: {
      counterId: 'hackathons',
      value: '07',
      suffix: '.',
      caption: 'Hackathon Wins',
      subcaption: '7x Winner · AIR 52 Polaris School',
    },
    paragraphs: [
      "I'm Atharva, a Computer Science undergraduate focused on backend engineering, API design and building software for real-world problems.",
      'I enjoy understanding how systems work underneath the user interface, from databases and APIs to hardware-integrated applications.',
    ],
    manifestoSegments: [
      { text: "I'm Atharva, a Computer Science undergraduate focused on ", highlight: false },
      { text: 'Backend Engineering', highlight: true },
      { text: ', designing reliable APIs and solving ', highlight: false },
      { text: 'Real-world Problems', highlight: true },
      { text: '. I enjoy understanding how ', highlight: false },
      { text: 'Software Systems', highlight: true },
      { text: ' work underneath the interface — from databases and event queues to practical ', highlight: false },
      { text: 'Hardware Integration', highlight: true },
      { text: ' that bridges code and the physical world.', highlight: false },
    ],
    exploring: [
      'TypeScript',
      'System Design',
      'Backend Engineering',
      'Distributed Systems',
    ],
  },

  achievements: [
    {
      index: '01',
      title: 'National Hackathon Winner',
      detail: 'Walchand College — AYODHYAM',
      isMajorWin: true,
      counterId: null,
      certificateImage: '',
    },
    {
      index: '02',
      title: 'National Hackathon Winner',
      detail: 'D.Y. Patil College',
      isMajorWin: true,
      counterId: null,
      certificateImage: '',
    },
    {
      index: '03',
      title: '101+ LeetCode Problems Solved',
      detail: '',
      isMajorWin: false,
      counterId: 'leetcode',
      certificateImage: '',
    },
    {
      index: '04',
      title: 'IBM Cloud Course Certificate',
      detail: '',
      isMajorWin: false,
      counterId: null,
      certificateImage: '',
    },
    {
      index: '05',
      title: 'HackerRank SQL Certificate',
      detail: 'SQL (Basic) · ID: BCF2995D1363 · 22 Dec, 2026',
      isMajorWin: false,
      counterId: null,
      certificateImage: '/images/certificates/hackerrank-sql.webp',
    },
  ],

  /**
   * Phase 23 — Verified Achievements list & Certifications.
   * No fake certificates, dates, event photos, or verification links.
   */
  achievementList: [
    {
      index: '01',
      title: 'National Hackathon Winner',
      detail: 'Walchand College — AYODHYAM',
      icon: 'trophy',
      counterId: null,
    },
    {
      index: '02',
      title: 'National Hackathon Winner',
      detail: 'D.Y. Patil College',
      icon: 'trophy',
      counterId: null,
    },
    {
      index: '03',
      title: 'Hackathon Winner',
      detail: 'D.Y. Patil College, Salokhenagar, Kolhapur',
      icon: 'trophy',
      counterId: null,
    },
    {
      index: '04',
      title: 'TECHNOTSAV Winner',
      detail: 'National Level Technical Event · DYPCET',
      icon: 'trophy',
      counterId: null,
    },
    {
      index: '05',
      title: 'Internship Coordinator — VG Software',
      detail: 'Selected for collaborative project creation · D.Y. Patil College',
      icon: 'briefcase',
      counterId: null,
    },
    {
      index: '06',
      title: '101+ LeetCode Problems Solved',
      detail: 'Ongoing algorithmic problem solving in C++',
      icon: 'leetcode',
      counterId: 'leetcode',
      linkUrl: 'https://leetcode.com/u/theclick_ar/',
      linkLabel: 'LeetCode',
    },
  ],

  certifications: [
    {
      id: 'ibm-cloud',
      org: 'IBM SkillsBuild',
      orgIcon: 'ibm',
      title: 'IBM Cloud Course Certificate',
      subtitle: 'Cloud Computing Fundamentals · Issued Oct 12, 2026',
      certificateImage: '/images/certificates/ibm-cloud.webp',
      verifyUrl: 'https://www.credly.com/badges/1ae45391-85f2-4992-865a-cd1a9bd9e0a0',
    },
    {
      id: 'hackerrank-sql',
      org: 'HackerRank',
      orgIcon: 'hackerrank',
      title: 'HackerRank SQL Certificate',
      subtitle: 'SQL (Basic) · ID: BCF2995D1363 · 22 Dec, 2026',
      certificateImage: '/images/certificates/hackerrank-sql.webp',
      verifyUrl: '',
    },
  ],

  /**
   * Verified hackathon winning photos, trophies & hardware builds.
   * Shown in the `Field Proof` editorial strip below About & Achievements.
   */
  gallery: [
    {
      id: 'aayodhyam-stage',
      group: 'wins',
      src: '/images/gallery/aayodhyam-stage.webp',
      title: 'AAYODHYAM 2026 — Winner',
      caption: 'Stage Award · Walchand College of Engineering',
      alt: 'Team receiving the AAYODHYAM 2026 winner trophy on stage at Walchand College of Engineering',
      pos: 'center 35%',
    },
    {
      id: 'mindcraft-check',
      group: 'wins',
      src: '/images/gallery/mindcraft-check.webp',
      title: 'MINDCRAFT 2K26 — ₹15,000 Prize',
      caption: '2nd Runner Up · D.Y. Patil College, Kolhapur',
      alt: 'Team holding the 15,000 INR prize cheque and MINDCRAFT 2K26 trophy at D.Y. Patil College',
      pos: 'center 30%',
    },
    {
      id: 'mindcraft-trophy',
      group: 'wins',
      fit: 'contain',
      src: '/images/gallery/mindcraft-trophy.webp',
      title: 'MINDCRAFT 2K26 Trophy',
      caption: '24-Hr National Level Hackathon',
      alt: 'Isolated MINDCRAFT 2K26 2nd Runner Up trophy from D.Y. Patil College of Engineering & Technology on obsidian black background',
      pos: 'center center',
    },
    {
      id: 'aayodhyam-trophy',
      group: 'wins',
      fit: 'contain',
      src: '/images/gallery/aayodhyam-trophy.webp',
      title: 'AAYODHYAM 2026 Trophy',
      caption: 'Winner · Walchand College of Engineering',
      alt: 'Isolated AAYODHYAM 2026 Winner wooden and gold trophy from Walchand College of Engineering on obsidian black background',
      pos: 'center center',
    },
    {
      id: 'dyp-salokhenagar',
      group: 'wins',
      src: '/images/gallery/dyp-salokhenagar.webp',
      title: 'D.Y. Patil Salokhenagar — Winner',
      caption: 'Hackathon Win · Salokhenagar, Kolhapur',
      alt: 'Atharva Randive and teammate receiving the hackathon winner trophy on stage at Dr. D.Y. Patil Pratishthan College, Salokhenagar',
      pos: '18% 25%',
    },
    {
      id: 'technotsav-dypcet',
      group: 'wins',
      src: '/images/gallery/technotsav-dypcet.webp',
      title: 'TECHNOTSAV — DYPCET Winners',
      caption: 'National Level Technical Event · D.Y. Patil College',
      alt: 'Team standing in front of the TECHNOTSAV banner at D.Y. Patil College of Engineering & Technology with three trophies',
      pos: 'center 42%',
    },
    {
      id: 'dyp-team',
      group: 'events',
      src: '/images/gallery/dyp-team.webp',
      title: 'Internship Coordinator — VG Software',
      caption: 'Selected for Collaborative Project Creation · D.Y. Patil College',
      alt: 'Atharva Randive with teammates and faculty after being selected as Internship Coordinator for collaborative project creation with VG Software at D.Y. Patil College',
      pos: 'center 30%',
    },
    {
      id: 'gemini-session',
      group: 'events',
      src: '/images/gallery/gemini-session.webp',
      title: 'Google Gemini Event — Live Session',
      caption: 'Conducted by Team Spartans · Google Student Ambassador',
      alt: 'Google Student Ambassador Google Gemini workshop session conducted by Team Spartans inside the college lab',
      pos: 'center 35%',
    },
    {
      id: 'gemini-faculty',
      group: 'events',
      src: '/images/gallery/gemini-faculty.webp',
      title: 'Google Gemini Event — Faculty & Team',
      caption: 'Team Spartans · Google Student Ambassador Program',
      alt: 'Faculty members and organizers standing beneath Google Gemini wall branding during the event conducted by Team Spartans',
      pos: 'center 30%',
    },
    {
      id: 'gemini-team',
      group: 'events',
      src: '/images/gallery/gemini-team.webp',
      title: '#Team Gemini — Group Photo',
      caption: 'Conducted by Team Spartans · Google Student Ambassador',
      alt: 'Students and Team Spartans organizers gathered for the Team Gemini group photograph',
      pos: 'center 16%',
    },
    {
      id: 'git-workshop-spartans',
      group: 'events',
      src: '/images/gallery/git-workshop-spartans.webp',
      title: 'Git & GitHub Workshop — Team Spartans',
      caption: 'Full Lab Group Photo · D.Y. Patil College',
      alt: 'Full group photo of participants and Team Spartans organizers at the Git and GitHub workshop',
      pos: 'center 28%',
    },
    {
      id: 'git-workshop-crew',
      group: 'events',
      src: '/images/gallery/git-workshop-crew.webp',
      title: 'Git & GitHub Workshop — Spartans Crew',
      caption: 'Organizing Team Selfie · Workshop Wrap-up',
      alt: 'Team Spartans organizing crew selfie during the Git and GitHub workshop',
      pos: 'center 25%',
    },
    {
      id: 'presenting-session',
      group: 'events',
      src: '/images/gallery/presenting-session.webp',
      title: 'Technical Session — Presenting',
      caption: 'Atharva Randive · On-Stage Walkthrough',
      alt: 'Atharva Randive wearing a suit and presenting with a microphone at an interactive smartboard',
      pos: 'center 10%',
    },
    {
      id: 'git-workshop-lab',
      group: 'events',
      src: '/images/gallery/git-workshop-lab.webp',
      title: 'Git & GitHub Workshop — Lab Session',
      caption: 'Hands-on Training · Team Spartans',
      alt: 'Students attending the hands-on Git and GitHub workshop conducted by Team Spartans in the computer lab',
      pos: 'center 40%',
    },
  ],

  brandMarks: [
    {
      name: 'NODIQ-X',
      caption: 'Industrial Microstructure Intelligence',
      src: '/projects/nodiq-x-logo.webp',
      alt: 'NODIQ-X brushed steel and molten orange emblem logo',
    },
    {
      name: 'SecureVault',
      caption: 'Digital Forensics & Hardware Integrity',
      src: '/projects/securevault-logo.webp',
      alt: 'SecureVault cybersecurity and forensics shield logo',
    },
  ],

  skills: [
    {
      group: 'Programming',
      learning: false,
      items: ['C++', 'JavaScript', 'Python', 'SQL'],
    },
    {
      group: 'Backend',
      learning: false,
      items: ['Node.js', 'Flask', 'REST APIs'],
    },
    {
      group: 'Frontend',
      learning: false,
      items: ['React', 'HTML', 'CSS'],
    },
    {
      group: 'Databases',
      learning: false,
      items: ['SQLite', 'MongoDB', 'PostgreSQL'],
    },
    {
      group: 'Tools',
      learning: false,
      items: ['Git', 'GitHub', 'Postman', 'Vercel', 'Render'],
    },
    {
      group: 'Currently Learning',
      learning: true,
      items: ['TypeScript', 'System Design', 'Advanced Backend Engineering'],
    },
  ],

  /**
   * Two infinite marquee rows for the interactive Tech Playground section.
   * Only verified experience is stated in each tooltip.
   */
  techMarquee: {
    row1: [
      { id: 'cpp', name: 'C++', usage: 'DSA, problem solving & 101+ LeetCode solutions.' },
      { id: 'javascript', name: 'JavaScript', usage: 'Interactive web apps & Node.js backend work.' },
      { id: 'python', name: 'Python', usage: 'Backend APIs & CV pipelines in NODIQ-X & MyProctor.ai.' },
      { id: 'react', name: 'React', usage: 'Frontend UI for NODIQ-X & Hackathon Buddy.' },
      { id: 'nodejs', name: 'Node.js', usage: 'REST APIs & server-side backend engineering.' },
      { id: 'sql', name: 'SQL', usage: 'Relational queries & HackerRank SQL certificate.' },
      { id: 'flask', name: 'Flask', usage: 'Backend APIs for NODIQ-X & MyProctor.ai.' },
    ],
    row2: [
      { id: 'git', name: 'Git', usage: 'Version control across team & hackathon builds.' },
      { id: 'github', name: 'GitHub', usage: 'Hosting NODIQ-X, Hackathon Buddy & MyProctor.ai.' },
      { id: 'mongodb', name: 'MongoDB', usage: 'Document database fundamentals for backend apps.' },
      { id: 'postgresql', name: 'PostgreSQL', usage: 'Relational schema design & SQL querying.' },
      { id: 'sqlite', name: 'SQLite', usage: 'Application data persistence in NODIQ-X.' },
      { id: 'postman', name: 'Postman', usage: 'Testing & verifying REST API endpoints.' },
      { id: 'vercel', name: 'Vercel', usage: 'Frontend hosting & deployment workflow.' },
      { id: 'opencv', name: 'OpenCV', usage: 'Microstructure analysis in NODIQ-X & proctoring vision.' },
    ],
  },

  /**
   * Phase 22 — Interactive Technology Orbit & Quick Scan ecosystem.
   * Usage statements reflect verified experience only.
   */
  techEcosystem: {
    categories: [
      {
        id: 'backend',
        label: 'Backend',
        accent: '#22c55e',
        summary: 'Node.js, Flask, REST APIs',
        items: [
          { id: 'nodejs', name: 'Node.js', usage: 'REST APIs & server-side backend workflows.' },
          { id: 'flask', name: 'Flask', usage: 'Backend APIs for NODIQ-X & MyProctor.ai.' },
          { id: 'rest-api', name: 'REST APIs', usage: 'Structured API endpoints tested with Postman.' },
        ],
      },
      {
        id: 'languages',
        label: 'Languages',
        accent: '#fb923c',
        summary: 'C++, JavaScript, Python, SQL',
        items: [
          { id: 'cpp', name: 'C++', usage: 'DSA, problem solving & 101+ LeetCode solutions.' },
          { id: 'javascript', name: 'JavaScript', usage: 'Interactive web apps & Node.js backend work.' },
          { id: 'python', name: 'Python', usage: 'Backend APIs & CV pipelines in NODIQ-X & MyProctor.ai.' },
          { id: 'sql', name: 'SQL', usage: 'Relational querying & HackerRank SQL (Basic) certificate.' },
        ],
      },
      {
        id: 'frontend',
        label: 'Frontend',
        accent: '#a855f7',
        summary: 'React, HTML, CSS',
        items: [
          { id: 'react', name: 'React', usage: 'UI layer for NODIQ-X & Hackathon Buddy.' },
          { id: 'html5', name: 'HTML5', usage: 'Semantic web markup across frontend builds.' },
          { id: 'css3', name: 'CSS3', usage: 'Responsive layouts, custom properties & motion.' },
        ],
      },
      {
        id: 'databases',
        label: 'Databases',
        accent: '#3b82f6',
        summary: 'SQLite, MongoDB, PostgreSQL',
        items: [
          { id: 'sqlite', name: 'SQLite', usage: 'Application data persistence in NODIQ-X.' },
          { id: 'mongodb', name: 'MongoDB', usage: 'Document database fundamentals in backend projects.' },
          { id: 'postgresql', name: 'PostgreSQL', usage: 'Relational schema design & SQL querying.' },
        ],
      },
      {
        id: 'tools',
        label: 'Tools',
        accent: '#06b6d4',
        summary: 'Git, GitHub, Postman, Vercel, Render',
        items: [
          { id: 'git', name: 'Git', usage: 'Version control across team & hackathon builds.' },
          { id: 'github', name: 'GitHub', usage: 'Hosting NODIQ-X, MyProctor.ai & Hackathon Buddy.' },
          { id: 'postman', name: 'Postman', usage: 'REST API testing & endpoint verification.' },
          { id: 'vercel', name: 'Vercel', usage: 'Frontend deployment & static hosting workflow.' },
          { id: 'render', name: 'Render', usage: 'Backend service hosting workflow.' },
        ],
      },
    ],
    innerOrbit: [
      { id: 'javascript', name: 'JavaScript', category: 'languages', usage: 'Interactive web apps & Node.js backend work.' },
      { id: 'python', name: 'Python', category: 'languages', usage: 'Backend APIs & CV pipelines in NODIQ-X & MyProctor.ai.' },
      { id: 'cpp', name: 'C++', category: 'languages', usage: 'DSA, problem solving & 101+ LeetCode solutions.' },
      { id: 'nodejs', name: 'Node.js', category: 'backend', usage: 'REST APIs & server-side backend workflows.' },
      { id: 'react', name: 'React', category: 'frontend', usage: 'UI layer for NODIQ-X & Hackathon Buddy.' },
      { id: 'flask', name: 'Flask', category: 'backend', usage: 'Backend APIs for NODIQ-X & MyProctor.ai.' },
    ],
    outerOrbit: [
      { id: 'html5', name: 'HTML5', category: 'frontend', usage: 'Semantic web markup across frontend builds.' },
      { id: 'css3', name: 'CSS3', category: 'frontend', usage: 'Responsive layouts, custom properties & motion.' },
      { id: 'sqlite', name: 'SQLite', category: 'databases', usage: 'Application data persistence in NODIQ-X.' },
      { id: 'mongodb', name: 'MongoDB', category: 'databases', usage: 'Document database fundamentals in backend projects.' },
      { id: 'postgresql', name: 'PostgreSQL', category: 'databases', usage: 'Relational schema design & SQL querying.' },
      { id: 'git', name: 'Git', category: 'tools', usage: 'Version control across team & hackathon builds.' },
      { id: 'github', name: 'GitHub', category: 'tools', usage: 'Hosting NODIQ-X, MyProctor.ai & Hackathon Buddy.' },
      { id: 'postman', name: 'Postman', category: 'tools', usage: 'REST API testing & endpoint verification.' },
      { id: 'vercel', name: 'Vercel', category: 'tools', usage: 'Frontend deployment & static hosting workflow.' },
      { id: 'opencv', name: 'OpenCV', category: 'backend', usage: 'Microstructure analysis in NODIQ-X & proctoring vision.' },
      { id: 'numpy', name: 'NumPy', category: 'backend', usage: 'Numerical image arrays in NODIQ-X pipeline.' },
      { id: 'render', name: 'Render', category: 'tools', usage: 'Backend service hosting workflow.' },
    ],
  },

  /**
   * Phase 20 — Engineering Journey expandable vertical timeline.
   * Strictly honest categorization: academic/hackathon projects & practice are
   * clearly labelled and never presented as paid employment. No invented dates.
   */
  journey: [
    {
      index: '01',
      id: 'journey-nodiq-x',
      title: 'Backend & Computer Vision Development',
      organization: 'NODIQ-X',
      category: 'Industrial Software Project',
      dateLabel: 'Project Build',
      location: 'Kolhapur, India',
      logo: '/projects/nodiq-x-logo.webp',
      icon: null,
      highlights: [
        'Developed image-processing functionality using OpenCV and Python.',
        'Integrated an industrial microscope camera.',
        'Worked with Flask REST APIs.',
        'Implemented automated microstructure analysis.',
        'Integrated database storage and reporting.',
      ],
      stack: ['Python', 'Flask', 'OpenCV', 'React', 'SQLite'],
      defaultOpen: true,
    },
    {
      index: '02',
      id: 'journey-securevault',
      title: 'Software Development',
      organization: 'SecureVault',
      category: 'Hardware-Integrated Hackathon Project',
      dateLabel: 'Hackathon Project',
      location: 'Kolhapur, India',
      logo: '/projects/securevault-mark.webp',
      icon: null,
      highlights: [
        'Developed software for forensic evidence protection.',
        'Worked on authentication and access control.',
        'Integrated hardware-oriented application workflows.',
        'Developed security dashboards and audit logging.',
      ],
      stack: ['JavaScript', 'Node.js', 'ESP32', 'RFID'],
      defaultOpen: false,
    },
    {
      index: '03',
      id: 'journey-dsa',
      title: 'Competitive Programming',
      organization: 'Data Structures & Algorithms',
      category: 'Independent Practice',
      dateLabel: 'Ongoing Practice',
      location: 'LeetCode · C++',
      logo: null,
      icon: 'code-2',
      highlights: [
        'Solved 101+ LeetCode problems.',
        'Practising problem solving using C++.',
        'Developing algorithmic and logical thinking.',
      ],
      stack: ['C++', 'Data Structures', 'Algorithms'],
      defaultOpen: false,
    },
    {
      index: '04',
      id: 'journey-education',
      title: 'B.Tech Computer Science Engineering',
      organization: 'Dr. D.Y. Patil College of Engineering',
      category: 'Undergraduate Degree · CGPA: 8.5',
      dateLabel: '2024–2028',
      location: 'Kolhapur, Maharashtra',
      logo: null,
      icon: 'graduation-cap',
      highlights: [
        'Pursuing B.Tech in Computer Science and Engineering (2024–2028).',
        'Current academic standing: CGPA 8.5 / 10.0.',
        'Focused on backend engineering, databases, APIs, and systems.',
      ],
      stack: ['Computer Science', 'SQL', 'OS & DBMS', 'CGPA 8.5'],
      defaultOpen: false,
    },
  ],

  education: {
    degree: 'B.Tech Computer Science and Engineering',
    college: 'Dr. D.Y. Patil College of Engineering, Kolhapur',
    batch: '2024–2028',
    cgpa: '8.5',
    cgpaScale: '10.0',
  },

  navigation: [
    { id: 'hero', label: 'Home', href: '#hero' },
    { id: 'projects', label: 'Work', href: '#projects' },
    { id: 'about', label: 'About', href: '#about' },
    { id: 'contact', label: 'Contact', href: '#contact' },
  ],

  /**
   * Phase 21 — Professional Project Showcase (centralized single source of truth).
   * Top 5 displayed initially (`01 NODIQ-X`, `02 SecureVault`, `03 Hackathon Buddy`,
   * `04 MyProctor.ai`, `05 ErasureGuard`); `06 PARAKH AI` reveals via "View All Projects".
   * Zero fake screenshots, dummy statistics, or fabricated live/repo links.
   */
  projects: [
    {
      index: '01',
      id: 'nodiq-x',
      filterGroup: 'ai-cv',
      title: 'NODIQ-X',
      subtitle: 'Industrial Microstructure Intelligence',
      category: 'CV & Industrial Systems',
      status: 'Completed Build',
      description:
        'An industrial computer vision system that analyses ductile cast iron microstructures using automated image processing and direct microscope integration.',
      highlights: [
        'OpenCV image-processing pipeline',
        'ISO 945-4 and JIS G 5502 calculations',
        'Industrial microscope integration',
        'Automated analysis and reporting',
      ],
      stack: ['Python', 'Flask', 'React', 'OpenCV', 'NumPy', 'SQLite'],
      repoUrl: '',
      isPrivateRepo: true,
      caseStudyButtonLabel: 'View Case Study',
      liveUrl: '',
      logo: '/projects/nodiq-x-logo.webp',
      image: '/projects/nodiq-x.webp',
      imageAlt: 'NODIQ-X AI-Powered Metallography Analysis web interface showing microstructure detection',
      hoverImage: '/projects/nodiq-x-stack.webp',
      hoverImageAlt: 'NODIQ-X integrated technology stack diagram covering Frontend, Backend, CV engine, AI copilot, Microscope agent, and Storage & reports',
      hoverLabel: 'Tech Stack',
      caseStudy: {
        overview:
          'NODIQ-X is an industrial computer vision platform for analysing ductile cast iron microstructures. It streamlines slide capture, automated standards-aligned evaluation, and structured reporting inside a unified web interface.',
        problemLabel: 'Industrial Problem Statement',
        problem:
          'Manual evaluation of ductile cast iron nodularity from microscope slides is time-consuming and subject to reviewer variation when interpreting ISO 945-4 and JIS G 5502 reference charts across inspection batches.',
        contribution:
          'Designed and developed the Python/Flask backend service layer, high-level computer vision processing workflow using OpenCV and NumPy, SQLite inspection record storage, microscope capture integration, and APIs connected to the React frontend.',
        techStackSummary:
          'React & Vite web interface · Python & Flask REST API backend · OpenCV & NumPy image-processing engine · Local Python microscope capture agent · SQLite record storage & automated PDF reporting.',
        architecture: [
          'Capture layer: local industrial microscope camera feed bridged via a dedicated Python capture service',
          'Backend API layer: Python & Flask service coordinating analysis jobs, validation, and inspection persistence',
          'Vision engine: modular OpenCV and NumPy processing stages producing structured microstructure metrics',
          'Presentation & reporting: React dashboard with interactive result review, SQLite storage, and downloadable inspection reports',
        ],
        microscopeIntegration:
          'An industrial microscope camera connects through a lightweight local capture agent that forwards frames directly to the web application workflow, eliminating manual SD-card or USB file transfers between inspections.',
        imageWorkflow: [
          'Frame acquisition from live industrial microscope capture or approved slide upload',
          'Standardized image preparation and contrast balancing for consistent inspection quality',
          'Automated feature segmentation and graphite shape measurement using OpenCV & NumPy',
          'Standards-based evaluation aligned with ISO 945-4 and JIS G 5502 guidelines',
          'Structured result persistence in SQLite and automated inspection report generation',
        ],
        challenges:
          'Maintaining repeatable inspection behavior across varying slide illumination and contrast conditions while keeping live microscope capture and report export straightforward for operators.',
        solution:
          'Separated frame capture, image processing, standards calculation, and SQLite persistence into modular stages so each inspection remains traceable, reviewable, and consistent without exposing internal logic inside the UI.',
        results: [
          'Completed end-to-end functional build spanning capture, analysis, storage, and reporting',
          'Verified live industrial microscope capture workflow alongside web-based result review',
          'Verified ISO 945-4 and JIS G 5502 calculation pipeline and structured inspection report export',
        ],
        screenshots: [
          {
            src: '/projects/nodiq-x.webp',
            alt: 'NODIQ-X AI-Powered Metallography Analysis web interface',
            caption: 'NODIQ-X Web Interface — Metallography Analysis',
            width: 1280,
            height: 720,
          },
          {
            src: '/projects/nodiq-x-stack.webp',
            alt: 'NODIQ-X high-level integrated technology stack diagram',
            caption: 'High-Level System Architecture & Tech Stack',
            width: 1280,
            height: 960,
          },
        ],
        privateNote:
          'Source code is maintained privately. A technical walkthrough is available upon request.',
      },
    },
    {
      index: '02',
      id: 'securevault',
      filterGroup: 'hardware',
      title: 'SecureVault',
      subtitle: 'Digital Forensic Evidence Protection',
      category: 'Hardware-Integrated Hackathon Project',
      status: 'Hackathon Project',
      description:
        'A hardware-integrated forensic evidence protection project focused on controlled access, evidence integrity and digital audit logging.',
      highlights: [
        'Controlled access and RFID-oriented authentication workflow',
        'ESP32 hardware integration for physical evidence handling',
        'Evidence integrity verification and chain-of-custody tracking',
        'Security dashboard and structured digital audit logging',
      ],
      stack: ['JavaScript', 'Node.js', 'ESP32', 'RFID'],
      repoUrl: '',
      liveUrl: '',
      logo: '/projects/securevault-logo.webp',
      image: '/projects/securevault.webp',
      imageAlt: 'SecureVault digital forensics platform interface reading Evidence You Can Prove Integrity You Can Defend',
      caseStudy: {
        overview:
          'SecureVault pairs an ESP32 and RFID-based hardware layer with Node.js software workflows to help track access and preserve integrity around forensic evidence.',
        problem:
          'Digital and physical forensic evidence requires traceable handling and controlled access so unauthorized tampering or unlogged access never compromises an investigation.',
        contribution:
          'Worked on software workflows for forensic evidence protection, authentication and access control, hardware-oriented integration logic, security dashboards, and audit logging.',
        architecture: [
          'ESP32 microcontroller paired with RFID-oriented access workflow',
          'Node.js and JavaScript application layer coordinating evidence events',
          'Integrity verification workflow focused on tamper-evident tracking',
          'Security dashboard displaying access logs and audit history',
        ],
        challenges:
          'Coordinating physical microcontroller state reliably with web application access logs during hackathon hardware prototyping.',
        solution:
          'Separated hardware access checks from Node.js audit logging so every physical interaction maps cleanly to a recorded digital event.',
        results: [
          'Demonstrated working ESP32 hardware prototype (photo shown above)',
          'Built controlled access and audit-logging software flow',
          'No public repository URL or unverified metrics are listed here',
        ],
      },
    },
    {
      index: '03',
      id: 'hackathon-buddy',
      filterGroup: 'fullstack',
      title: 'Hackathon Buddy',
      subtitle: 'AI-Powered Team & Ideation Platform',
      category: 'Full-Stack AI Platform',
      status: 'Completed Build',
      description:
        'An AI-powered platform built to streamline the hackathon journey with teammate matching, project ideation, and task tracking.',
      highlights: [
        'Skill- and domain-based teammate matching',
        'AI-powered project ideation suggestions',
        'Task management dashboard for tracking progress',
        'Responsive UI with light and dark theme support',
      ],
      stack: ['Next.js', 'React', 'Tailwind CSS', 'shadcn/ui', 'Radix UI', 'Zod'],
      repoUrl: 'https://github.com/PixelCrafter-ath/Hackathon-buddy',
      liveUrl: '',
      image: '/projects/hackathon-buddy.webp',
      imageAlt: 'Hackathon Buddy web interface showing the Discover Hackathons dashboard feed',
      caseStudy: {
        overview:
          'Hackathon Buddy consolidates early-stage hackathon workflows—team formation, idea exploration, and sprint tracking—into a single responsive web workspace.',
        problem:
          'During short hackathon windows, teams often struggle to align skills, pick realistic problem statements, and keep deliverables visible without switching between multiple apps.',
        contribution:
          'Built the full-stack application flow combining Next.js and React components, validated forms with Zod, accessible Radix/shadcn UI primitives, and structured task/ideation views.',
        architecture: [
          'Next.js and React application shell with responsive light/dark theme support',
          'Schema-validated input handling using Zod for team profiles and project entries',
          'Teammate matching flow organized by skill sets and domain focus',
          'AI ideation helper paired with an integrated progress-tracking dashboard',
        ],
        challenges:
          'Keeping teammate matching, ideation prompts, and task tracking fast and uncluttered enough to remain useful under tight hackathon time pressure.',
        solution:
          'Composed accessible modular views with Radix UI and shadcn/ui so participants can move from profile setup to idea selection and active task boards cleanly.',
        results: [
          'Completed build published on GitHub (Hackathon-buddy)',
          'Combines matching, AI ideation suggestions, and task tracking in one workspace',
          'Responsive interface supporting both light and dark modes',
        ],
      },
    },
    {
      index: '04',
      id: 'myproctor-ai',
      filterGroup: 'ai-cv',
      title: 'MyProctor.ai',
      subtitle: 'AI-Powered Examination & Intelligent Proctoring',
      category: 'AI & Systems Engineering',
      status: 'Completed Build',
      description:
        'An AI-powered examination platform combining facial authentication, liveness detection, gaze tracking, and event-driven backend monitoring.',
      highlights: [
        'Facial authentication, liveness detection and gaze tracking',
        'Event-driven backend with Redis, circuit breakers and backpressure handling',
        'AI-based question generation and automated proctoring logs',
        'Secure Electron.js desktop environment with anti-cheating controls',
      ],
      stack: ['Python', 'Flask', 'Redis', 'OpenCV', 'MediaPipe', 'YOLOv3', 'Electron.js'],
      repoUrl: 'https://github.com/PixelCrafter-ath/MyProctor.ai',
      liveUrl: '',
      image: '/projects/myproctor-ai.webp',
      imageFit: 'contain',
      imageBg: '#ffffff',
      imageAlt: 'MyProctor.ai web interface reading Exam Security Done Right with live proctoring illustration',
      caseStudy: {
        overview:
          'MyProctor.ai pairs a hardened desktop exam shell with computer vision proctoring signals and a resilient, event-driven Flask + Redis backend.',
        problem:
          'Online assessments face both integrity risks (impersonation, tab switching, unmonitored devices) and systems risks when continuous CV events hit synchronous APIs.',
        contribution:
          'Engineered the Python/Flask backend monitoring pipeline, Redis event coordination with circuit breakers and backpressure controls, CV integration hooks, and automated logging.',
        architecture: [
          'Electron.js desktop exam client with restricted anti-cheating controls',
          'Vision layer combining OpenCV, MediaPipe, and YOLOv3 for authentication, liveness, and gaze signals',
          'Event-driven Flask backend backed by Redis for asynchronous proctoring log ingestion',
          'Circuit breakers and backpressure handling to protect downstream monitoring services',
        ],
        challenges:
          'Preventing spikes in real-time frame/proctoring events from degrading examination stability or losing structured audit logs.',
        solution:
          'Decoupled event intake with Redis queues and layered circuit-breaker and backpressure patterns alongside automated proctoring logs.',
        results: [
          'Completed build published on GitHub (MyProctor.ai)',
          'Integrates facial authentication, liveness detection, gaze tracking, and AI question generation',
          'Includes documented Redis event-driven backend safeguards verified on resume',
        ],
      },
    },
    {
      index: '05',
      id: 'erasureguard',
      filterGroup: 'distributed',
      title: 'ErasureGuard',
      subtitle: 'Detect. Verify. Prevent. — Privacy Resilience Platform',
      category: 'Distributed Systems / Backend Engineering / Privacy Engineering',
      status: 'CI Verified · M0–M6',
      description:
        'A privacy-resilience verification platform that reproduces distributed failure conditions to detect and prevent deleted synthetic data from resurfacing after backup restoration, cache failures, delayed events, and disaster recovery.',
      highlights: [
        'Three isolated PostgreSQL 16 databases (APP_DB, CONTROL_DB, RECOVERY_DB) + dual Redis isolation',
        'HMAC-SHA256 blind tombstones & AES-256-GCM envelope encryption with per-subject DEK crypto-shredding',
        'Transactional outbox, durable inbox, idempotent BullMQ consumers & Dead Letter Queue',
        'Chaos scenarios SC-01 to SC-07 across VULNERABLE and GUARDED modes, signed audit chain & RBAC',
      ],
      stack: [
        'React',
        'TypeScript',
        'Vite',
        'NestJS',
        'PostgreSQL',
        'Drizzle ORM',
        'Redis',
        'BullMQ',
        'MinIO',
        'Docker',
        'Pino',
        'Vitest',
        'Playwright',
        'GitHub Actions',
      ],
      repoUrl: 'https://github.com/PixelCrafter-ath/ErasureGuard',
      liveUrl: '',
      plateLabel: 'DETECT · VERIFY · PREVENT',
      plateRight: 'M0–M6 · CI VERIFIED',
      caseStudyButtonLabel: 'View Case Study',
      caseStudy: {
        overview:
          'ErasureGuard is a synthetic-data-only privacy-resilience and distributed systems verification platform. Deleting a row from an application database does not guarantee it cannot return when older backups are restored, caches serve stale entries, events arrive out of order, workers retry jobs, or shredded encryption keys resurface. ErasureGuard reproduces those conditions safely, detects potential data resurrection, and verifies protective controls.',
        problem:
          'Distributed infrastructure introduces failure paths—backup rollbacks, dropped cache invalidations, delayed/reordered events, duplicate retries, partial projections, and key resurrection—that can quietly undermine deletion guarantees even after an erasure request originally succeeded.',
        contribution:
          'Architected and built the full M0–M6 TypeScript monorepo across apps/web (React 19 operational console), apps/api (NestJS REST/SSE control plane), apps/worker (headless NestJS outbox relay & BullMQ processors), and 8 shared packages covering contracts, config, crypto, three isolated Drizzle DB clients, Pino observability, and deterministic testing helpers—documented with 8 Architecture Decision Records (ADRs) and a hosted GitHub Actions CI gate.',
        techStackSummary:
          'Verified in repo: React 19, TypeScript (strict), Vite, NestJS, PostgreSQL 16 (3 isolated instances), Drizzle ORM, Redis 7 (split cache & queue), BullMQ, MinIO (S3-compatible backups), Docker Compose, Pino structured JSON logging, HMAC-SHA256 / AES-256-GCM / Argon2id, Vitest, Testing Library, Node integration suites, Playwright E2E, Nginx, and GitHub Actions CI. Note: OpenTelemetry and Supertest are not used in the current repository.',
        architectureDiagram: {
          caption: 'High-level topology verified from docs/SYSTEM_ARCHITECTURE.md & README.md (no direct DB access from console; API has no RECOVERY_DB credentials).',
          tiers: [
            {
              label: 'Presentation',
              nodes: ['React 19 Console (apps/web)'],
            },
            {
              label: 'Control & SUT',
              nodes: ['NestJS API (apps/api)', 'APP_DB (PostgreSQL 16)', 'CONTROL_DB (PostgreSQL 16)', 'redis-cache (LRU)'],
            },
            {
              label: 'Async & Backup',
              nodes: ['Transactional Outbox → BullMQ (redis-queue)', 'NestJS Worker (apps/worker)', 'MinIO (AES-256-GCM + SHA-256)'],
            },
            {
              label: 'Quarantine Sandbox',
              nodes: ['RECOVERY_DB (PostgreSQL 16 · Isolated restore & scan)'],
            },
          ],
        },
        coreWorkflow: [
          'Synthetic Dataset',
          'Create Backup',
          'Request Erasure',
          'Record Tombstone',
          'Simulate Failure',
          'Verify (Vulnerable / Guarded)',
          'Findings & Receipt',
        ],
        implementedFeatures: [
          'HMAC-SHA256 blind tombstones & canary fingerprints isolated inside CONTROL_DB',
          'Transactional outbox relay (FOR UPDATE SKIP LOCKED) & durable inbox idempotent consumers',
          'Dual Redis separation: redis-cache (allkeys-lru) vs redis-queue / BullMQ (AOF + noeviction)',
          'AES-256-GCM backup envelope encryption, SHA-256 manifest checks & per-subject DEK crypto-shredding',
          'Isolated backup restoration into RECOVERY_DB, resurrection scanning & automated remediation replay',
          'Dead Letter Queue (DLQ), lease recovery & fencing tokens for worker reliability',
          'Signed hash-chained audit trail with checkpoint integrity verification',
          'Argon2id password hashing, HttpOnly sessions, double-submit CSRF, RBAC (AUDITOR / OPERATOR / ADMIN) & API key management',
          'Pino structured JSON logging with correlation context and secret redaction (packages/observability)',
          'Operational console modules covering datasets, backups, erasures, verification runs, findings, keys, audit logs, DLQ & API keys',
        ],
        chaosScenarios: [
          { id: 'SC-01', name: 'Backup Rollback', detail: 'Older backup restoration into isolated RECOVERY_DB' },
          { id: 'SC-02', name: 'Cache Stale Read', detail: 'Stale cache response after erasure' },
          { id: 'SC-03', name: 'Cache Invalidation Drop', detail: 'Lost invalidation & cache eviction' },
          { id: 'SC-04', name: 'Out-of-Order Event', detail: 'Delayed or reordered event delivery' },
          { id: 'SC-05', name: 'Duplicate Retry', detail: 'Duplicate message delivery & idempotency' },
          { id: 'SC-06', name: 'Partial Projection Failure', detail: 'Incomplete projection processing' },
          { id: 'SC-07', name: 'Crypto Key Resurrection', detail: 'Recovery of shredded encryption keys' },
        ],
        challenges:
          'Enforcing strict isolation so restoring an older APP_DB snapshot never corrupts CONTROL_DB tombstones, avoiding fragile two-phase commits across databases, and preventing cache pressure from evicting durable erasure jobs.',
        solution:
          'Separated APP_DB, CONTROL_DB, and RECOVERY_DB into distinct PostgreSQL 16 instances with scoped credentials and Docker network boundaries; split Redis into LRU cache and AOF noeviction queue instances; and reconciled cross-DB boundaries via state machines, transactional outbox polling, and durable inbox idempotency.',
        results: [
          'Implemented: M0–M6 milestones complete (verified at commit c4ce9f7 / GitHub Actions run 53139865620)',
          'Tested — Unit Tests: 59/59 passed (Vitest & Testing Library)',
          'Tested — Integration: M2 Regression 7/7, M3 Chaos 20/20, M4 Security 7/7, M4 Key Rotation 4/4',
          'Tested — Browser E2E: Playwright 4/4 passed via Nginx',
          'Tested — Security Hygiene: Secret scan 0 findings; Hosted CI jobs 2/2 passed (static-and-unit + integration-and-e2e)',
        ],
        plannedAndLimitations: [
          'Planned: External KMS/HSM integration (currently local key material only)',
          'Planned: External WORM-anchored audit checkpoints (MinIO versioning ≠ immutable WORM storage)',
          'Planned: DEK rewrapping & expanded key lifecycle tooling',
          'Planned: Expanded observability (e.g., OpenTelemetry tracing/metrics beyond current Pino structured logging)',
          'Planned: Additional distributed failure scenarios',
          'Scope limit: Synthetic data only; single-host Docker Compose setup — no production deployment or GDPR certification claimed',
        ],
      },
    },
    {
      index: '06',
      id: 'parakh-ai',
      filterGroup: 'ai-cv',
      title: 'PARAKH AI',
      subtitle: 'Financial Fraud Analysis',
      category: 'Hackathon Concept / WIP',
      status: 'Concept / WIP',
      description:
        'A financial fraud analysis concept exploring delayed feedback, transaction replay and fraud monitoring.',
      highlights: [
        'Time-ordered transaction replay',
        'Delayed feedback simulation',
        'Review budget modelling',
        'Fraud monitoring and drift analysis',
      ],
      stack: [],
      repoUrl: '',
      liveUrl: '',
      caseStudyUrl: 'https://www.linkedin.com/pulse/beyond-fraud-detection-investigating-reliability-adaptive-randive-adyhf/',
      caseStudyLabel: 'LinkedIn Case Study',
      logo: '/projects/parakh-ai-logo.webp',
      image: '',
      expectedScreenshot: 'public/projects/parakh-ai.webp',
      caseStudy: {
        overview:
          'PARAKH AI is an in-progress hackathon concept focused on realistic evaluation of financial fraud pipelines rather than idealized offline classification splits.',
        problem:
          'Standard train/test splits leak future patterns and ignore the fact that fraud analysts can only investigate a limited number of alerts while true labels arrive late.',
        contribution:
          'Scoped the evaluation methodology, system framing, and proposed replay workflow covering delayed feedback, alert budgeting, and drift monitoring.',
        architecture: [
          'Proposed chronological replay stream processing transactions strictly in time order',
          'Simulated label-delay window reflecting real verification and dispute timelines',
          'Manual review budget layer prioritizing alerts within fixed analyst capacity',
          'Monitoring view designed to surface distribution shifts and model drift over time',
        ],
        challenges:
          'Translating realistic operational constraints into a clean, reproducible evaluation loop without fabricating ground-truth outcomes.',
        solution:
          'Framing the system explicitly around replay timing, feedback delay parameters, and transparent budget assumptions before locking down final implementation metrics.',
        results: [
          'Currently marked as Hackathon Concept / Work in Progress',
          'No public repository, deployed demo, or benchmark claims are listed until verified',
        ],
      },
    },
  ],

  /**
   * Quantitative readouts consumed by counters.js in a later phase.
   */
  metrics: [
    { id: 'hackathons', label: 'Hackathon Wins', value: 7, decimals: 0, pad: 2, suffix: '' },
    { id: 'leetcode', label: 'LeetCode Problems', value: 101, decimals: 0, pad: 0, suffix: '+' },
    { id: 'cgpa', label: 'CGPA', value: 8.5, decimals: 1, pad: 0, suffix: '' },
  ],

  /**
   * Contact & social channels (populate real URLs / email before launch).
   */
  contact: {
    email: 'atharvarandive28@gmail.com',
    phone: '+91 9579260830',
    github: 'https://github.com/PixelCrafter-ath',
    linkedin: 'https://www.linkedin.com/in/atharva-randive-b2606032b/',
    leetcode: 'https://leetcode.com/u/theclick_ar/',
    locationShort: 'Kolhapur, IN',
  },

  /**
   * 12 independent simulated collaborative AI agents.
   * Colors are high-contrast pastel/vivid swatches paired with dark text (#0c0d10).
   */
  agents: [
    {
      id: 'frontend',
      name: 'Frontend',
      color: '#60a5fa',
      mobile: true,
      targets: ['navigation', 'cta', 'backdrop'],
      preferredAction: 'box',
      speed: [0.95, 1.35],
    },
    {
      id: 'backend',
      name: 'Backend',
      color: '#4ade80',
      mobile: true,
      targets: ['stats', 'description', 'hero-meta'],
      preferredAction: 'highlight',
      speed: [1.05, 1.5],
    },
    {
      id: 'designer',
      name: 'Designer',
      color: '#f472b6',
      mobile: true,
      targets: ['portrait', 'backdrop', 'stats'],
      preferredAction: 'box',
      speed: [1.0, 1.4],
    },
    {
      id: 'architect',
      name: 'Architect',
      color: '#c084fc',
      mobile: false,
      targets: ['backdrop', 'hero-name', 'portrait'],
      preferredAction: 'box',
      speed: [1.15, 1.65],
    },
    {
      id: 'database',
      name: 'Database',
      color: '#facc15',
      mobile: false,
      targets: ['stats', 'hero-meta', 'description'],
      preferredAction: 'highlight',
      speed: [1.1, 1.55],
    },
    {
      id: 'devops',
      name: 'DevOps',
      color: '#fb923c',
      mobile: false,
      targets: ['hero-meta', 'navigation', 'cta'],
      preferredAction: 'highlight',
      speed: [1.0, 1.45],
    },
    {
      id: 'security',
      name: 'Security',
      color: '#f87171',
      mobile: false,
      targets: ['navigation', 'portrait', 'stats'],
      preferredAction: 'highlight',
      speed: [1.2, 1.7],
    },
    {
      id: 'testing',
      name: 'Testing',
      color: '#22d3ee',
      mobile: true,
      targets: ['cta', 'navigation', 'hero-meta'],
      preferredAction: 'click',
      speed: [0.9, 1.3],
    },
    {
      id: 'research',
      name: 'Research',
      color: '#6ee7b7',
      mobile: false,
      targets: ['description', 'greeting', 'role'],
      preferredAction: 'select',
      speed: [1.25, 1.75],
    },
    {
      id: 'writer',
      name: 'Writer',
      color: '#a5b4fc',
      mobile: false,
      targets: ['description', 'greeting', 'hero-name'],
      preferredAction: 'select',
      speed: [1.05, 1.45],
    },
    {
      id: 'reviewer',
      name: 'Reviewer',
      color: '#fda4af',
      mobile: false,
      targets: ['hero-meta', 'stats', 'role'],
      preferredAction: 'highlight',
      speed: [1.15, 1.6],
    },
    {
      id: 'engineer',
      name: 'Engineer',
      color: '#7dd3fc',
      mobile: false,
      targets: ['role', 'hero-name', 'portrait'],
      preferredAction: 'box',
      speed: [0.95, 1.4],
    },
  ],

  /**
   * Short non-destructive technical labels rotated by `typeText()` in Phase 4.
   */
  techLabels: [
    'API // 200 OK',
    'BUILD // GREEN',
    'SCHEMA // SYNCED',
    'LATENCY // 12MS',
    'QUEUE // HEALTHY',
    'CHANNEL // OPEN',
  ],

  meta: {
    phase: 10,
    phaseLabel: 'PRODUCTION // READY',
    copyrightYear: 2026,
  },
};
