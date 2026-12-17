import { PROFILE } from './profile';
import { EXPERIENCE_ENTRIES } from './experience';
import { ACHIEVEMENT_ENTRIES } from './achievements';

export interface EducationEntry {
  id: string;
  institution: string;
  degree: string;
  period: string;
  location?: string;
  result: string;
  details: string[];
}

export const EDUCATION_ENTRIES: EducationEntry[] = [
  {
    id: 'bit-mesra-btech',
    institution: PROFILE.university,
    degree: PROFILE.degree,
    period: '2023 - 2027',
    result: `CGPA: ${PROFILE.cgpa}`,
    details: [
      'Focus areas: Machine Learning, Large Language Models, Agentic AI, and Software Engineering.',
      'Core coursework: Data Structures and Algorithms, Object-Oriented Programming, Operating Systems, Database Management Systems, and Computer Networks.',
    ],
  },
  {
    id: 'debra-hs',
    institution: 'Debra Harimati Saraswat Vidyamandir',
    degree: 'Higher Secondary (Science) & Secondary Education',
    period: '2015 - 2023',
    location: 'West Bengal, India',
    result: 'Higher Secondary: Grade A+ (Top 3 Percentile) | Secondary: Grade AA (Top 1%)',
    details: [
      'Higher Secondary (2021 - 2023, WBCHSE): Mathematics, Physics, Chemistry, Modern Computer Applications.',
      'Secondary (2015 - 2021, WBBSE): Ranked in the top 1% across the West Bengal Board.',
    ],
  },
];

export type JourneyCategory = 'education' | 'experience' | 'leadership' | 'hackathon';

export interface JourneyTimelineItem {
  id: string;
  category: JourneyCategory;
  badge: string;
  organization: string;
  role: string;
  period: string;
  status?: string;
  location?: string;
  supervisors?: string[];
  projectTitle?: string;
  summary: string;
  highlights: string[];
  linkUrl?: string;
  linkLabel?: string;
  note?: string;
}

