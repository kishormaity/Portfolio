export interface AchievementEntry {
  id: string;
  kind: 'Achievement' | 'Leadership';
  organization: string;
  role: string;
  period: string;
  description: string;
  highlights: string[];
}

export const ACHIEVEMENT_ENTRIES: AchievementEntry[] = [
  {
    id: 'hmel-energy-quest',
    kind: 'Achievement',
    organization: 'HPCL-Mittal Energy Limited',
    role: 'Final Round Qualifier - HMEL Energy Quest 3.0',
    period: '2026',
    description:
      'Advanced to the final domain assessment among 10,570 registrations across 92 colleges in the national-level HMEL Energy Quest 3.0 competition.',
    highlights: [
      'Final round qualification (top assessment stage among 10,570 registrations from 92 partner colleges).',
    ],
  },
  {
    id: 'ieee-president',
    kind: 'Leadership',
    organization: 'IEEE Student Branch, BIT Mesra',
    role: 'President',
    period: 'August 2025 - August 2026',
    description:
      'Led student branch technical programming, workshops, hackathons, and campus engineering outreach.',
    highlights: [
      'Led a team of 30+ members across workshops, hackathons, and outreach events.',
      'Coordinated technical initiatives and cross-team collaborations.',
      'Promoted technical innovation and student engineering engagement.',
    ],
  },
  {
    id: 'photo-soc-sec-gen',
    kind: 'Leadership',
    organization: 'Photographic Society, BIT Mesra',
    role: 'Secretary General',
    period: 'August 2025 - August 2026',
    description:
      'Managed society operations, creative projects, and collaborative campus visual arts activities.',
    highlights: [
      'Coordinated society initiatives and campus events.',
      'Managed teams and creative projects supporting campus visual culture.',
    ],
  },
];
