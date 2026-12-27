import { useState } from 'react';
import Accordion from '@mui/material/Accordion';
import AccordionDetails from '@mui/material/AccordionDetails';
import AccordionSummary from '@mui/material/AccordionSummary';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Card from '@mui/material/Card';
import Chip from '@mui/material/Chip';
import Container from '@mui/material/Container';
import Divider from '@mui/material/Divider';
import Grid from '@mui/material/Grid2';
import IconButton from '@mui/material/IconButton';
import Modal from '@mui/material/Modal';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import CloseIcon from '@mui/icons-material/Close';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import OpenInNewIcon from '@mui/icons-material/OpenInNew';
import SchoolIcon from '@mui/icons-material/School';
import VerifiedIcon from '@mui/icons-material/Verified';
import Scrollbar from '@/components/scrollbar';
import SectionTitle from '@/components/section-title';
// CUSTOM COMPONENTS
import { H2, H6, Paragraph } from '@/components/typography';

const PROJECTS = [
  {
    id: 1,
    featured: true,
    badge: 'Flagship · Enterprise',
    organization: 'University of Rawalpindi (UOR)',
    role: 'AI Automation Engineer (Solo End-to-End Owner)',
    title: 'UOR Enterprise LMS, Legacy ERP Integration & Academic Automation',
    description:
      'Architected, built, and deployed a containerized Moodle 4.5 LTS platform bridged to a legacy Oracle 10g/11g ERP—automating ODL xAPI attendance, IAM/SSO, HEC 75% compliance, QEC evaluations, and GitOps CI/CD.',
    technologies: [
      'Python 3',
      'Moodle 4.5 LTS',
      'Oracle 10g/11g (Thick Mode)',
      'Docker & Docker Compose',
      'PHP 8.3',
      'PostgreSQL 16',
      'Redis 7',
      'Nginx',
      'Linux VM Administration',
      'GitHub Actions (Self-Hosted GitOps)',
      'H5P / xAPI Telemetry',
      'Google Workspace OAuth 2.0',
      'TCPDF',
      'Bash',
      'SCSS',
      'JavaScript',
      'Mustache'
    ],
    image: '/static/projects/uor-lms.png',
    imagePosition: 'top left',
    liveLink: 'https://moodle.uor.edu.pk',
    liveLinkLabel: 'Live LMS Portal',
    detailedDescription:
      'As an AI Automation Engineer (Solo End-to-End Owner) at the University of Rawalpindi (UOR), I architected, developed, and deployed a containerized Enterprise Learning Management System (Moodle 4.5 LTS) and automated the university’s core academic, administrative, and operational workflows from end to end—eliminating manual administrative bottlenecks across enrollment, ODL attendance, quality assurance, course operations, and software delivery.',
    metrics: [
      { value: '57,000+', label: 'Production LOC' },
      { value: '190+', label: 'Commits (~3 Months)' },
      { value: '100% Solo', label: 'End-to-End Ownership' },
      { value: '2 Linux VMs', label: 'Staging & Prod GitOps' }
    ],
    architecture: {
      title: 'Core Architectural Challenge: Legacy Monolith ↔ Modern Container Stack',
      challenge:
        'Institutional data resided in a legacy monolithic Oracle 10g/11g ERP, while modern digital learning required a resilient, high-throughput LMS stack (Moodle 4.5 LTS, PHP 8.3-FPM, PostgreSQL 16, Redis 7, Nginx).',
      solution:
        'Engineered a tightly integrated yet architecturally decoupled Python automation layer (Oracle Instant Client / Thick Mode) with self-healing sync pipelines, preflight smoke tests, concurrency locking, anomaly guardrails, and automated reconciliation—propagating schedule shifts, repeaters, and late enrollments automatically without destabilizing the legacy database.'
    },
    systemsTitle: 'Flagship Automation Systems Delivered',
    systems: [
      {
        title: '1. Automated Activity-Based Attendance System (ODL Courses)',
        subtitle: 'Telemetry-driven attendance engine replacing manual roll-call for Open & Distance Learning',
        highlights: [
          'xAPI & Activity Verification: Enforces H5P interactive video xAPI full-completion, configurable minimum watch percentages, end-of-video comprehension checks, and quiz/assignment quality gates.',
          'Anti-Clustering & Policy Automation: Validates engagement spacing to prevent last-minute bulk clicking, backed by institutional presets and a 2-step policy wizard.',
          'Zero-Touch Cutoff Snapshots: Scheduled cron engine evaluates readiness, locks attendance at cutoff windows, and publishes live student progress banners, timeline events, and notifications.'
        ]
      },
      {
        title: '2. Legacy Oracle ERP ↔ LMS Sync & Identity Lifecycle (IAM)',
        subtitle: 'Continuous academic provisioning and authoritative Google Workspace SSO governance',
        highlights: [
          'Zero-Touch Academic Provisioning: Automatically builds academic category hierarchies, separates Theory/Lab course shells, enforces teacher-first gating, reconciles enrollments/de-enrollments, syncs portraits, and archives concluded semesters.',
          'Automated IAM & SSO Governance: Integrated Google Workspace OAuth 2.0 SSO with authoritative ERP identity reconciliation, automatic profile-field locking, identity lifecycle enforcement, and a quarantine approval queue for non-ERP accounts.'
        ]
      },
      {
        title: '3. Real-Time Attendance Bridge, HEC Compliance & Maker-Checker Governance',
        subtitle: 'Live timetable/attendance sync with strict approval controls and compliance analytics',
        highlights: [
          'Automated Compliance Tracking: Real-time bridge syncing legacy ERP timetables and attendance slots into interactive student/faculty portals, computing 3-tier HEC 75% attendance thresholds and live recoverability metrics.',
          'Maker-Checker Governance: Structured approval workflow for make-up classes, past-date unlocks, and attendance corrections—complete with pre-flight date validation, department coordinator routing, audit trails, and a misuse monitor.'
        ]
      },
      {
        title: '4. Automated Master Course Merging & Section Operations',
        subtitle: 'Unified cross-listed course management with safe audit locks and rollbacks',
        highlights: [
          'Automates merging of cross-listed course sections into unified Master Courses with read-only archiving of feeder shells.',
          'Includes standardized Section A–Z cohort builders, QEC audit locks, content-aware unmerging, and snapshot rollbacks.'
        ]
      },
      {
        title: '5. Double-Blind Quality Assurance (QEC) Evaluation & PDF Reporting Suite',
        subtitle: 'End-to-end automated institutional evaluation, compliance lockdown, and dossier generation',
        highlights: [
          'Built from scratch with dynamic ERP-driven audience targeting, automated campaign scheduling, zero-bypass student compliance lockdown with auto-unlock upon completion, and cross-listed report merging.',
          'Automated multi-dimensional scoring, 6-tier performance band classification, Excel exports, and server-side A4 institutional letterhead PDF dossier generation (TCPDF).'
        ]
      },
      {
        title: '6. Automated DevOps, Zero-SSH GitOps CI/CD & Linux VM Operations',
        subtitle: 'Production-grade 12-factor Docker Compose operations across isolated Staging & Production VMs',
        highlights: [
          'Zero-SSH GitOps Pipelines: Self-hosted GitHub Actions CD (develop → Staging, protected PRs to main → Production) that toggle branded maintenance pages, apply DB migrations, seed offline H5P libraries and Redis MUC mappings, reload PHP-FPM OPcache, purge caches, and verify live HTTP health.',
          'Automated Rehydration & DR: Scheduled backup/restore pipelines, automated SSL/TLS certificate renewal, and PII-sanitized Production-to-Staging rehydration for realistic testing.'
        ]
      }
    ],
    training: {
      badge: 'Official University Feature · 17 Dec 2026',
      title: 'Faculty Training on AI-Integrated Academic Workflows & Moodle Management',
      summary:
        'Conducted an official hands-on training session for UOR faculty covering the Real-Time ERP Attendance Dashboard, Combined Courses & New Course Cards, and Section & Group-Based Management—driving university-wide adoption.',
      url: 'https://uor.edu.pk/news-event/university-of-rawalpindi-conducts-training-on-ai-integrated-academic-workflows-and-moodle-management'
    }
  },
  {
    id: 2,
    badge: 'Enterprise · Telephony Automation',
    organization: 'University of Rawalpindi (UOR)',
    role: 'AI Automation Engineer (Office of AI Transformation & Governance)',
    title: 'UOR Automated Outbound Calling Campaign System',
    description:
      'High-throughput Asterisk ARI outbound calling and lead-qualification platform automating 90,000+ prospect calls with 5-channel concurrency, 10-DID rotation, circuit-breaker safeguards, and sub-second WebSocket telemetry.',
    technologies: [
      'FastAPI',
      'Python',
      'Asterisk ARI',
      'PJSIP',
      'PostgreSQL',
      'WebSockets',
      'Redis',
      'Celery',
      'FFmpeg',
      'Google Sheets API'
    ],
    image: '/static/projects/uor-calling.png',
    imagePosition: 'top center',
    detailedDescription:
      'Engineered an enterprise automated outbound calling and admissions outreach platform for the University of Rawalpindi (UOR)—combining FastAPI, Asterisk ARI/PJSIP, Celery, Redis, and real-time WebSocket telemetry to qualify 90,000+ prospects automatically while preventing carrier throttling and concurrency race conditions.',
    metrics: [
      { value: '90,000+', label: 'Prospects Automated' },
      { value: '5 Channels', label: 'Zero-Collision Concurrency' },
      { value: '10-DID', label: 'Rotational Caller IDs' },
      { value: 'Sub-Second', label: 'WebSocket Telemetry' }
    ],
    architecture: {
      title: 'Real-Time Telephony Architecture: Asterisk ARI + Async FastAPI',
      challenge:
        'High-volume automated university outreach suffered from asynchronous DTMF race conditions under multi-channel dialing, carrier rate-limiting/spam flagging, and laggy HTTP-polled monitoring.',
      solution:
        'Engineered an in-process ActiveChannelRegistry and DTMF hangup guard over Asterisk ARI/PJSIP, paired with 10-DID rotational caller IDs, an auto-pausing circuit breaker, Celery/Redis queues, and sub-second WebSocket telemetry.'
    },
    systemsTitle: 'Key Modules & Engineering Highlights',
    systems: [
      {
        title: '1. Multi-Channel Asterisk ARI Dialer & Zero-Collision DTMF Engine',
        subtitle: 'Safe 5-channel concurrent calling with race-condition elimination',
        highlights: [
          'Scaled outbound call throughput to 5 concurrent PJSIP channels with zero data collisions by engineering an ActiveChannelRegistry to resolve asynchronous DTMF race conditions.',
          'Implemented an in-memory DTMF guard in the Asterisk hangup listener so quick caller hangups after pressing "1" are reliably captured as qualified leads.'
        ]
      },
      {
        title: '2. 10-DID Rotational Caller ID & Auto-Pausing Circuit Breaker',
        subtitle: 'Carrier-safe dialing reliability across thousands of calls',
        highlights: [
          'Eliminated carrier rate-limiting and spam-flagging across thousands of outbound calls via 10-DID rotational caller ID scheduling.',
          'Built an auto-pausing circuit breaker with real-time alert banners, countdown timers, and manual override controls alongside targeted no-answer re-iteration.'
        ]
      },
      {
        title: '3. 90,000+ Prospect Lead Funnel & Sub-Second WebSocket Dashboard',
        subtitle: 'Automated CRM sync and live campaign monitoring',
        highlights: [
          'Automated the lead qualification funnel for 90,000+ prospects by capturing real-time Asterisk DTMF events and syncing interested leads instantly via the Google Sheets API.',
          'Reduced dashboard telemetry latency to sub-second updates by migrating from HTTP polling to WebSocket streams for live call monitoring, shift control, and billing analytics.'
        ]
      }
    ],
    githubLink: 'https://drive.google.com/drive/folders/1vMvr-2Zne-Y3UeY9lIolPst5Swi9TDuW?usp=sharing'
  },
  {
    id: 3,
    badge: 'Healthcare AI · Voice',
    organization: 'MindMeta (UK)',
    role: 'Full-Stack & AI Engineer',
    title: 'MindMeta - AI-Powered Cognitive Care Assistant',
    description:
      'Multi-tenant healthcare platform featuring real-time empathetic voice conversations (Hume AI & ElevenLabs), Care Home / Super Admin / Family portals, and memory-personalized dementia care.',
    technologies: [
      'React.js',
      'TypeScript',
      'Vite',
      'Material-UI',
      'FastAPI',
      'Python',
      'PostgreSQL',
      'SQLAlchemy',
      'Redis',
      'Hume AI',
      'ElevenLabs',
      'OpenAI GPT',
      'Deepgram SDK',
      'Azure Speech',
      'WebSocket / Socket.IO',
      'JWT & RBAC',
      'Docker',
      'AWS S3'
    ],
    image: '/static/projects/mindmeta.png',
    detailedDescription:
      'A multi-tenant AI-powered healthcare platform built to provide empathetic cognitive care and companionship for dementia patients through low-latency voice conversations—spanning dedicated Care Home, Super Admin, and Family portals backed by FastAPI, PostgreSQL, Redis, and AWS S3.',
    metrics: [
      { value: 'Real-Time', label: 'Empathetic Voice AI' },
      { value: 'Multi-Role', label: 'Care Home · Admin · Family' },
      { value: 'Hume + 11Labs', label: 'Voice & Speech Pipeline' },
      { value: 'Docker + AWS', label: 'S3 Cloud Deployment' }
    ],
    architecture: {
      title: 'System Architecture: Multi-Tenant Voice AI & Clinical Care Platform',
      challenge:
        'Delivering natural, emotionally responsive voice conversations with speech interruption for cognitive-care patients while coordinating care homes, families, billing, and personalized memory profiles.',
      solution:
        'Led React/TypeScript + Material-UI frontend engineering and integrated a Python FastAPI backend streaming real-time WebSocket audio across Hume AI, ElevenLabs, OpenAI GPT, and Deepgram, backed by PostgreSQL, Redis, Docker, and AWS S3.'
    },
    systemsTitle: 'Key Modules & Engineering Highlights',
    systems: [
      {
        title: '1. Real-Time Empathetic Voice Calling (Hume AI & ElevenLabs)',
        subtitle: 'Accessible patient call interface with live visualizers and interruption handling',
        highlights: [
          'Implemented real-time voice calling over WebSockets using Hume AI and ElevenLabs with live audio visualizers, speech interruption, and automated call dispatch.',
          'Integrated OpenAI GPT, Deepgram SDK, and Azure Speech for personalized medical summaries and conversation takeaways.'
        ]
      },
      {
        title: '2. Multi-Tenant Care Home, Super Admin & Family Portals',
        subtitle: 'Role-specific workflows personalizing dementia care conversations',
        highlights: [
          'Built dedicated Care Home portals for patient/schedule management and Super Admin consoles for care home onboarding, access tiers, and billing.',
          'Developed the family-facing portal to update patient memories, life histories, and photos in AWS S3 to personalize future AI companion conversations.'
        ]
      },
      {
        title: '3. Backend API, Security & Cloud Infrastructure',
        subtitle: 'Scalable FastAPI services with strict access controls',
        highlights: [
          'Developed modular Python/FastAPI REST & WebSocket APIs with PostgreSQL, SQLAlchemy ORM, Alembic migrations, and Redis session caching.',
          'Enforced JWT authentication, role-based access control (RBAC), and containerized deployment via Docker.'
        ]
      }
    ],
    githubLink: 'https://drive.google.com/drive/folders/1e-B-1Xp4CeNBZwHB8x_CxEy21ap3mo_b?usp=sharing',
    liveLink: 'https://mindmeta.co.uk'
  },
  {
    id: 4,
    badge: 'Computer Vision · OCR',
    organization: 'Final Year Project',
    role: 'Full-Stack Developer',
    title: 'Readorama - Video Text Extraction Platform',
    description:
      'Full-stack web application that extracts searchable text from video frames using OCR and FFmpeg frame pipelines, complete with user authentication and frame-mapped results.',
    technologies: [
      'React.js',
      'Vite',
      'React Router',
      'Node.js',
      'Express.js',
      'MongoDB',
      'Mongoose',
      'Tesseract.js',
      'FFmpeg',
      'Sharp',
      'Multer',
      'JWT Authentication',
      'bcryptjs'
    ],
    image: '/static/projects/Readorama.jpeg',
    detailedDescription:
      'A full-stack Optical Character Recognition (OCR) platform engineered to automatically extract, map, and visualize text appearing across video frames—combining automated FFmpeg frame extraction, Sharp image preprocessing, and Tesseract.js recognition inside a secure MERN application.',
    metrics: [
      { value: 'Video → Text', label: 'Automated OCR Pipeline' },
      { value: 'FFmpeg + Sharp', label: 'Frame Preprocessing' },
      { value: 'MERN Stack', label: 'React + Express + MongoDB' },
      { value: 'JWT + RBAC', label: 'Secure User Accounts' }
    ],
    architecture: {
      title: 'Processing Pipeline: Video Ingestion → Frame Extraction → OCR',
      challenge:
        'Extracting accurate text from large uploaded videos without overwhelming server memory or returning noisy, duplicate OCR output.',
      solution:
        'Built an MVC Express.js backend with Multer streaming uploads, FFmpeg intelligent frame extraction, Sharp image enhancement, and Tesseract.js OCR—persisting frame-mapped text results in MongoDB for instant review.'
    },
    systemsTitle: 'Key Modules & Engineering Highlights',
    systems: [
      {
        title: '1. Video Upload & Intelligent Frame Extraction',
        subtitle: 'Large-file ingestion and frame sampling with FFmpeg & Sharp',
        highlights: [
          'Implemented robust video upload handling with Multer and request validation for large media files.',
          'Used fluent-ffmpeg to extract key video frames and Sharp to preprocess frames for higher OCR recognition accuracy.'
        ]
      },
      {
        title: '2. OCR Engine & Frame-Mapped Result Visualization',
        subtitle: 'Tesseract.js text recognition with real-time frontend feedback',
        highlights: [
          'Integrated Tesseract.js to extract text across sampled frames and map recognized text back to corresponding video frames.',
          'Built a responsive React + Vite interface displaying processing status and structured, searchable extraction outputs.'
        ]
      },
      {
        title: '3. Authentication & Scalable REST Architecture',
        subtitle: 'Modular Node.js/Express backend with MongoDB persistence',
        highlights: [
          'Designed RESTful MVC routes with JWT authentication, bcryptjs password hashing, and role-based access control.',
          'Modeled user accounts and extraction history cleanly in MongoDB using Mongoose ODM.'
        ]
      }
    ],
    githubLink: 'https://drive.google.com/drive/folders/1t4qKyVHTZbjHFtD9ua8eIXJ2B9Y4Vylh?usp=sharing'
  },
  {
    id: 5,
    badge: 'Cloud AI · Azure',
    organization: 'Automotive Warranty MVP',
    role: 'AI & Frontend Engineer',
    title: 'Garby - Azure Warranty Claims Processing MVP',
    description:
      'Intelligent warranty claims automation platform featuring Azure Document Intelligence extraction, natural-language RAG queries, VIN/RO lookup, and Azure Data Lake ingestion.',
    technologies: [
      'Azure AI Document Intelligence',
      'Azure Blob Storage',
      'Azure Data Lake',
      'RAG / NLP',
      'JavaScript (ES6+)',
      'HTML5 & CSS3',
      'REST APIs',
      'PDF / OCR Processing',
      'CSV Export',
      'WCAG Accessibility'
    ],
    image: '/static/projects/Garby.png',
    detailedDescription:
      'An intelligent document processing and warranty claims automation web application powered by Microsoft Azure AI services—automating PDF field extraction, confidence validation, Bronze-layer Data Lake ingestion, and natural-language RAG search across processed claims.',
    metrics: [
      { value: 'Azure AI', label: 'Document Intelligence' },
      { value: 'RAG Search', label: 'Natural Language Queries' },
      { value: 'Data Lake', label: 'Bronze Layer Ingestion' },
      { value: 'Batch OCR', label: 'Confidence & Alerts' }
    ],
    architecture: {
      title: 'Cloud Document Workflow: Ingestion → AI Extraction → RAG Querying',
      challenge:
        'Manual review of automotive warranty PDFs, repair orders, and labor/parts breakdowns is slow, error-prone, and difficult to audit across batches.',
      solution:
        'Integrated Azure AI Document Intelligence with confidence scoring, automated Azure Data Lake Bronze-layer ingestion, missing-field email alerts, and a RAG query layer supporting VIN and repair-order filtering.'
    },
    systemsTitle: 'Key Modules & Engineering Highlights',
    systems: [
      {
        title: '1. AI Document Extraction & Confidence Validation',
        subtitle: 'Automated batch PDF processing with Azure Document Intelligence',
        highlights: [
          'Built drag-and-drop batch document upload with real-time progress tracking and live API status monitoring.',
          'Extracted structured warranty fields with confidence scoring, missing-field detection, email alerts, and formatted CSV exports.'
        ]
      },
      {
        title: '2. Natural-Language RAG Query & Labor Lookup',
        subtitle: 'Fast semantic search and repair-order inspection',
        highlights: [
          'Created a RAG query interface enabling natural-language searches across processed claims with VIN and repair-order (RO) filtering.',
          'Implemented real-time labor details lookup displaying parts and cost breakdowns with complete audit trails.'
        ]
      },
      {
        title: '3. Azure Storage Pipeline & Responsive SPA',
        subtitle: 'Cloud-native persistence and accessible frontend engineering',
        highlights: [
          'Automated Bronze-layer ingestion into Azure Data Lake alongside Azure Blob Storage management.',
          'Engineered a lightweight, mobile-first single-page application with semantic HTML, WCAG accessibility, local caching, and debounced queries.'
        ]
      }
    ],
    githubLink: 'https://drive.google.com/drive/folders/1Xhbl-WIt7TfprbPXHuRkaME6q6MM0Ccx?usp=sharing'
  },
  {
    id: 6,
    badge: 'Desktop ERP · FinTech',
    organization: 'SME Business Suite',
    role: 'Full-Stack & Desktop Engineer',
    title: 'Friends Ledger - Complete Business Management System',
    description:
      'Offline-first Electron desktop ERP for SMEs featuring COGS & multi-investor profit-split accounting, pessimistic row-level DB locks, barcode/IMEI inventory, and raw ESC/POS RTL Urdu receipt printing.',
    technologies: [
      'Electron',
      'React.js',
      'Vite',
      'Material-UI',
      'React Query',
      'FastAPI',
      'Python',
      'PostgreSQL (Neon)',
      'SQLAlchemy',
      'Alembic',
      'ESC/POS Spooler',
      'jsPDF',
      'ZXing Barcode/IMEI',
      'JWT & RBAC',
      'PyInstaller'
    ],
    image: '/static/projects/FriendsLedger.jpeg',
    detailedDescription:
      'An offline-first cross-platform desktop ERP and multi-investor accounting system engineered for SMEs—delivering 100% ledger accuracy via an automated COGS and investor profit-split engine, pessimistic row-level database locks under concurrent checkout, and raw ESC/POS RTL Urdu thermal printing.',
    metrics: [
      { value: '100% Ledger', label: 'COGS & Profit-Split Engine' },
      { value: 'Row-Level', label: 'Pessimistic DB Locks' },
      { value: 'ESC/POS RTL', label: 'Raw Urdu Thermal Printing' },
      { value: 'Offline-First', label: 'Electron + PyInstaller' }
    ],
    architecture: {
      title: 'Offline-First Desktop ERP & Accounting Architecture',
      challenge:
        'Retail trading SMEs needed zero-drift financial accounting under concurrent checkouts, complex multi-investor COGS profit splits, and instant RTL Urdu thermal receipts in an offline-capable desktop app.',
      solution:
        'Bundled FastAPI + React/Material-UI via PyInstaller and Electron backed by PostgreSQL/SQLAlchemy with pessimistic row-level database locks, ZXing barcode/IMEI scanning, and raw ESC/POS raster spooler streams.'
    },
    systemsTitle: 'Key Modules & Engineering Highlights',
    systems: [
      {
        title: '1. Automated COGS, Multi-Investor Profit Splits & Row-Level Locks',
        subtitle: 'Guaranteed 100% ledger accuracy under concurrent retail checkout',
        highlights: [
          'Guaranteed 100% ledger accuracy by engineering an automated Cost of Goods Sold (COGS) and multi-investor profit-split engine.',
          'Eliminated balance drift under concurrent checkouts by enforcing pessimistic row-level database locks, alongside full P&L, Cash Flow, and Balance Sheet reports.'
        ]
      },
      {
        title: '2. Raw ESC/POS RTL Urdu Receipt Printing & Offline Packaging',
        subtitle: 'Low-latency thermal printing and portable desktop deployment',
        highlights: [
          'Cut receipt print latency by compiling RTL Urdu raster layouts directly into raw ESC/POS spooler streams.',
          'Engineered an offline-first desktop ERP by bundling FastAPI and React via PyInstaller and Electron Builder, secured with JWT and RBAC.'
        ]
      },
      {
        title: '3. Barcode / IMEI Inventory & Refund Reversals',
        subtitle: 'Accurate stock tracking with webcam & scanner integration',
        highlights: [
          'Built real-time inventory management with barcode and IMEI scanning powered by ZXing and React Webcam.',
          'Implemented partial-payment tracking and refund processing with automatic inventory reversal and audit trails.'
        ]
      }
    ],
    githubLink: 'https://drive.google.com/drive/folders/1L1Fn0rIr4jpNOWmxx9YqBHEts9-2Yz6H?usp=sharing'
  },
  {
    id: 7,
    badge: 'Retail SaaS · POS',
    organization: 'Retail Operations Suite',
    role: 'Full-Stack Engineer',
    title: 'PrimeFlow POS - Complete Point of Sale System',
    description:
      'Production-ready retail Point of Sale platform featuring real-time inventory control, multi-method checkout, customer credit/dues ledgers, Chart.js analytics, and branded PDF receipts.',
    technologies: [
      'React.js',
      'Vite',
      'Material-UI',
      'Zustand',
      'FastAPI',
      'Python',
      'MySQL',
      'SQLAlchemy',
      'Alembic',
      'Chart.js',
      'jsPDF',
      'Supabase',
      'JWT & RBAC',
      'Pytest'
    ],
    image: '/static/projects/PrimeFlowSS21.png',
    detailedDescription:
      'A production-ready Point of Sale and retail management system engineered to streamline checkout, inventory reconciliation, customer credit/dues tracking, returns with stock restoration, and executive sales analytics.',
    metrics: [
      { value: 'Real-Time', label: 'Stock & Order Sync' },
      { value: 'Multi-Pay', label: 'Credit · Dues · Returns' },
      { value: 'Chart.js', label: 'Sales Analytics Hub' },
      { value: 'Pytest', label: 'Tested FastAPI Backend' }
    ],
    architecture: {
      title: 'Transactional Retail POS Architecture',
      challenge:
        'Retail operations require atomic stock updates across sales, partial payments, advance credits, and order returns while giving managers real-time financial visibility.',
      solution:
        'Engineered a React + Zustand + Material-UI frontend backed by FastAPI, MySQL/SQLAlchemy, and Alembic migrations—complete with role-based Admin/Cashier workflows, Chart.js dashboards, and jsPDF receipt generation.'
    },
    systemsTitle: 'Key Modules & Engineering Highlights',
    systems: [
      {
        title: '1. Checkout, Multi-Payment & Order Returns Engine',
        subtitle: 'Atomic inventory updates with full transaction audit trails',
        highlights: [
          'Built fast POS order processing supporting multiple payment methods, partial payments, and automatic real-time stock deductions.',
          'Implemented an order return workflow with automatic inventory restoration and financial ledger corrections.'
        ]
      },
      {
        title: '2. Customer Credit, Dues & Branded PDF Reporting',
        subtitle: 'CRM-integrated customer ledgers and instant receipts',
        highlights: [
          'Created customer credit management supporting advance payment tracking, dues balances, and full transaction histories.',
          'Integrated jsPDF and html2canvas to generate branded receipts and downloadable customer history reports.'
        ]
      },
      {
        title: '3. Sales Analytics Dashboard & Tested Backend',
        subtitle: 'Role-based retail controls with automated test coverage',
        highlights: [
          'Built interactive sales analytics dashboards using Chart.js for revenue trends and operational insights.',
          'Secured Admin and Cashier roles with JWT/bcrypt RBAC and verified core FastAPI business logic with Pytest.'
        ]
      }
    ],
    githubLink: 'https://drive.google.com/drive/folders/10b-jBwSXGnkLvjuShygoFfM8Ark8nQ-K?usp=sharing'
  }
];

