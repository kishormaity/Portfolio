import { ArrowDown, Cpu, Database, MessageSquare, ShieldCheck } from 'lucide-react';

interface CodeToken {
  text: string;
  color: string;
}

const CODE_LINES: CodeToken[][] = [
  [
    { text: 'from ', color: 'text-[#C084FC]' },
    { text: 'langgraph.graph ', color: 'text-[#F5F5FA]' },
    { text: 'import ', color: 'text-[#C084FC]' },
    { text: 'StateGraph', color: 'text-[#A78BFA]' },
  ],
  [],
  [
    { text: 'g ', color: 'text-[#F5F5FA]' },
    { text: '= ', color: 'text-[#A3A8B8]' },
    { text: 'StateGraph', color: 'text-[#60A5FA]' },
    { text: '(TravelAgentState)', color: 'text-[#F5F5FA]' },
  ],
  [
    { text: 'g.', color: 'text-[#F5F5FA]' },
    { text: 'add_node', color: 'text-[#34D399]' },
    { text: '(', color: 'text-[#F5F5FA]' },
    { text: '"plan"', color: 'text-[#A7F3D0]' },
    { text: ', planner_subgraph)', color: 'text-[#F5F5FA]' },
  ],
  [
    { text: 'g.', color: 'text-[#F5F5FA]' },
    { text: 'add_node', color: 'text-[#34D399]' },
    { text: '(', color: 'text-[#F5F5FA]' },
    { text: '"validate"', color: 'text-[#A7F3D0]' },
    { text: ', plan_validator)', color: 'text-[#F5F5FA]' },
  ],
  [
    { text: 'g.', color: 'text-[#F5F5FA]' },
    { text: 'add_node', color: 'text-[#34D399]' },
    { text: '(', color: 'text-[#F5F5FA]' },
    { text: '"execute"', color: 'text-[#A7F3D0]' },
    { text: ', execute_task)', color: 'text-[#F5F5FA]' },
  ],
  [
    { text: 'g.', color: 'text-[#F5F5FA]' },
    { text: 'add_node', color: 'text-[#34D399]' },
    { text: '(', color: 'text-[#F5F5FA]' },
    { text: '"respond"', color: 'text-[#A7F3D0]' },
    { text: ', responder_node)', color: 'text-[#F5F5FA]' },
  ],
  [],
  [
    { text: 'app ', color: 'text-[#F5F5FA]' },
    { text: '= ', color: 'text-[#A3A8B8]' },
    { text: 'g.', color: 'text-[#F5F5FA]' },
    { text: 'compile', color: 'text-[#60A5FA]' },
    { text: '(checkpointer=mem)', color: 'text-[#F5F5FA]' },
  ],
  [
    { text: 'res ', color: 'text-[#F5F5FA]' },
    { text: '= ', color: 'text-[#A3A8B8]' },
    { text: 'app.', color: 'text-[#F5F5FA]' },
    { text: 'invoke', color: 'text-[#60A5FA]' },
    { text: '(user_request)', color: 'text-[#F5F5FA]' },
  ],
];

const PIPELINE_NODES = [
  {
    label: 'User Request',
    sub: 'Schema & intent',
    icon: MessageSquare,
    highlighted: false,
  },
  {
    label: 'Agent Orchestration',
    sub: 'LangGraph DAG',
    icon: Cpu,
    highlighted: false,
  },
  {
    label: 'Tools & Retrieval',
    sub: 'MCP · FAISS · APIs',
    icon: Database,
    highlighted: false,
  },
  {
    label: 'Validated Response',
    sub: 'Guardrails & math',
    icon: ShieldCheck,
    highlighted: true,
  },
];

