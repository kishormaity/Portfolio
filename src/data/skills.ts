export interface SkillCategory {
  id: string;
  title: string;
  skills: string[];
}

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    id: 'ai-ml',
    title: 'AI and Machine Learning',
    skills: [
      'Machine Learning',
      'Deep Learning',
      'NLP',
      'Embeddings',
      'Clustering',
      'Semantic Similarity',
      'Model Evaluation',
    ],
  },
  {
    id: 'llm-agent',
    title: 'LLM and Agent Engineering',
    skills: [
      'Retrieval-Augmented Generation',
      'Adaptive RAG',
      'Hybrid Retrieval',
      'Multi-Agent Systems',
      'Agent Orchestration',
      'LangChain',
      'LangGraph',
      'LangSmith',
      'MCP',
      'Context Engineering',
      'LLM Routing',
      'LLM Evaluation',
      'Tool Calling',
    ],
  },
  {
    id: 'backend',
    title: 'Backend Engineering',
    skills: [
      'Python',
      'FastAPI',
      'REST APIs',
      'SSE',
      'Asynchronous Programming',
      'Pydantic',
      'API Integration',
    ],
  },
  {
    id: 'databases',
    title: 'Databases and Retrieval',
    skills: [
      'PostgreSQL',
      'pgvector',
      'FAISS',
      'BM25',
      'Redis',
      'SQLite',
      'Supabase',
      'Firebase Firestore',
    ],
  },
  {
    id: 'frontend',
    title: 'Frontend and Full-Stack',
    skills: [
      'React',
      'Next.js',
      'TypeScript',
      'JavaScript',
      'HTML',
      'CSS',
      'Tailwind CSS',
    ],
  },
  {
    id: 'infra-tools',
    title: 'Infrastructure and Developer Tools',
    skills: [
      'Docker',
      'Git',
      'GitHub',
      'Netlify',
      'Vercel',
      'Postman',
      'n8n',
      'Pytest',
      'Vitest',
      'ONNX',
      'Web Workers',
    ],
  },
  {
    id: 'cs-fundamentals',
    title: 'Computer Science Fundamentals',
    skills: [
      'Data Structures and Algorithms',
      'Object-Oriented Programming',
      'Operating Systems',
      'Database Management Systems',
      'Computer Networks',
    ],
  },
];
