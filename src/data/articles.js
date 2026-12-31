/**
 * Phase 24 — Engineering Notes & Technical Writing Store.
 *
 * Publishing workflow:
 *   - Keep unfinished entries as `status: 'draft'`.
 *   - Flip an entry to `status: 'published'` ONLY after writing the real content.
 *   - While zero entries are published, the public `#notes` section remains hidden
 *     so no fabricated articles or nonfunctional "Read Article" links ever appear.
 *
 * Supported structured content blocks inside `blocks`:
 *   - { type: 'heading', level: 2 | 3, text: string }
 *   - { type: 'paragraph', text: string }
 *   - { type: 'list', items: string[] }
 *   - { type: 'code', lang: 'js' | 'python' | 'sql' | 'bash', caption?: string, code: string }
 *   - { type: 'diagram', caption?: string, nodes: string[] }  // clean left-to-right flow diagram
 */

export const engineeringArticles = [
  {
    slug: 'parakh-ai-beyond-fraud-detection',
    title: 'Beyond Fraud Detection: Investigating Reliability in Adaptive Fraud Systems',
    category: 'Case Study · LinkedIn',
    status: 'published',
    readTimeLabel: 'LinkedIn Pulse',
    externalUrl:
      'https://www.linkedin.com/pulse/beyond-fraud-detection-investigating-reliability-adaptive-randive-adyhf/',
    summary:
      'Case study write-up for PARAKH AI exploring delayed feedback, time-ordered transaction replay, review budget modelling, and drift analysis.',
    coverImage: '/projects/parakh-ai-logo.webp',
    coverFit: 'contain',
    blocks: [],
  },
  {
    slug: 'connecting-industrial-microscope-to-web-app',
    title: 'Connecting an Industrial Microscope to a Web App',
    category: 'Backend & Hardware',
    status: 'draft',
    summary:
      'Notes on capturing frames from an industrial microscope camera into a Flask backend and streaming results to a browser UI.',
    coverImage: '/projects/nodiq-x.webp',
    coverFit: 'cover',
    blocks: [
      { type: 'heading', level: 2, text: 'Outline (Draft)' },
      {
        type: 'list',
        items: [
          'Camera capture interface & frame format considerations',
          'Handling frame ingestion cleanly inside a Flask endpoint',
          'Returning structured JSON results and previews to React',
        ],
      },
      {
        type: 'diagram',
        caption: 'Planned flow diagram — update with real implementation details before publishing',
        nodes: ['Microscope Camera', 'Python Capture', 'Flask API', 'React UI'],
      },
    ],
  },
  {
    slug: 'building-computer-vision-pipeline-with-opencv',
    title: 'Building a Computer Vision Pipeline with OpenCV',
    category: 'Computer Vision',
    status: 'draft',
    summary:
      'Step-by-step write-up covering preprocessing, segmentation, and standards-based nodularity calculations in NODIQ-X.',
    coverImage: '/projects/nodiq-x.webp',
    coverFit: 'cover',
    blocks: [
      { type: 'heading', level: 2, text: 'Outline (Draft)' },
      {
        type: 'list',
        items: [
          'Grayscale conversion, denoising, and thresholding choices',
          'Contour extraction and shape metrics with NumPy & OpenCV',
          'Applying ISO 945-4 and JIS G 5502 calculation steps',
        ],
      },
      {
        type: 'diagram',
        caption: 'Planned pipeline stages',
        nodes: ['Input Frame', 'Preprocess', 'Segmentation', 'Standards Calc', 'Report'],
      },
    ],
  },
  {
    slug: 'designing-authentication-for-securevault',
    title: 'Designing Authentication for SecureVault',
    category: 'Security & IoT',
    status: 'draft',
    summary:
      'Exploring controlled media access, ESP32/RFID workflows, and digital audit logging for forensic evidence protection.',
    coverImage: '/projects/securevault.webp',
    coverFit: 'cover',
    blocks: [
      { type: 'heading', level: 2, text: 'Outline (Draft)' },
      {
        type: 'list',
        items: [
          'Mapping physical RFID access events to Node.js backend checks',
          'Recording immutable audit logs for chain-of-custody tracking',
          'Separating microcontroller state from web dashboard views',
        ],
      },
      {
        type: 'diagram',
        caption: 'Planned access & logging flow',
        nodes: ['RFID Scan', 'ESP32 Check', 'Node.js API', 'Audit Log'],
      },
    ],
  },
  {
    slug: 'lessons-from-national-hackathons',
    title: 'Lessons from National Hackathons',
    category: 'Engineering Notes',
    status: 'draft',
    summary:
      'Practical takeaways on scoping under time pressure, splitting backend and frontend work, and demoing working software.',
    coverImage: '/images/gallery/aayodhyam-stage.webp',
    coverFit: 'cover',
    blocks: [
      { type: 'heading', level: 2, text: 'Outline (Draft)' },
      {
        type: 'list',
        items: [
          'Scoping an end-to-end working vertical slice early',
          'Keeping backend APIs simple, documented, and testable',
          'Debugging hardware and integrations before demo time',
        ],
      },
    ],
  },
];

