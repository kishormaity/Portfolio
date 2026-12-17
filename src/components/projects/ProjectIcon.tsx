import {
  BookOpen,
  Box,
  Building2,
  Compass,
  Layers,
  Network,
  Search,
  ShieldCheck,
} from 'lucide-react';
import type { ProjectIconName } from '../../data/projects';

interface ProjectIconProps {
  name: ProjectIconName;
  className?: string;
}

export function ProjectIcon({ name, className = 'h-5 w-5 text-[#A78BFA]' }: ProjectIconProps) {
  switch (name) {
    case 'compass':
      return <Compass className={className} aria-hidden="true" />;
    case 'network':
      return <Network className={className} aria-hidden="true" />;
    case 'box':
      return <Box className={className} aria-hidden="true" />;
    case 'search':
      return <Search className={className} aria-hidden="true" />;
    case 'book':
      return <BookOpen className={className} aria-hidden="true" />;
    case 'building':
      return <Building2 className={className} aria-hidden="true" />;
    case 'shield':
      return <ShieldCheck className={className} aria-hidden="true" />;
    case 'layers':
      return <Layers className={className} aria-hidden="true" />;
  }
}
