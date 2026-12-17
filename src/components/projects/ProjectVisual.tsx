import type { ProjectCaseStudy } from '../../data/projects';
import { ProjectIcon } from './ProjectIcon';

export function ProjectVisual({ project }: { project: ProjectCaseStudy }) {
  const stageLabels = project.architectureStages.map((stage) => stage.title);

  return (
    <div
      className="relative flex h-40 flex-col justify-between overflow-hidden border-b border-white/[0.08] bg-[#0E1220] p-4"
      aria-hidden="true"
    >
      {/* Subtle architectural grid */}
      <div
        className="pointer-events-none absolute inset-0 opacity-25"
        style={{
          backgroundImage:
            'linear-gradient(to right, rgba(255,255,255,0.05) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.05) 1px, transparent 1px)',
          backgroundSize: '24px 24px',
        }}
      />

      <div className="relative flex items-center justify-between">
        <div className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/12 bg-[#171B2D]">
          <ProjectIcon name={project.icon} className="h-4 w-4 text-[#A78BFA]" />
        </div>
        <span className="rounded border border-white/10 bg-[#111525]/90 px-2 py-0.5 font-mono text-[10px] text-[#A3A8B8]">
          {project.status}
        </span>
      </div>

      {/* Mini pipeline preview derived from real architecture stages */}
      <div className="relative flex items-center gap-1.5 overflow-hidden">
        {stageLabels.slice(0, 3).map((label, idx) => (
          <div key={label} className="flex min-w-0 flex-1 items-center gap-1.5">
            <div
              className={`min-w-0 flex-1 truncate rounded border px-2 py-1.5 font-mono text-[10px] ${
                idx === Math.min(stageLabels.length, 3) - 1
                  ? 'border-[#8B5CF6]/45 bg-[#8B5CF6]/15 text-[#F5F5FA]'
                  : 'border-white/10 bg-[#171B2D]/90 text-[#A3A8B8]'
              }`}
            >
              {label}
            </div>
            {idx < Math.min(stageLabels.length, 3) - 1 && (
              <span className="shrink-0 font-mono text-[10px] text-[#8B5CF6]">→</span>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
