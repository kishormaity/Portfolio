export interface ExperienceEntry {
  id: string;
  organization: string;
  role: string;
  employmentType: 'Internship' | 'Freelance' | 'Undergraduate Research';
  period: string;
  status?: 'Completed';
  location?: string;
  supervisors?: string[];
  projectTitle?: string;
  websiteUrl?: string;
  iconKind: 'company' | 'research' | 'product';
  summary: string;
  contributions: string[];
  technologies: string[];
  scopeNote?: string;
}

export const EXPERIENCE_ENTRIES: ExperienceEntry[] = [
  {
    id: 'innerwhispers-intern',
    organization: 'InnerWhispers',
    role: 'AI & Automation Intern',
    employmentType: 'Internship',
    period: 'May 2026 - August 2026',
    iconKind: 'company',
    summary:
      'Engineered the backend RAG pipeline, hybrid crisis-screening layer, and automated support escalation workflow for a mental wellness conversational assistant.',
    contributions: [
      'Developed a RAG-based mental wellness chatbot using Python, FastAPI, LangChain, PostgreSQL/pgvector, and Supabase.',
      'Built and integrated a curated knowledge base of 60+ trusted sources covering CBT, stress management, sleep hygiene, mindfulness, anxiety, and depression.',
      'Designed a hybrid crisis detection system combining keyword matching and semantic similarity to screen incoming messages before standard RAG processing.',
      'Developed a DBSCAN-based multi-centroid semantic detection approach to identify distinct crisis patterns from embeddings and classify incoming messages using cosine similarity.',
      'Implemented automated escalation workflows in which high-risk messages bypass normal chatbot generation, generate structured crisis events, and create critical-priority support tickets for counselor/admin review.',
    ],
    technologies: ['Python', 'FastAPI', 'LangChain', 'PostgreSQL', 'pgvector', 'Supabase', 'DBSCAN'],
    scopeNote:
      'Engineering contributions verified via internship resume records; no clinical effectiveness or diagnostic validation claims are implied.',
  },
  {
    id: 'kiit-coir-medtech',
    organization: 'KIIT - COIR MedTech',
    role: 'Research Intern',
    employmentType: 'Internship',
    period: 'December 2025 - January 2026',
    location: 'Bhubaneswar, Odisha, India',
    iconKind: 'research',
    projectTitle:
      'Accurate Brain Tumor Size Estimation from MRI Images using Deep Learning-Based Segmentation',
    summary:
      'Supported medical image analysis research in a collaborative healthcare AI environment focused on MRI brain tumor segmentation and size estimation.',
    contributions: [
      'Researched deep learning-based brain tumor segmentation approaches for MRI image analysis.',
      'Contributed to medical image analysis and AI-based segmentation techniques supporting tumor size estimation.',
      'Assisted with research experimentation, model analysis, and evaluation workflows.',
      'Collaborated within a healthcare AI research environment at the Centre of Innovation & Research in MedTech.',
    ],
    technologies: ['Python', 'Deep Learning', 'Medical Image Analysis', 'MRI Segmentation'],
  },
  {
    id: 'training-wheels-freelance',
    organization: 'Training Wheels',
    role: 'Freelance Full-Stack Developer',
    employmentType: 'Freelance',
    period: 'May 2025 - July 2025',
    websiteUrl: 'https://www.trainingwheels.in/',
    iconKind: 'product',
    summary:
      'Designed, developed, and deployed a full-stack AI-powered e-learning and interview preparation platform, integrating intelligent learning features, secure authentication, backend services, and automated workflows.',
    contributions: [
      'Designed and implemented automated workflows using n8n, enabling end-to-end task orchestration and reducing manual intervention.',
      'Designed, developed, and deployed a full-stack e-learning platform using Next.js, React, TypeScript, and Firebase.',
      'Implemented interactive features including AI-powered interview practice, personalized learning roadmaps, and progress tracking.',
      'Integrated authentication and user management using NextAuth and Firebase for secure and seamless user experiences.',
      'Built and optimized RESTful APIs and serverless functions to support dynamic content, backend workflows, and real-time feedback.',
      'Integrated OpenAI APIs for intelligent features such as resume analysis and mock interview simulations.',
      'Developed responsive and accessible user interfaces using Tailwind CSS and modern frontend engineering practices.',
    ],
    technologies: [
      'Next.js',
      'React',
      'TypeScript',
      'Firebase',
      'Firebase Functions',
      'NextAuth',
      'Tailwind CSS',
      'REST APIs',
      'OpenAI API',
      'Claude API',
      'HeyGen',
      'n8n',
    ],
    scopeNote: 'Independent freelance engagement; distinct from full-time employment.',
  },
  {
    id: 'bit-mesra-cyber-ai-research',
    organization: 'Birla Institute of Technology, Mesra',
    role: 'Undergraduate Researcher - AI & Cybersecurity',
    employmentType: 'Undergraduate Research',
    period: 'December 2025 - May 2026',
    status: 'Completed',
    supervisors: ['Dr. Kamta Nath Mishra', 'Dr. Soumya Ray'],
    iconKind: 'research',
    summary:
      'Conducted undergraduate research exploring machine learning approaches for network anomaly detection and deepfake robustness.',
    contributions: [
      'Investigated machine learning techniques for network anomaly detection and cybersecurity applications.',
      'Explored CNN-based deepfake detection, transfer learning, and adversarial training.',
      'Experimented with PyTorch, OpenCV, VGGNet/ResNet architectures, and benchmark deepfake datasets.',
    ],
    technologies: ['PyTorch', 'OpenCV', 'CNN', 'Transfer Learning', 'Adversarial Training'],
  },
];
