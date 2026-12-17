import { ArrowDown, ArrowRight } from 'lucide-react';
import type { ArchitectureStage } from '../../data/projects';

interface ArchitectureDiagramProps {
  stages: ArchitectureStage[];
  projectTitle: string;
}

export function ArchitectureDiagram({ stages, projectTitle }: ArchitectureDiagramProps) {
  return (
    <div
      className="rounded-xl border border-white/10 bg-[#0E1220] p-5 sm:p-6"
      role="region"
      aria-label={`${projectTitle} system architecture diagram`}
    >
      <div className="mb-4 flex items-center justify-between border-b border-white/[0.08] pb-3">
        <span className="font-mono text-xs uppercase tracking-wider text-[#A78BFA]">
          System Flow
        </span>
        <span className="font-mono text-[11px] text-[#7C8296]">
          {stages.length} Architectural Stages
        </span>
      </div>

      <div className="flex flex-col gap-4 lg:flex-row lg:items-stretch lg:gap-3">
        {stages.map((stage, stageIdx) => (
          <div key={stage.title} className="flex flex-1 flex-col lg:flex-row lg:items-center">
            <div className="flex-1 rounded-lg border border-white/[0.08] bg-[#111525] p-3.5">
              <div className="mb-2.5 font-mono text-[11px] font-medium uppercase tracking-wide text-[#A3A8B8]">
                {stage.title}
              </div>
              <div className="space-y-2">
                {stage.nodes.map((node) => (
                  <div
                    key={node.id}
                    className={`rounded-md border px-3 py-2 ${
                      node.accent
                        ? 'border-[#8B5CF6]/55 bg-[#8B5CF6]/12'
                        : 'border-white/10 bg-[#171B2D]/90'
                    }`}
                  >
                    <div className="text-xs font-semibold text-[#F5F5FA]">{node.label}</div>
                    {node.sublabel && (
                      <div className="mt-0.5 font-mono text-[10px] text-[#A3A8B8]">
                        {node.sublabel}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>

            {stageIdx < stages.length - 1 && (
              <div className="flex items-center justify-center py-1 text-[#8B5CF6] lg:px-1.5 lg:py-0">
                <ArrowDown className="h-4 w-4 lg:hidden" aria-hidden="true" />
                <ArrowRight className="hidden h-4 w-4 lg:block" aria-hidden="true" />
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
