export interface SocialLink {
  label: string;
  href: string;
  icon: 'github' | 'linkedin' | 'mail';
}

export const SITE_URL = 'https://kishor-maity-portfolio.netlify.app';

export const PROFILE = {
  name: 'Kishor Maity',
  shortName: 'Kishor',
  positioning: 'AI/ML Engineer | LLM Engineering | Agentic AI | Software Development',
  roleHeadline: 'Building reliable AI systems and software products.',
  heroDescription:
    'B.Tech CSE undergraduate at BIT Mesra (2027) building LLM applications, RAG pipelines, multi-agent workflows, and full-stack software with a focus on reliability and evaluation.',
  availabilityNote: "B.Tech CSE '27 · BIT Mesra · Open to AI/ML & SWE roles",
  email: 'kishormaity.bitm@gmail.com',
  location: 'Kharagpur, West Bengal, India',
  university: 'Birla Institute of Technology, Mesra',
  degree: 'B.Tech in Computer Science and Engineering',
  graduationYear: 2027,
  cgpa: '8.41/10',
  photoUrl: '/images/kishor-maity.webp',
  photoFallbackUrl: '/images/kishor-maity.jpg',
  resumeViewUrl:
    'https://drive.google.com/file/d/1mMUF6yJx_zNMMuVbB0BweAWp1P1WrIwB/view?usp=sharing',
  resumeDownloadUrl:
    'https://drive.google.com/uc?export=download&id=1mMUF6yJx_zNMMuVbB0BweAWp1P1WrIwB',
  resumeFilename: 'Kishor_Maity_Resume_2027_Live.pdf',
  githubUrl: 'https://github.com/kishormaity',
  linkedinUrl: 'https://www.linkedin.com/in/kishor-maity/',
  socials: [
    {
      label: 'GitHub',
      href: 'https://github.com/kishormaity',
      icon: 'github',
    },
    {
      label: 'LinkedIn',
      href: 'https://www.linkedin.com/in/kishor-maity/',
      icon: 'linkedin',
    },
  ] satisfies SocialLink[],
  areasOfInterest: [
    'Artificial Intelligence and Machine Learning',
    'Large Language Models',
    'Generative AI',
    'Agentic AI',
    'Retrieval-Augmented Generation',
    'Multi-Agent Systems',
    'Model Context Protocol',
    'AI Infrastructure',
    'Backend Engineering',
    'Full-Stack Software Development',
  ],
};