export function HeroVisualization() {
  return (
    <div className="relative">
      {/* Subtle violet backdrop aura */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-6 rounded-3xl bg-[radial-gradient(ellipse_at_center,rgba(139,92,246,0.18),transparent_68%)]"
      />

      <div className="relative overflow-hidden rounded-xl border border-white/12 bg-[#111525]/95 shadow-[0_24px_64px_-16px_rgba(0,0,0,0.65)]">
        {/* Window header & editor tab */}
        <div className="flex items-center justify-between border-b border-white/[0.08] bg-[#0E1220] px-4 py-2.5">
          <div className="flex items-center gap-3">
            <div className="flex items-center gap-1.5" aria-hidden="true">
              <span className="h-2.5 w-2.5 rounded-full bg-[#FF5F56]/80" />
              <span className="h-2.5 w-2.5 rounded-full bg-[#FFBD2E]/80" />
              <span className="h-2.5 w-2.5 rounded-full bg-[#27C93F]/80" />
            </div>

            <div className="ml-2 flex items-center gap-2 rounded-t-md border border-b-0 border-white/10 bg-[#151A2E] px-3 py-1">
              <span className="font-mono text-[11px] font-medium text-[#60A5FA]" aria-hidden="true">
                py
              </span>
              <span className="font-mono text-xs text-[#F5F5FA]">coordinator.py</span>
            </div>
          </div>

          <span className="hidden font-mono text-[11px] text-[#7C8296] sm:inline">
            Wayfarer · LangGraph
          </span>
        </div>

        {/* Split editor + architecture pipeline */}
        <div className="grid grid-cols-1 divide-y divide-white/[0.08] sm:grid-cols-[1.4fr_0.9fr] sm:divide-x sm:divide-y-0">
          {/* Python code pane */}
          <div
            tabIndex={0}
            role="region"
            aria-label="LangGraph coordinator code excerpt"
            className="overflow-x-auto bg-[#0D1120]/80 p-4 font-mono text-[11.5px] leading-6 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#A78BFA] sm:p-5"
          >
            <div className="min-w-[295px]">
              {CODE_LINES.map((tokens, idx) => (
                <div key={idx} className="flex items-baseline">
                  <span className="w-6 shrink-0 select-none text-right text-[11px] text-[#5B6278]">
                    {idx + 1}
                  </span>
                  <span className="ml-4 whitespace-pre">
                    {tokens.length === 0
                      ? ' '
                      : tokens.map((token, tIdx) => (
                          <span key={tIdx} className={token.color}>
                            {token.text}
                          </span>
                        ))}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Architecture pipeline pane */}
          <div
            className="flex flex-col justify-center bg-[#111525] p-4 sm:p-5"
            aria-label="Agent orchestration architecture diagram"
          >
            <div className="flex flex-col items-center">
              {PIPELINE_NODES.map((node, idx) => {
                const Icon = node.icon;
                return (
                  <div key={node.label} className="flex w-full flex-col items-center">
                    <div
                      className={`flex w-full items-center gap-2.5 rounded-lg border px-3 py-2 ${
                        node.highlighted
                          ? 'border-[#8B5CF6]/70 bg-[#8B5CF6]/15 shadow-[0_0_24px_-8px_rgba(139,92,246,0.55)]'
                          : 'border-white/10 bg-[#171B2D]/90'
                      }`}
                    >
                      <div
                        className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-md border ${
                          node.highlighted
                            ? 'border-[#A78BFA]/40 bg-[#8B5CF6]/20 text-[#F5F5FA]'
                            : 'border-white/10 bg-[#111525] text-[#A78BFA]'
                        }`}
                      >
                        <Icon className="h-3.5 w-3.5" aria-hidden="true" />
                      </div>
                      <div className="min-w-0">
                        <div className="truncate text-xs font-medium text-[#F5F5FA]">
                          {node.label}
                        </div>
                        <div className="truncate font-mono text-[10px] text-[#A3A8B8]">
                          {node.sub}
                        </div>
                      </div>
                    </div>

                    {idx < PIPELINE_NODES.length - 1 && (
                      <div className="my-1 flex items-center justify-center text-[#A78BFA]/70">
                        <ArrowDown
                          className="animate-flow-arrow h-3.5 w-3.5"
                          style={{ animationDelay: `${idx * 0.4}s` }}
                          aria-hidden="true"
                        />
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