export const JOURNEY_TIMELINE: JourneyTimelineItem[] = [
  {
    id: EDUCATION_ENTRIES[0].id,
    category: 'education',
    badge: 'Education',
    organization: EDUCATION_ENTRIES[0].institution,
    role: EDUCATION_ENTRIES[0].degree,
    period: EDUCATION_ENTRIES[0].period,
    summary: EDUCATION_ENTRIES[0].result,
    highlights: EDUCATION_ENTRIES[0].details,
  },
  {
    id: 'snh-2026',
    category: 'hackathon',
    badge: 'Hackathon',
    organization: 'Spectov National Hackathon (SNH 2026)',
    role: 'Participant - AI Track (NeuroRoute)',
    period: 'November 2026',
    summary:
      'Participated in the AI Track with NeuroRoute, a budget-aware adaptive AI inference platform compiling per-request computational DAGs.',
    highlights: [
      'Registered participant in the AI Track (distinguished from finalist or award claims).',
    ],
  },
  {
    id: 'razorpay-buildathon',
    category: 'hackathon',
    badge: 'Hackathon',
    organization: 'Razorpay Buildathon',
    role: 'Participant - AI Risk Sentinel',
    period: 'September 2026',
    summary:
      'Built a two-stage payment fraud and abuse-ring detection prototype combining a 408-feature LightGBM baseline with a PyTorch GraphSAGE GNN and cost-sensitive policy console.',
    highlights: [
      'Developed and benchmarked offline fraud-risk pipelines on historical buildathon datasets.',
    ],
  },
  {
    id: EXPERIENCE_ENTRIES[0].id,
    category: 'experience',
    badge: EXPERIENCE_ENTRIES[0].employmentType,
    organization: EXPERIENCE_ENTRIES[0].organization,
    role: EXPERIENCE_ENTRIES[0].role,
    period: EXPERIENCE_ENTRIES[0].period,
    summary: EXPERIENCE_ENTRIES[0].summary,
    highlights: EXPERIENCE_ENTRIES[0].contributions,
    note: EXPERIENCE_ENTRIES[0].scopeNote,
  },
  {
    id: ACHIEVEMENT_ENTRIES[0].id,
    category: 'leadership',
    badge: ACHIEVEMENT_ENTRIES[0].kind,
    organization: ACHIEVEMENT_ENTRIES[0].organization,
    role: ACHIEVEMENT_ENTRIES[0].role,
    period: ACHIEVEMENT_ENTRIES[0].period,
    summary: ACHIEVEMENT_ENTRIES[0].description,
    highlights: ACHIEVEMENT_ENTRIES[0].highlights,
  },
  {
    id: ACHIEVEMENT_ENTRIES[1].id,
    category: 'leadership',
    badge: ACHIEVEMENT_ENTRIES[1].kind,
    organization: ACHIEVEMENT_ENTRIES[1].organization,
    role: ACHIEVEMENT_ENTRIES[1].role,
    period: ACHIEVEMENT_ENTRIES[1].period,
    summary: ACHIEVEMENT_ENTRIES[1].description,
    highlights: ACHIEVEMENT_ENTRIES[1].highlights,
  },
  {
    id: ACHIEVEMENT_ENTRIES[2].id,
    category: 'leadership',
    badge: ACHIEVEMENT_ENTRIES[2].kind,
    organization: ACHIEVEMENT_ENTRIES[2].organization,
    role: ACHIEVEMENT_ENTRIES[2].role,
    period: ACHIEVEMENT_ENTRIES[2].period,
    summary: ACHIEVEMENT_ENTRIES[2].description,
    highlights: ACHIEVEMENT_ENTRIES[2].highlights,
  },
  {
    id: EXPERIENCE_ENTRIES[3].id,
    category: 'experience',
    badge: EXPERIENCE_ENTRIES[3].employmentType,
    organization: EXPERIENCE_ENTRIES[3].organization,
    role: EXPERIENCE_ENTRIES[3].role,
    period: EXPERIENCE_ENTRIES[3].period,
    status: EXPERIENCE_ENTRIES[3].status,
    supervisors: EXPERIENCE_ENTRIES[3].supervisors,
    summary: EXPERIENCE_ENTRIES[3].summary,
    highlights: EXPERIENCE_ENTRIES[3].contributions,
  },
  {
    id: EXPERIENCE_ENTRIES[1].id,
    category: 'experience',
    badge: EXPERIENCE_ENTRIES[1].employmentType,
    organization: EXPERIENCE_ENTRIES[1].organization,
    role: EXPERIENCE_ENTRIES[1].role,
    period: EXPERIENCE_ENTRIES[1].period,
    location: EXPERIENCE_ENTRIES[1].location,
    projectTitle: EXPERIENCE_ENTRIES[1].projectTitle,
    summary: EXPERIENCE_ENTRIES[1].summary,
    highlights: EXPERIENCE_ENTRIES[1].contributions,
  },
  {
    id: EXPERIENCE_ENTRIES[2].id,
    category: 'experience',
    badge: EXPERIENCE_ENTRIES[2].employmentType,
    organization: EXPERIENCE_ENTRIES[2].organization,
    role: EXPERIENCE_ENTRIES[2].role,
    period: EXPERIENCE_ENTRIES[2].period,
    summary: EXPERIENCE_ENTRIES[2].summary,
    highlights: EXPERIENCE_ENTRIES[2].contributions,
    linkUrl: EXPERIENCE_ENTRIES[2].websiteUrl,
    linkLabel: 'Live Website',
    note: EXPERIENCE_ENTRIES[2].scopeNote,
  },
  {
    id: EDUCATION_ENTRIES[1].id,
    category: 'education',
    badge: 'Education',
    organization: EDUCATION_ENTRIES[1].institution,
    role: EDUCATION_ENTRIES[1].degree,
    period: EDUCATION_ENTRIES[1].period,
    location: EDUCATION_ENTRIES[1].location,
    summary: EDUCATION_ENTRIES[1].result,
    highlights: EDUCATION_ENTRIES[1].details,
  },
];