export default function ProjectsSection() {
  const [selectedProject, setSelectedProject] = useState(null);
  const [expandedSystem, setExpandedSystem] = useState(0);
  const [modalImageError, setModalImageError] = useState(false);

  const handleProjectClick = (project) => {
    setSelectedProject(project);
    setExpandedSystem(0);
    setModalImageError(false);
  };

  const handleCloseModal = () => {
    setSelectedProject(null);
  };

  const handleAccordionChange = (index) => (_, isExpanded) => {
    setExpandedSystem(isExpanded ? index : false);
  };

  return (
    <Container maxWidth="lg" sx={{ mt: { sm: 8, xs: 4 } }}>
      <SectionTitle centered title="Featured Projects" />
      <Grid container spacing={2}>
        <Grid size={{ lg: 5, xs: 12 }}>
          <Box maxWidth={450} position="sticky" top={0} pt={4}>
            <H2 fontSize={36}>Key Projects</H2>

            <Paragraph mt={2} fontSize={16} color="text.secondary">
              <strong>Project Access:</strong> Explore production portals, official publications, or
              click "View Project Proof" for screenshots and code samples. For private/enterprise
              walkthroughs, please book a demo through the contact section.
            </Paragraph>

            <Paragraph mt={2} fontSize={16} color="primary.main" sx={{ fontStyle: 'italic' }}>
              Click on any project card to view detailed information
            </Paragraph>
          </Box>
        </Grid>

        <Grid container spacing={3} size={{ lg: 7, xs: 12 }}>
          <Grid size={12}>
            <Stack spacing={3}>
              {PROJECTS.map((project) => (
                <ProjectCard
                  key={project.id}
                  project={project}
                  onClick={() => handleProjectClick(project)}
                />
              ))}
            </Stack>
          </Grid>
        </Grid>
      </Grid>

      {/* Project Detail Modal */}
      <Modal
        open={!!selectedProject}
        onClose={handleCloseModal}
        aria-labelledby="project-modal-title"
        aria-describedby="project-modal-description"
        slotProps={{
          backdrop: {
            sx: {
              backdropFilter: 'blur(4px)',
              bgcolor: 'rgba(15, 23, 42, 0.55)'
            }
          }
        }}
        sx={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          p: { xs: 1.5, sm: 2.5 }
        }}
      >
        <Box
          sx={{
            position: 'relative',
            display: 'flex',
            flexDirection: 'column',
            bgcolor: 'background.paper',
            borderRadius: 2.5,
            border: '1px solid',
            borderColor: 'divider',
            boxShadow: 24,
            maxWidth: 880,
            width: '100%',
            maxHeight: '88vh',
            overflow: 'hidden',
            outline: 'none'
          }}
        >
          {selectedProject && (
            <>
              {/* Sticky Top Header (always visible while scrolling) */}
              <Box
                sx={{
                  flexShrink: 0,
                  px: { xs: 2.5, sm: 3.5 },
                  py: 2.25,
                  borderBottom: '1px solid',
                  borderColor: 'divider',
                  bgcolor: 'background.paper',
                  display: 'flex',
                  alignItems: 'flex-start',
                  justifyContent: 'space-between',
                  gap: 2
                }}
              >
                <Box sx={{ minWidth: 0 }}>
                  {(selectedProject.badge || selectedProject.organization) && (
                    <Stack direction="row" spacing={1} flexWrap="wrap" useFlexGap mb={1}>
                      {selectedProject.badge && (
                        <Chip
                          icon={
                            selectedProject.featured ? (
                              <VerifiedIcon sx={{ fontSize: 15 }} />
                            ) : undefined
                          }
                          label={selectedProject.badge}
                          color="primary"
                          variant={selectedProject.featured ? 'filled' : 'outlined'}
                          size="small"
                          sx={{ height: 24, fontSize: 12, fontWeight: 600 }}
                        />
                      )}
                      {selectedProject.organization && (
                        <Chip
                          label={selectedProject.organization}
                          variant="outlined"
                          size="small"
                          sx={{ height: 24, fontSize: 12, fontWeight: 500 }}
                        />
                      )}
                    </Stack>
                  )}

                  <Typography
                    id="project-modal-title"
                    variant="h5"
                    component="h2"
                    sx={{
                      fontSize: { xs: '1.15rem', sm: '1.45rem' },
                      fontWeight: 700,
                      lineHeight: 1.3
                    }}
                  >
                    {selectedProject.title}
                  </Typography>

                  {selectedProject.role && (
                    <Typography
                      variant="body2"
                      color="primary.main"
                      fontWeight={600}
                      sx={{ mt: 0.5 }}
                    >
                      {selectedProject.role}
                    </Typography>
                  )}
                </Box>

                <IconButton
                  onClick={handleCloseModal}
                  aria-label="Close project details"
                  size="small"
                  sx={{
                    flexShrink: 0,
                    width: 36,
                    height: 36,
                    border: '1px solid',
                    borderColor: 'divider',
                    bgcolor: 'action.hover',
                    color: 'text.primary',
                    transition: 'all 0.2s ease',
                    '&:hover': {
                      bgcolor: 'action.selected',
                      borderColor: 'text.secondary'
                    }
                  }}
                >
                  <CloseIcon fontSize="small" />
                </IconButton>
              </Box>

              {/* Independently Scrollable Body with Custom Theme Scrollbar */}
              <Box
                sx={{
                  flex: 1,
                  minHeight: 0,
                  display: 'flex',
                  flexDirection: 'column',
                  overflow: 'hidden'
                }}
              >
                <Scrollbar sx={{ flex: 1, minHeight: 0, maxHeight: '100%' }}>
                  <Box sx={{ px: { xs: 2.5, sm: 3.5 }, py: 3 }}>
                    {/* Preview Screenshot */}
                    {selectedProject.image && !modalImageError && (
                      <Box
                        sx={{
                          mb: 3,
                          borderRadius: 2,
                          overflow: 'hidden',
                          border: '1px solid',
                          borderColor: 'divider',
                          bgcolor: 'action.hover'
                        }}
                      >
                        <Box
                          component="img"
                          src={selectedProject.image}
                          alt={selectedProject.title}
                          onError={() => setModalImageError(true)}
                          sx={{
                            width: '100%',
                            maxHeight: 320,
                            objectFit: 'cover',
                            objectPosition: selectedProject.imagePosition || 'center',
                            display: 'block'
                          }}
                        />
                      </Box>
                    )}

                    {/* Key Highlights / Metrics Strip */}
                    {selectedProject.metrics && (
                      <Grid container spacing={1.5} sx={{ mb: 3 }}>
                        {selectedProject.metrics.map((metric, idx) => (
                          <Grid
                            key={idx}
                            size={{
                              xs: 6,
                              sm: selectedProject.metrics.length === 3 ? 4 : 3
                            }}
                          >
                            <Box
                              sx={{
                                p: 1.75,
                                borderRadius: 1.5,
                                border: '1px solid',
                                borderColor: 'divider',
                                bgcolor: 'action.hover',
                                textAlign: 'center',
                                height: '100%'
                              }}
                            >
                              <Typography
                                variant="h6"
                                color="primary.main"
                                fontWeight={700}
                                fontSize={17}
                              >
                                {metric.value}
                              </Typography>
                              <Typography variant="caption" color="text.secondary" fontWeight={500}>
                                {metric.label}
                              </Typography>
                            </Box>
                          </Grid>
                        ))}
                      </Grid>
                    )}

                    {/* Executive Summary */}
                    <Typography
                      id="project-modal-description"
                      variant="body1"
                      paragraph
                      sx={{ lineHeight: 1.7 }}
                    >
                      {selectedProject.detailedDescription}
                    </Typography>

                    {/* Architecture & Engineering Approach */}
                    {selectedProject.architecture && (
                      <Box
                        sx={{
                          mb: 3,
                          p: 2.5,
                          borderRadius: 2,
                          border: '1px solid',
                          borderColor: 'divider',
                          bgcolor: 'action.hover'
                        }}
                      >
                        <Typography variant="subtitle1" fontWeight={700} gutterBottom>
                          {selectedProject.architecture.title ||
                            'Architecture & Engineering Approach'}
                        </Typography>
                        <Typography variant="body2" color="text.secondary" paragraph sx={{ mb: 1.25 }}>
                          <strong>Challenge:</strong> {selectedProject.architecture.challenge}
                        </Typography>
                        <Typography variant="body2" color="text.secondary" sx={{ mb: 0 }}>
                          <strong>Solution:</strong> {selectedProject.architecture.solution}
                        </Typography>
                      </Box>
                    )}

                    {/* Expandable Modules / Systems Accordions */}
                    {selectedProject.systems && (
                      <Box sx={{ mb: 3 }}>
                        <Typography variant="h6" fontWeight={700} sx={{ mb: 1.5 }}>
                          {selectedProject.systemsTitle || 'Key Modules & Engineering Highlights'}
                        </Typography>
                        <Stack spacing={1}>
                          {selectedProject.systems.map((system, index) => (
                            <Accordion
                              key={index}
                              expanded={expandedSystem === index}
                              onChange={handleAccordionChange(index)}
                              disableGutters
                              elevation={0}
                              sx={{
                                border: '1px solid',
                                borderColor: expandedSystem === index ? 'primary.main' : 'divider',
                                borderRadius: '10px !important',
                                overflow: 'hidden',
                                '&:before': { display: 'none' }
                              }}
                            >
                              <AccordionSummary
                                expandIcon={<ExpandMoreIcon />}
                                sx={{
                                  bgcolor:
                                    expandedSystem === index ? 'action.selected' : 'transparent'
                                }}
                              >
                                <Box>
                                  <Typography variant="subtitle2" fontWeight={700}>
                                    {system.title}
                                  </Typography>
                                  {system.subtitle && (
                                    <Typography
                                      variant="caption"
                                      color="text.secondary"
                                      display="block"
                                    >
                                      {system.subtitle}
                                    </Typography>
                                  )}
                                </Box>
                              </AccordionSummary>
                              <AccordionDetails sx={{ pt: 1.5, pb: 2 }}>
                                <Box component="ul" sx={{ m: 0, pl: 2.5 }}>
                                  {system.highlights.map((item, hIdx) => (
                                    <Typography
                                      key={hIdx}
                                      component="li"
                                      variant="body2"
                                      color="text.secondary"
                                      sx={{ mb: 0.75, lineHeight: 1.6 }}
                                    >
                                      {item}
                                    </Typography>
                                  ))}
                                </Box>
                              </AccordionDetails>
                            </Accordion>
                          ))}
                        </Stack>
                      </Box>
                    )}

                    {/* Official Faculty Training & Adoption Spotlight */}
                    {selectedProject.training && (
                      <Box
                        sx={{
                          mb: 3,
                          p: 2.5,
                          borderRadius: 2,
                          border: '1px solid',
                          borderColor: 'primary.main',
                          bgcolor: 'action.hover'
                        }}
                      >
                        <Stack direction="row" spacing={1} alignItems="center" mb={1}>
                          <SchoolIcon color="primary" fontSize="small" />
                          <Typography variant="caption" color="primary.main" fontWeight={700}>
                            {selectedProject.training.badge}
                          </Typography>
                        </Stack>
                        <Typography variant="subtitle1" fontWeight={700} gutterBottom>
                          {selectedProject.training.title}
                        </Typography>
                        <Typography variant="body2" color="text.secondary" paragraph sx={{ mb: 1.5 }}>
                          {selectedProject.training.summary}
                        </Typography>
                        <Box
                          component="a"
                          href={selectedProject.training.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          sx={{
                            display: 'inline-flex',
                            alignItems: 'center',
                            gap: 0.5,
                            color: 'primary.main',
                            fontWeight: 600,
                            fontSize: 14,
                            textDecoration: 'none',
                            '&:hover': { textDecoration: 'underline' }
                          }}
                        >
                          Read Official Announcement on uor.edu.pk
                          <OpenInNewIcon sx={{ fontSize: 15 }} />
                        </Box>
                      </Box>
                    )}

                    <Divider sx={{ my: 2.5 }} />

                    {/* Tech Stack */}
                    <Box>
                      <Typography variant="subtitle2" fontWeight={700} sx={{ mb: 1.5 }}>
                        Technologies & Stack
                      </Typography>
                      <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1, lineHeight: 1.8 }}>
                        {selectedProject.technologies.map((tech, index) => (
                          <Box
                            key={index}
                            sx={{
                              px: 1.75,
                              py: 0.75,
                              bgcolor: 'primary.light',
                              color: 'primary.contrastText',
                              borderRadius: 1,
                              fontSize: 13,
                              fontWeight: 500,
                              display: 'inline-block'
                            }}
                          >
                            {tech}
                          </Box>
                        ))}
                      </Box>
                    </Box>
                  </Box>
                </Scrollbar>
              </Box>

              {/* Sticky Bottom Action Footer */}
              <Box
                sx={{
                  flexShrink: 0,
                  px: { xs: 2.5, sm: 3.5 },
                  py: 1.75,
                  borderTop: '1px solid',
                  borderColor: 'divider',
                  bgcolor: 'background.paper',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  flexWrap: 'wrap',
                  gap: 1.5
                }}
              >
                <Box sx={{ display: 'flex', gap: 1.25, flexWrap: 'wrap' }}>
                  {selectedProject.liveLink && (
                    <Button
                      component="a"
                      href={selectedProject.liveLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      variant="contained"
                      size="small"
                      endIcon={<OpenInNewIcon sx={{ fontSize: 15 }} />}
                      sx={{ px: 2, py: 0.9, borderRadius: 1.5, fontWeight: 600 }}
                    >
                      {selectedProject.liveLinkLabel || 'Live Demo'}
                    </Button>
                  )}

                  {selectedProject.training?.url && (
                    <Button
                      component="a"
                      href={selectedProject.training.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      variant="contained"
                      size="small"
                      startIcon={<SchoolIcon sx={{ fontSize: 16 }} />}
                      endIcon={<OpenInNewIcon sx={{ fontSize: 15 }} />}
                      sx={{
                        px: 2,
                        py: 0.9,
                        borderRadius: 1.5,
                        fontWeight: 600,
                        bgcolor: 'grey.900',
                        color: 'common.white',
                        '&:hover': { bgcolor: 'grey.700' }
                      }}
                    >
                      Official UOR Training Feature
                    </Button>
                  )}

                  {selectedProject.githubLink && (
                    <Button
                      component="a"
                      href={selectedProject.githubLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      variant="contained"
                      size="small"
                      endIcon={<OpenInNewIcon sx={{ fontSize: 15 }} />}
                      sx={{
                        px: 2,
                        py: 0.9,
                        borderRadius: 1.5,
                        fontWeight: 600,
                        bgcolor: 'grey.900',
                        color: 'common.white',
                        '&:hover': { bgcolor: 'grey.700' }
                      }}
                    >
                      View Project Proof
                    </Button>
                  )}
                </Box>

                <Button
                  onClick={handleCloseModal}
                  variant="outlined"
                  color="inherit"
                  size="small"
                  sx={{
                    px: 2,
                    py: 0.85,
                    borderRadius: 1.5,
                    borderColor: 'divider',
                    fontWeight: 600,
                    ml: 'auto'
                  }}
                >
                  Close
                </Button>
              </Box>
            </>
          )}
        </Box>
      </Modal>
    </Container>
  );
}

function ProjectCard({ project, onClick }) {
  return (
    <Card
      sx={{
        p: 3,
        cursor: 'pointer',
        transition: 'all 0.3s ease',
        border: project.featured ? '1.5px solid' : '1px solid',
        borderColor: project.featured ? 'primary.main' : 'divider',
        '&:hover': {
          transform: 'translateY(-4px)',
          boxShadow: 4,
          bgcolor: 'action.hover'
        }
      }}
      onClick={onClick}
    >
      <Grid container spacing={3}>
        <Grid size={{ md: 3, xs: 12 }}>
          <Box
            sx={{
              width: '100%',
              height: 120,
              borderRadius: 2,
              overflow: 'hidden',
              bgcolor: 'grey.100',
              border: '1px solid',
              borderColor: 'divider'
            }}
          >
            <Box
              component="img"
              src={project.image}
              alt={project.title}
              sx={{
                width: '100%',
                height: '100%',
                objectFit: 'cover',
                objectPosition: project.imagePosition || 'center'
              }}
              onError={(e) => {
                e.target.style.display = 'none';
                e.target.nextSibling.style.display = 'flex';
              }}
            />
            <Box
              sx={{
                width: '100%',
                height: '100%',
                display: 'none',
                alignItems: 'center',
                justifyContent: 'center',
                color: 'white',
                fontSize: 12,
                fontWeight: 'bold',
                textAlign: 'center',
                p: 2,
                bgcolor: 'primary.light'
              }}
            >
              {project.title}
            </Box>
          </Box>
        </Grid>

        <Grid size={{ md: 9, xs: 12 }}>
          <Stack spacing={1.5}>
            {(project.badge || project.training) && (
              <Stack direction="row" spacing={1} flexWrap="wrap" useFlexGap>
                {project.badge && (
                  <Chip
                    label={project.badge}
                    color="primary"
                    variant={project.featured ? 'filled' : 'outlined'}
                    size="small"
                    sx={{ height: 22, fontSize: 11, fontWeight: 600 }}
                  />
                )}
                {project.training && (
                  <Chip
                    icon={<SchoolIcon sx={{ fontSize: 14 }} />}
                    label="Featured on uor.edu.pk"
                    variant="outlined"
                    size="small"
                    sx={{ height: 22, fontSize: 11, fontWeight: 500 }}
                  />
                )}
              </Stack>
            )}

            <H6 fontSize={20}>{project.title}</H6>
            <Paragraph fontSize={16} color="text.secondary">
              {project.description}
            </Paragraph>
            <Box>
              <Stack direction="row" spacing={1} flexWrap="wrap" useFlexGap>
                {project.technologies.slice(0, 4).map((tech, index) => (
                  <Box
                    key={index}
                    sx={{
                      px: 1.5,
                      py: 0.5,
                      bgcolor: 'action.selected',
                      borderRadius: 1,
                      fontSize: 12
                    }}
                  >
                    {tech}
                  </Box>
                ))}
                {project.technologies.length > 4 && (
                  <Box sx={{ px: 1.5, py: 0.5, fontSize: 12, color: 'text.secondary' }}>
                    +{project.technologies.length - 4} more
                  </Box>
                )}
              </Stack>
            </Box>
          </Stack>
        </Grid>
      </Grid>
    </Card>
  );
}
