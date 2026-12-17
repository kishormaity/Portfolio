export type CertificationCategory =
  | 'AI & Analytics'
  | 'Cybersecurity'
  | 'Software Engineering';

export interface CertificationEntry {
  id: string;
  title: string;
  issuer: string;
  date: string;
  category: CertificationCategory;
  featured: boolean;
  note?: string;
}

export const CERTIFICATION_CATEGORIES: CertificationCategory[] = [
  'AI & Analytics',
  'Cybersecurity',
  'Software Engineering',
];

export const CERTIFICATIONS: CertificationEntry[] = [
  {
    id: 'iitg-time-series',
    title: 'Time Series Analysis',
    issuer: 'Consulting & Analytics Club, IIT Guwahati',
    date: 'May 2025',
    category: 'AI & Analytics',
    featured: true,
    note: 'Certificate of Merit',
  },
  {
    id: 'iitkgp-best-bootcamp',
    title: 'BEST Bootcamp on Embedded Security and Trust',
    issuer: 'IIT Kharagpur (ISEA / MeitY)',
    date: 'March 2025',
    category: 'Cybersecurity',
    featured: true,
    note: '10-day bootcamp covering side-channel attacks, HPC profiling, and DNN fingerprinting',
  },
  {
    id: 'postman-student-expert',
    title: 'Postman API Fundamentals Student Expert',
    issuer: 'Canvas Credentials (Badgr)',
    date: 'December 2024',
    category: 'Software Engineering',
    featured: true,
  },
  {
    id: 'iitg-summer-analytics',
    title: 'Summer Analytics 2024',
    issuer: 'Consulting & Analytics Club, IIT Guwahati',
    date: 'July 2024',
    category: 'AI & Analytics',
    featured: true,
  },
  {
    id: 'google-cybersecurity',
    title: 'Foundations of Cybersecurity',
    issuer: 'Google',
    date: 'July 2023',
    category: 'Cybersecurity',
    featured: true,
  },
  {
    id: 'google-data-everywhere',
    title: 'Foundations: Data, Data, Everywhere',
    issuer: 'Google',
    date: 'July 2023',
    category: 'AI & Analytics',
    featured: false,
  },
  {
    id: 'amity-mobile-dev',
    title: 'Cross Platform Mobile App Development',
    issuer: 'Amity University Tashkent',
    date: 'June 2024',
    category: 'Software Engineering',
    featured: false,
    note: 'One-week short-term training program',
  },
  {
    id: 'hackerrank-java',
    title: 'Java (Basic) Certificate',
    issuer: 'HackerRank',
    date: 'July 2024',
    category: 'Software Engineering',
    featured: false,
  },
  {
    id: 'hackerrank-csharp',
    title: 'C# (Basic) Certificate',
    issuer: 'HackerRank',
    date: 'December 2024',
    category: 'Software Engineering',
    featured: false,
  },
];