/**
 * Returns strictly published articles ready for public display.
 */
export function getPublishedArticles(articles = engineeringArticles) {
  return articles.filter(
    (entry) =>
      entry &&
      entry.status === 'published' &&
      (Boolean(entry.externalUrl) || (Array.isArray(entry.blocks) && entry.blocks.length > 0))
  );
}

/**
 * Curated Study Notes & Reference PDF Library.
 * Attribution note: Third-party creator handles printed on PDFs are preserved
 * verbatim; these are saved study/reference resources, distinct from Atharva's
 * own authored Engineering Notes & Case Studies above.
 */
export const studyNotes = [
  {
    id: 'backend-engineering-basics',
    title: 'Backend Engineering Basics',
    category: 'Study Bundle · 9 PDFs',
    metaLabel: '128 pp · 0.8 MB',
    credit: 'Reference Study Guides',
    summary:
      'Nine concise backend revision guides covering HTTP, routing, request lifecycle, REST API design, validation, serialization, auth, and database modeling.',
    coverImage: '/notes/covers/backend-basics.webp',
    coverAlt: 'Backend Request Lifecycle study guide preview',
    zipUrl: '/notes/backend-lecture-notes.zip',
    zipName: 'Backend_Lecture_Notes.zip',
    files: [
      {
        title: 'Backend Request Lifecycle',
        meta: '11 pp · 88 KB',
        url: '/notes/backend/Backend_Request_Lifecycle_Notes.pdf',
      },
      {
        title: 'HTTP Interview Notes',
        meta: '25 pp · 111 KB',
        url: '/notes/backend/HTTP_Interview_Notes.pdf',
      },
      {
        title: 'Backend Routing Interview Notes',
        meta: '10 pp · 21 KB',
        url: '/notes/backend/Backend_Routing_Interview_Notes.pdf',
      },
      {
        title: 'REST API Design — Part 1',
        meta: '11 pp · 26 KB',
        url: '/notes/backend/REST_API_Design_Notes.pdf',
      },
      {
        title: 'REST API Design — Part 2',
        meta: '9 pp · 38 KB',
        url: '/notes/backend/REST_API_Design_Notes_Part2.pdf',
      },
      {
        title: 'Validation & Transformation',
        meta: '19 pp · 119 KB',
        url: '/notes/backend/Validation_Transformation_Notes.pdf',
      },
      {
        title: 'Serialization & Deserialization',
        meta: '13 pp · 108 KB',
        url: '/notes/backend/Serialization_Deserialization_Notes.pdf',
      },
      {
        title: 'Authentication & Authorization',
        meta: '19 pp · 100 KB',
        url: '/notes/backend/Authentication_Authorization_Notes.pdf',
      },
      {
        title: 'Database Modeling, Migrations & SQL',
        meta: '11 pp · 204 KB',
        url: '/notes/backend/Database_Modeling_Notes_2up.pdf',
      },
    ],
  },
  {
    id: 'git-and-github-notes',
    title: 'Complete Git & GitHub Notes',
    category: 'Handwritten PDF',
    metaLabel: '16 pp · 4.8 MB',
    credit: 'Credit: @coding.artist',
    summary:
      'Beginner-to-advanced visual cheatsheet covering core Git commands, staging workflow, branching, remotes, undo commands, stash, tags, and PR collaboration.',
    coverImage: '/notes/covers/git-github.webp',
    coverAlt: 'Complete Git and GitHub Notes cover page by @coding.artist',
    pdfUrl: '/notes/git-and-github-notes.pdf',
    pdfName: 'Complete_Git_and_GitHub_Notes.pdf',
  },
  {
    id: 'javascript-deep-dive-notes',
    title: 'JavaScript Deep Dive — 50 Concepts',
    category: 'Handwritten PDF',
    metaLabel: '15 pp · 4.6 MB',
    credit: 'Saved Reference PDF',
    summary:
      'Structured quick-reference covering JS runtime, var/let/const, primitive vs reference types, dynamic typing, destructuring, spread/rest, map/filter/reduce, and more.',
    coverImage: '/notes/covers/javascript.webp',
    coverAlt: 'JavaScript Deep Dive 50 Concepts study notes preview',
    pdfUrl: '/notes/javascript-deep-dive-notes.pdf',
    pdfName: 'JavaScript_Deep_Dive_50_Concepts.pdf',
  },
  {
    id: 'docker-interview-notes',
    title: 'Docker Interview & Practical Notes',
    category: 'Handwritten PDF',
    metaLabel: '16 pp · 4.1 MB',
    credit: 'Credit: @codewithanush',
    summary:
      'Practical container guide covering Docker architecture, images, Dockerfile, volumes, networking, Compose, security, CI/CD, production debugging, and interview Q&A.',
    coverImage: '/notes/covers/docker.webp',
    coverAlt: 'Docker Interview and Practical Notes cover page by @codewithanush',
    pdfUrl: '/notes/docker-interview-notes.pdf',
    pdfName: 'Docker_Interview_Practical_Notes.pdf',
  },
];
