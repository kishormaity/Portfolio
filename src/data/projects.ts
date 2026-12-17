export type ProjectCategory =
  | 'Agentic AI'
  | 'LLM & RAG'
  | 'AI/ML Infrastructure'
  | 'Full-Stack Engineering';

export type DeploymentType =
  | 'Publicly Deployed'
  | 'Ongoing Development'
  | 'Research Prototype'
  | 'Benchmark Environment';

export type ProjectIconName =
  | 'compass'
  | 'network'
  | 'box'
  | 'search'
  | 'book'
  | 'building'
  | 'shield'
  | 'layers';

export interface ArchitectureNode {
  id: string;
  label: string;
  sublabel?: string;
  accent?: boolean;
}

export interface ArchitectureStage {
  title: string;
  nodes: ArchitectureNode[];
}

export interface TechnicalDetail {
  topic: string;
  summary: string;
}

export interface EngineeringDecision {
  title: string;
  decision: string;
  tradeoff: string;
}

export interface EngineeringChallenge {
  title: string;
  problem: string;
  resolution: string;
}

export interface ProjectCaseStudy {
  slug: string;
  title: string;
  shortTitle: string;
  homepageSummary: string;
  cardSummary: string;
  category: ProjectCategory;
  homepageCategoryLabel: string;
  icon: ProjectIconName;
  featured: boolean;
  status: string;
  deploymentType: DeploymentType;
  timeline: string;
  repoUrl?: string;
  liveDemoUrl?: string;
  liveDemoNote?: string;
  technologies: string[];
  overview: string;
  problemStatement: string;
  solution: string;
  individualContributions: string[];
  architectureSummary: string;
  architectureStages: ArchitectureStage[];
  technicalImplementation: TechnicalDetail[];
  engineeringDecisions: EngineeringDecision[];
  reliabilityAndFailureHandling: string[];
  engineeringChallenges: EngineeringChallenge[];
  testingAndEvaluation: string[];
  verifiedResults: string[];
  limitationsAndNextSteps: string[];
  lessonsLearned: string[];
}

export const PROJECT_CATEGORIES: ProjectCategory[] = [
  'Agentic AI',
  'LLM & RAG',
  'AI/ML Infrastructure',
  'Full-Stack Engineering',
];

export const PROJECTS: ProjectCaseStudy[] = [
  {
    slug: 'wayfarer',
    title: 'Wayfarer - Multi-Agent AI Travel Agent',
    shortTitle: 'Wayfarer',
    homepageSummary:
      'Multi-agent LangGraph travel planner with validated DAG execution, MCP tools, and deterministic budgeting.',
    cardSummary:
      'Hierarchical LangGraph travel planning system pairing validated DAG task execution and MCP tool integrations with deterministic flight ranking and six-category budget computation.',
    category: 'Agentic AI',
    homepageCategoryLabel: 'Agentic AI',
    icon: 'compass',
    featured: true,
    status: 'Ongoing Development',
    deploymentType: 'Ongoing Development',
    timeline: '2026 (Ongoing)',
    repoUrl: 'https://github.com/kishormaity/Travel_Agent',
    liveDemoUrl: 'https://travel-agent-six-tau.vercel.app/',
    liveDemoNote:
      'Public Vercel frontend demo exists (HTTP 200 verified); live trip execution depends on external backend/API availability, and Phase B-F reliability upgrades currently live on local branch feature/wayfarer-v2-reliability ahead of GitHub main.',
    technologies: [
      'Python 3.11+',
      'LangGraph',
      'LangChain',
      'FastAPI',
      'MCP (FastMCP / Streamable HTTP)',
      'Pydantic v2',
      'Next.js 16',
      'TypeScript',
      'Zustand',
      'pytest',
    ],
    overview:
      'Wayfarer is an end-to-end AI travel planning system that pairs LLM task decomposition with deterministic validation, concurrent execution, MCP and REST tool integration, and reproducible budget math.',
    problemStatement:
      'Single-prompt LLM chatbots fail on multi-day itinerary planning: they fabricate fares and totals, ignore prerequisite dependencies between tasks (such as resolving coordinates before routing or weather), bottleneck on serial API calls, and confuse a 200 OK tool call with actual semantic task success.',
    solution:
      'Wayfarer separates planning from execution via a hierarchical LangGraph StateGraph: a Planner Subgraph emits a Pydantic-validated ExecutionPlan, a DFS validator rejects cyclic or malformed graphs before external calls, a dependency-aware scheduler dispatches ready tasks concurrently via LangGraph Send(), and deterministic Python modules compute rankings and six-category budgets.',
    individualContributions: [
      'Architected CoordinatorAgent, Planner Subgraph, Execution Subgraph, and custom merge_tasks state reducers in LangGraph.',
      'Built MCP Host integration (local Fli FastMCP + remote Streamable HTTP HasData/OctoTrip/Apify) behind strict tool allowlists and JSON Schema validation.',
      'Authored deterministic flight ranking, Haversine distance sanity gates, canonical Indian destination disambiguation, and Decimal-rounded six-category budget extraction.',
      'Executed multi-phase reliability hardening (local branch feature/wayfarer-v2-reliability): HMAC-SHA256 bearer session auth, per-owner ConversationMemory isolation, concurrency caps, fetch-based SSE streaming, and SQLite persistence work.',
    ],
    architectureSummary:
      'Next.js 16 communicates over HTTPS with FastAPI (session-authenticated REST + POST SSE streaming). FastAPI dispatches requests to an injectable Orchestrator and CoordinatorAgent, which coordinates planning, O(V+E) DFS validation, parallel Send() execution over MCP/REST specialists, and deterministic trip extraction.',
    architectureStages: [
      {
        title: 'Client & API',
        nodes: [
          { id: 'ui', label: 'Next.js 16 UI', sublabel: 'Bearer Auth + POST SSE' },
          { id: 'api', label: 'FastAPI ASGI', sublabel: 'Admission & Rate Caps' },
        ],
      },
      {
        title: 'LangGraph DAG',
        nodes: [
          { id: 'planner', label: 'Planner Subgraph', sublabel: 'Pydantic ExecutionPlan' },
          { id: 'validator', label: 'DFS Validator', sublabel: 'O(V+E) Cycle Check', accent: true },
          { id: 'scheduler', label: 'Send() Scheduler', sublabel: 'Parallel Task Dispatch' },
        ],
      },
      {
        title: 'MCP & REST Tools',
        nodes: [
          { id: 'mcp', label: 'MCP Host', sublabel: 'Fli / HasData / OctoTrip' },
          { id: 'rest', label: 'REST Services', sublabel: 'Geoapify / Open-Meteo / FX' },
        ],
      },
      {
        title: 'Synthesis & Math',
        nodes: [
          { id: 'resp', label: 'ResponseAgent', sublabel: 'Provenance-Aware Output' },
          { id: 'budget', label: 'Decimal Budget Engine', sublabel: '6-Category Coverage', accent: true },
        ],
      },
    ],
    technicalImplementation: [
      {
        topic: 'Validated DAG & Send() Concurrency',
        summary:
          '3-state DFS checks self-dependencies, missing prerequisites, and cycles in O(V+E) before Dispatch. Ready tasks execute concurrently via LangGraph Send() with bounded replanning (max 3 attempts).',
      },
      {
        topic: 'Session Isolation & Admission Controls',
        summary:
          'Local reliability branch replaces global mutable state with HMAC-SHA256 bearer visitor sessions, per-conversation ConversationMemory, 409 conflict rejection on overlapping thread requests, and global capacity reservations (503).',
      },
      {
        topic: 'Thread-Safe SSE ProgressBridge',
        summary:
          'Worker threads push task progress onto the ASGI event loop using call_soon_threadsafe with bounded buffering and guaranteed terminal events (final_response or error plus [DONE]).',
      },
      {
        topic: 'Decimal Budget & Provenance Contracts',
        summary:
          'Computes totals with Decimal ROUND_HALF_UP per category, distinguishes complete vs. partial/estimated budgets, and suppresses totals or budget verdicts when multi-stay or currency coverage is incomplete.',
      },
    ],
    engineeringDecisions: [
      {
        title: 'Deterministic Subsystems vs. End-to-End LLM Synthesis',
        decision:
          'Keep DAG validation, flight scoring (0.55 price + 0.30 duration + 0.15 stops), attraction deduplication, and budget arithmetic in typed Python rather than LLM prompts.',
        tradeoff:
          'Increases schema boilerplate and adapter maintenance, but eliminates arithmetic hallucinations and makes core business logic testable offline.',
      },
      {
        title: 'Bearer Header Sessions vs. Cross-Origin Cookies',
        decision:
          'Use short-lived HMAC-SHA256 Authorization: Bearer tokens held in module memory rather than ambient cross-origin cookies between Vercel and Render.',
        tradeoff:
          'A page refresh clears the in-memory token, but avoids cross-site cookie CSRF complexity across separate deployment origins.',
      },
    ],
    reliabilityAndFailureHandling: [
      'Exponential backoff with randomized jitter and transient vs. permanent error classification.',
      'Same-provider Groq fallback chains and recursive dependency-failure propagation across downstream DAG tasks.',
      'ToolResult(success=False) raises inside the execution node so failed external tools cannot be silently recorded as completed tasks.',
      'Strict MCP tool allowlists, jsonschema validation with remote ref resolution disabled, and 16 KiB argument caps.',
    ],
    engineeringChallenges: [
      {
        title: 'Successful Tool Execution vs. Successful Task Completion',
        problem:
          'External tools routinely returned HTTP 200 while producing semantically broken travel data: Geoapify mapped "Kochi" to Kochi Prefecture, Japan (an 8,985 km ocean driving route), Geoapify Hotels returned POIs without live prices, and real-time weather observations were conflated with multi-month forecasts.',
        resolution:
          'Added a canonical Indian destination registry, a 3,000 km Haversine driving sanity gate, explicit live_rates_available and weather data_type provenance flags, and integrated HasData Google Hotels MCP as primary hotel provider with Geoapify fallback.',
      },
      {
        title: 'Replanning ID Collisions & Coverage Gaps',
        problem:
          'Replanning remapped completed historical task IDs into self-dependencies, and multi-city stays with incomplete dates previously reported complete budget verdicts.',
        resolution:
          'Preserved completed historical IDs in parse_and_map_node and enforced dated stay/direction coverage rules before emitting a complete estimated_total or is_within_budget verdict.',
      },
    ],
    testingAndEvaluation: [
      'GitHub main (774ce69, earlier production-hardening report): 81 passed, 1 skipped, 0 failed across 82 collected pytest tests.',
      'Local feature/wayfarer-v2-reliability branch (Phase D/E offline verification, external network calls blocked by test harness): 312 core/regression + 5 API + 61 specialist = 378 offline backend tests passing (1 live OctoTrip test deselected) plus 16 frontend contract tests and local Chrome E2E verification against Uvicorn.',
      'All Phase B-E checks used mocked/offline provider stubs rather than live airline or hotel traffic.',
    ],
    verifiedResults: [
      'Verified offline regression coverage across DAG validation, state reconciliation, session isolation, SSE framing, Decimal multi-stay budgeting, and MCP permission boundaries.',
      'Verified HasData Google Hotels MCP integration in earlier provider evaluation (20 priced properties in Kochi vs. 5 rate-free Geoapify records).',
    ],
    limitationsAndNextSteps: [
      'Phases B-E commits (through a8b38ef) and Phase F SQLite/SQLAlchemy persistence work reside on local branch feature/wayfarer-v2-reliability and have not yet been merged/pushed to GitHub main.',
      'Live provider end-to-end tests and deployed Vercel + Render production verification remain pending.',
    ],
    lessonsLearned: [
      'An HTTP 200 tool response is never equivalent to task correctness; provenance fields and domain sanity gates belong in deterministic code.',
      'Testing reliability properties (session isolation, partial coverage, failure propagation) requires offline network blockers so regressions cannot pass by accident.',
    ],
  },
  {
    slug: 'intellidocs',
    title: 'IntelliDocs - Google Drive Semantic Search',
    shortTitle: 'IntelliDocs',
    homepageSummary:
      'Multi-tenant Google Drive RAG workspace running WASM ONNX embeddings and reranking in the browser.',
    cardSummary:
      'Adaptive RAG workspace for Google Drive featuring hybrid FAISS + BM25 retrieval, Reciprocal Rank Fusion, client-side Web Worker ONNX inference, and citation-grounded SSE answers.',
    category: 'LLM & RAG',
    homepageCategoryLabel: 'LLM & RAG',
    icon: 'search',
    featured: false,
    status: 'Publicly Deployed (Preview)',
    deploymentType: 'Publicly Deployed',
    timeline: '2025 - Dec 2026',
    repoUrl: 'https://github.com/kishormaity/google-drive-semantic-search',
    liveDemoUrl: 'https://intellidocs-nu.vercel.app/',
    liveDemoNote:
      'Public Vercel frontend preview is live (HTTP 200 verified); README notes preview status pending final production verification and Google Safe Browsing review, and Render free/standard backend storage is ephemeral.',
    technologies: [
      'Python',
      'FastAPI',
      'FAISS',
      'BM25Okapi',
      'Next.js 16',
      'TypeScript',
      'Transformers.js (ONNX WASM)',
      'Google Drive API',
      'SSE Streaming',
    ],
    overview:
      'IntelliDocs is a multi-tenant Retrieval-Augmented Generation workspace for Google Drive that runs both neural embedding and cross-encoder reranking inside a browser Web Worker via quantized WASM ONNX inference.',
    problemStatement:
      'Hosting PyTorch, sentence-transformers, and cross-encoder models inside memory-constrained 512 MiB cloud containers causes OOM crashes and cold-start timeouts, while naive dense-only vector search misses exact filenames and document-inventory counts.',
    solution:
      'Moved Xenova/all-MiniLM-L6-v2 (384-d) and Xenova/ms-marco-MiniLM-L-6-v2 (q8 WASM) into a Next.js Web Worker via Transformers.js 3.7.6, paired with a lightweight FastAPI backend running transactional vector ingestion, FAISS + BM25Okapi hybrid retrieval, Reciprocal Rank Fusion (k=60), deterministic intent routing, and SSE delta streaming.',
    individualContributions: [
      'Designed the split browser-WASM / server-retrieval architecture eliminating torch, onnxruntime, and sentence-transformers from backend cloud requirements.',
      'Implemented transactional /api/ingest/prepare, /vectors, and /commit endpoints with model fingerprint and vector L2-norm validation prior to atomic FAISS index publication.',
      'Built hybrid FAISS + tenant-isolated BM25 retrieval, Reciprocal Rank Fusion, document-name metadata filtering, deterministic inventory/greeting routing, and HMAC-SHA256 session isolation.',
      'Authored held-out synthetic retrieval evaluations and backend/cloud test suites.',
    ],
    architectureSummary:
      'A Next.js 16 frontend and dedicated Web Worker handle Google OAuth and quantized WASM embedding/reranking. FastAPI authenticates HMAC-SHA256 tenant sessions, routes greetings/inventory deterministically, executes hybrid FAISS + BM25 + RRF retrieval over per-user indexes, and streams grounded LLM responses with Gemini/Groq fallback.',
    architectureStages: [
      {
        title: 'Browser & Web Worker',
        nodes: [
          { id: 'ui', label: 'Next.js 16 UI', sublabel: 'OAuth 2.0 + SSE Client' },
          { id: 'wasm', label: 'WASM ONNX Worker', sublabel: 'q8 Embed + Reranker', accent: true },
        ],
      },
      {
        title: 'Auth & Routing',
        nodes: [
          { id: 'auth', label: 'HMAC-SHA256 Sessions', sublabel: 'Tenant Isolation' },
          { id: 'router', label: 'Intent Router', sublabel: 'Greeting / Inventory / RAG' },
        ],
      },
      {
        title: 'Hybrid Retrieval & Gen',
        nodes: [
          { id: 'ret', label: 'FAISS + BM25 + RRF', sublabel: 'Filename Metadata Filter', accent: true },
          { id: 'gen', label: 'Grounded LLM', sublabel: 'Gemini / Groq + Abstention' },
        ],
      },
    ],
    technicalImplementation: [
      {
        topic: 'Browser-Based ONNX Inference',
        summary:
          'Executes q8-quantized embeddings and cross-encoder reranking client-side in a Web Worker, keeping server memory at 188.5 MiB RSS at 2,000 chunks.',
      },
      {
        topic: 'Transactional Ingestion & Fingerprints',
        summary:
          'Validates BROWSER_EMBEDDING_FINGERPRINT, BROWSER_RERANKER_FINGERPRINT, and L2 vector norms before atomically updating index_manifest.json and per-user FAISS indexes.',
      },
      {
        topic: 'Deterministic Fast Paths & Rewriting',
        summary:
          'Handles greetings and Drive file-count/listing queries directly from verified metadata without invoking embeddings or LLMs; rewrites pronoun follow-ups using conversation history.',
      },
      {
        topic: 'Citation Validation & Safe Abstention',
        summary:
          'Pre-RRF filename hints filter candidates when specific documents are requested and abstain cleanly if matching files or grounded evidence are absent.',
      },
    ],
    engineeringDecisions: [
      {
        title: 'Client-Side WASM Inference vs. GPU/Heavy Backend Containers',
        decision:
          'Run quantized MiniLM embedding and cross-encoder models inside the user browser Web Worker.',
        tradeoff:
          'Requires an initial ~25-30 MB model download cached via Browser Cache API, in exchange for sub-200 MiB backend RSS and zero server ML dependencies.',
      },
    ],
    reliabilityAndFailureHandling: [
      'Model fingerprint validation prevents mixing incompatible embedding spaces inside a user index.',
      'Atomic index publication guards against partial writes during Drive ingestion.',
      'HMAC-SHA256 signed session tokens, XSS-escaped OAuth callbacks, and Gemini/Groq model fallback.',
    ],
    engineeringChallenges: [
      {
        title: 'Staying Within 512 MiB Backend Memory Without Losing Reranking Quality',
        problem:
          'Cross-encoder reranking materially improves top-k retrieval, yet PyTorch/ONNX server weights pushed cloud memory past container limits.',
        resolution:
          'Shifted both embedding and reranking to browser WASM Web Workers while retaining server-side FAISS + BM25 + RRF candidate generation.',
      },
    ],
    testingAndEvaluation: [
      'Synthetic held-out retrieval evaluation (17 queries across a 20-document synthetic corpus; does not represent production-scale Drive traffic): MRR rose 0.8222 -> 0.8667, Recall@5 0.8667 -> 0.9333, Hit Rate@5 0.8667 -> 1.0000, NDCG@5 0.8251 -> 0.8555, p50 latency 359.70 ms.',
      'Automated suites documented in README (89ee479): 83 backend pytest tests passing (0 failed/skipped), 11 cloud-env tests passing without torch/fastembed, and Next.js 16 production build passing.',
      'Measured local backend memory in browser inference mode at 2,000 chunks: 188.5 MiB RSS.',
    ],
    verifiedResults: [
      'Verified hybrid dense + sparse retrieval improvement and citation/abstention behavior on the 17-query synthetic test set.',
      'Demonstrated zero server-side neural library footprint in requirements-cloud.txt.',
    ],
    limitationsAndNextSteps: [
      'Render free/standard backend instances use ephemeral storage, resetting indexes and chat history on container restarts without persistent disk.',
      'First browser session requires downloading ~25-30 MB of quantized ONNX weights.',
    ],
    lessonsLearned: [
      'Hybrid retrieval paired with deterministic inventory routing prevents RAG from guessing counts or citing wrong files.',
    ],
  },
  {
    slug: 'neuroroute',
    title: 'NeuroRoute',
    shortTitle: 'NeuroRoute',
    homepageSummary:
      'Feedback-driven, budget-aware adaptive inference engine compiling per-request computational DAGs.',
    cardSummary:
      'Adaptive AI inference platform compiling per-request computational DAGs with quality-constrained UCB1 routing, parallel branch execution, and local MCP stdio tooling.',
    category: 'AI/ML Infrastructure',
    homepageCategoryLabel: 'AI Infra',
    icon: 'network',
    featured: true,
    status: 'Research Prototype',
    deploymentType: 'Research Prototype',
    timeline: 'Nov - Dec 2026',
    repoUrl: 'https://github.com/kishormaity/NeuroRoute',
    technologies: [
      'Python 3.13',
      'FastAPI',
      'LangGraph',
      'MCP (stdio)',
      'SQLite',
      'Next.js 16',
      'TypeScript',
      '@xyflow/react',
      'dagre',
      'pytest & Vitest',
    ],
    overview:
      'NeuroRoute is a self-optimizing adaptive AI inference engine that analyzes each incoming query deterministically, compiles a per-request computational DAG from 13 typed components, executes independent branches in parallel within a token/latency budget, and ranks strategies using a quality-constrained UCB1 contextual bandit.',
    problemStatement:
      'Static LLM pipelines route every prompt—including trivial deterministic math or policy lookups—to the same expensive model or fixed RAG chain, wasting tokens and latency while lacking structured quality verification or empirical feedback loops.',
    solution:
      'Replaced fixed pipelines with ComplexityEstimator, DeterministicPlanner / LLMGraphPlanner (hybrid mode), DAGExecutor + BudgetManager, QualityPolicy bounded escalation, local MCP stdio tool execution, and a ContextualBanditPolicy persisted via SQLiteFeedbackStore.',
    individualContributions: [
      'Built the 13-component typed DAG planner and parallel DAGExecutor managed by request-scoped BudgetManager.',
      'Implemented quality-constrained UCB1 contextual bandit policy backed by SQLiteFeedbackStore and an interactive feedback observation viewer.',
      'Integrated genuine local MCP stdio discovery and restricted subprocess execution for allowlisted read-only tools (convert_units, lookup_service_policy, get_system_capabilities).',
      'Built the Next.js 16 + @xyflow/react + dagre DAG inspection dashboard and 308 automated tests.',
    ],
    architectureSummary:
      'Next.js 16 routes through an allowlisted proxy to FastAPI and NeuroRouteService (LangGraph), invoking complexity/risk triage, adaptive DAG planning, parallel branch execution across 13 typed components, quality policy checks, and SQLite bandit updates.',
    architectureStages: [
      {
        title: 'Triage & Planning',
        nodes: [
          { id: 'est', label: 'ComplexityEstimator', sublabel: 'Risk & Modality Triage' },
          { id: 'plan', label: 'Hybrid DAG Planner', sublabel: '13 Typed Components', accent: true },
        ],
      },
      {
        title: 'Budgeted Execution',
        nodes: [
          { id: 'exec', label: 'DAGExecutor', sublabel: 'Parallel Branches + Budget' },
          { id: 'mcp', label: 'Local MCP stdio', sublabel: 'Allowlisted Tools' },
        ],
      },
      {
        title: 'Quality & Learning',
        nodes: [
          { id: 'qual', label: 'QualityPolicy', sublabel: 'Bounded Escalation', accent: true },
          { id: 'ucb', label: 'UCB1 Bandit', sublabel: 'SQLiteFeedbackStore' },
        ],
      },
    ],
    technicalImplementation: [
      {
        topic: 'Deterministic Bypass & Hybrid Planning',
        summary:
          'Supports deterministic, hybrid (zero-LLM fast path for strict standalone arithmetic + LLMGraphPlanner fallback), and llm planning modes.',
      },
      {
        topic: 'Quality-Constrained UCB1 Routing',
        summary:
          'Ranks eligible DAG strategies from trusted execution outcomes in SQLiteFeedbackStore while enforcing quality thresholds and bounded model escalation.',
      },
      {
        topic: 'Restricted MCP Stdio Subprocess',
        summary:
          'Discovers and executes allowlisted read-only tools over mcp stdio with restricted subprocess environment variables.',
      },
      {
        topic: 'Observability Dashboard',
        summary:
          'Visualizes compiled DAG topology, node costs, escalation paths, and persisted bandit observations via React Flow and Dagre.',
      },
    ],
    engineeringDecisions: [
      {
        title: 'Typed 13-Node DAGs vs. Unconstrained Agent Loops',
        decision:
          'Constrain dynamic planning to 13 strongly typed component nodes with explicit BudgetManager accounting.',
        tradeoff:
          'Requires upfront component registration, but makes parallelism, cost caps, and React Flow visualization deterministic.',
      },
    ],
    reliabilityAndFailureHandling: [
      'Request-scoped BudgetManager bounds token and node execution spend.',
      'LLMGraphPlanner falls back to DeterministicPlanner on invalid plans.',
      'QualityPolicy escalates from lightweight to advanced models only when reliability checks fail and budget remains.',
    ],
    engineeringChallenges: [
      {
        title: 'Separating Synthetic Mock Gains from Real Live Telemetry',
        problem:
          'Offline mock evaluations produce optimistic accuracy/cost deltas that do not automatically transfer to live LLMs.',
        resolution:
          'Documented eval-mock-7f2162bf separately from historical live pilot eval-live-53986506 and explicitly reported where live cost/latency superiority was not established.',
      },
    ],
    testingAndEvaluation: [
      '300 passing backend pytest tests (uv run pytest -q) and 8 passing frontend Vitest tests, plus clean ruff, tsc, and Next.js build checks (commit 2a4a8f3).',
      'Offline mock benchmark (eval-mock-7f2162bf, 100 cases x 4 architectures = 400/400): 65% Adaptive NeuroRoute yield vs. 0% Fixed Advanced (mock providers do not establish real LLM accuracy superiority).',
      'Historical live pilot (eval-live-53986506, 8 cases x 4 = 32 records): overall live cost/latency superiority was NOT established; on 2 matched arithmetic cases, deterministic routing recorded 11.99 ms vs. 468.95 ms (97.44% reduction, 0 LLM tokens).',
    ],
    verifiedResults: [
      'Verified zero-LLM deterministic arithmetic fast path, genuine MCP stdio unit conversion, and 60% structural node reduction (5 -> 2 nodes) in controlled synthetic-feedback experiment demo_phase10_learned_dag.py.',
    ],
    limitationsAndNextSteps: [
      'Overall live cost and latency superiority across diverse open-ended queries has not been established.',
      'Heuristic quality scores are uncalibrated engineering signals; vision.analyze uses mock output and document.extract is local-only.',
    ],
    lessonsLearned: [
      'Adaptive routing delivers its clearest live wins when deterministic tasks bypass LLMs altogether rather than guessing between similarly sized models.',
    ],
  },
  {
    slug: 'nexuron-order-resolution-agent',
    title: 'Nexuron Order Resolution Agent',
    shortTitle: 'Nexuron Agent',
    homepageSummary:
      'Policy-compliant OpenEnv retail support agent with fail-closed guardrails and confirmation binding.',
    cardSummary:
      'Fail-closed Python agent for retail cancellations, returns, exchanges, and order modifications on OpenEnv tau2-bench with confirmation fingerprints and Decimal validation.',
    category: 'Agentic AI',
    homepageCategoryLabel: 'Agentic AI',
    icon: 'box',
    featured: true,
    status: 'Benchmark Environment',
    deploymentType: 'Benchmark Environment',
    timeline: 'Nov 2026',
    repoUrl: 'https://github.com/kishormaity/nexuron-order-resolution-agent',
    technologies: [
      'Python 3.13',
      'OpenEnv (tau2-bench)',
      'MCP Tools',
      'Groq API',
      'httpx',
      'jsonschema',
      'Decimal',
      'pytest',
    ],
    overview:
      'nexuron_agent wraps an OpenEnv tau2-bench retail customer support loop with deterministic fail-closed business guardrails, operation-bound confirmation fingerprints, read-only timeout reconciliation, and proactive token-budget pacing.',
    problemStatement:
      'Autonomous retail agents risk severe transactional failures: mutating unverified customer accounts, introducing floating-point rounding discrepancies on refunds, blindly retrying timed-out write calls into duplicate mutations, or exhausting strict TPM/TPD quotas mid-conversation.',
    solution:
      'Implemented a deterministic GuardrailEngine and AgentState layer around runtime-discovered MCP tools that gates write calls on verified identity, order ownership, and confirmed operation fingerprints while reconciling ambiguous timeouts via read-only inspection.',
    individualContributions: [
      'Built GuardrailEngine, AgentState, EnvClient adapter, ContextBuilder, TokenBudgetManager, and GroqLLMClient from scratch.',
      'Implemented operation-bound PendingOperation confirmation summaries and confirmed_fingerprint checks before executing state-changing MCP tools.',
      'Designed post-timeout read-only reconciliation (get_order_details / get_user_details) to detect whether ambiguous writes succeeded rather than issuing unsafe retries.',
      'Authored 139 offline unit/mocked-episode tests and trace sanitization logging.',
    ],
    architectureSummary:
      'EnvClient connects to OpenEnv retail MCP tools while stripping evaluation metadata (task_id, reward). ContextBuilder and TokenBudgetManager compact schemas and preserve [Verified Episode State], GroqLLMClient calls the model with parallel_tool_calls=False, and GuardrailEngine + AgentState gate every mutation.',
    architectureStages: [
      {
        title: 'MCP Environment',
        nodes: [
          { id: 'env', label: 'OpenEnv tau2-bench', sublabel: '18 Runtime MCP Tools' },
          { id: 'adapter', label: 'EnvClient Adapter', sublabel: 'Strips task_id & reward' },
        ],
      },
      {
        title: 'Budgeted Reasoning',
        nodes: [
          { id: 'ctx', label: 'ContextBuilder', sublabel: 'Phase Tool Selection' },
          { id: 'tbm', label: 'TokenBudgetManager', sublabel: 'o200k EMA Pacing' },
        ],
      },
      {
        title: 'Fail-Closed Guardrails',
        nodes: [
          { id: 'guard', label: 'GuardrailEngine', sublabel: 'Ownership & Decimal Math', accent: true },
          { id: 'state', label: 'AgentState', sublabel: 'Confirmation Fingerprint', accent: true },
        ],
      },
    ],
    technicalImplementation: [
      {
        topic: 'Identity & Ownership Enforcement',
        summary:
          'Blocks order reads and writes until user identity is resolved via find_user_id_* + get_user_details and order ownership is verified.',
      },
      {
        topic: 'Operation-Bound Confirmation Fingerprints',
        summary:
          'Stages a canonical PendingOperation, formats a deterministic confirmation disclosure, and permits write execution only after explicit customer confirmation matching confirmed_fingerprint.',
      },
      {
        topic: 'Decimal Monetary & Eligibility Rules',
        summary:
          'Uses Decimal for gift-card balances and refund/exchange calculations, enforces delivered-order return vs. exchange mutual exclusion, and blocks post-mutation ineligible offers.',
      },
      {
        topic: 'Context Compaction & Phase Tooling',
        summary:
          'Compacts oversized tool schemas, maintains an authoritative [Verified Episode State] snapshot, selects stage-relevant tools, and aligns tool_choice with transaction phase.',
      },
    ],
    engineeringDecisions: [
      {
        title: 'Deterministic Confirmation State Machine vs. Prompt Rules',
        decision:
          'Enforce confirmation summaries, fingerprints, and single-tool-call turns (parallel_tool_calls=False) in Python code.',
        tradeoff:
          'Increases turn count by requiring explicit confirmation turns, but prevents unconfirmed or duplicate state mutations.',
      },
    ],
    reliabilityAndFailureHandling: [
      'EnvTimeoutError / EnvAmbiguousError on writes triggers read-only reconciliation against item multisets and payment deltas instead of blind retries.',
      'TokenBudgetManager paces requests against Groq x-ratelimit-* headers and classifies 401/403, 400 tool_use_failed, 413, and 429 (tpd/rpd/tpm/rpm).',
      'Sanitized TraceLogger prevents API keys from leaking into trace logs.',
    ],
    engineeringChallenges: [
      {
        title: 'Preventing Duplicate Writes When Tool Responses Time Out',
        problem:
          'An HTTP or MCP timeout during return/cancellation submission leaves mutation state ambiguous; retrying naively risks double execution.',
        resolution:
          'Recorded fingerprinted mutations in AgentState.mutations and enforced read-only order/user inspection before any subsequent action.',
      },
    ],
    testingAndEvaluation: [
      'Offline mocked suite (commit f49cab8): 139 passed pytest tests using mocked HTTP transports and mocked OpenEnv environments (offline mocks do not substitute for the 20 unseen live evaluation scenarios).',
      'Live self-hosted OpenEnv verification: Seed 42 V7 completed authentication, order lookup, $54.04 vs. $41.64 savings disclosure, explicit "yes" confirmation binding, and single return_delivered_order_items execution ("return requested").',
    ],
    verifiedResults: [
      'Verified 18-tool OpenEnv MCP discovery, fail-closed policy guardrails, Decimal monetary checks, and confirmation fingerprint enforcement offline.',
      'Verified partial live episode execution up to Iteration 11 on Seed 42 V7.',
    ],
    limitationsAndNextSteps: [
      'This is a benchmark environment implementation targeting OpenEnv tau2-bench, not a deployed commercial support platform.',
      'No full live benchmark reward=1.0 has been obtained yet; Seed 42 V7 hit Groq 200,000 TPD quota exhaustion at Iteration 11 before calling done.',
      'Post-V7 reliability fixes are verified offline and remain to be re-run live under sufficient quota.',
    ],
    lessonsLearned: [
      'Transactional agents require strict state separation between read discovery, confirmation staging, and fingerprinted mutation.',
    ],
  },
  {
    slug: 'vaani',
    title: 'Vaani (The Relay) - Citation-Grounded RAG & LLM Gateway',
    shortTitle: 'Vaani (The Relay)',
    homepageSummary:
      'Cyclical 4-step citation-grounded RAG engine with a rate-limited LLM gateway and Playwright MCP.',
    cardSummary:
      'Research-grade QA system over academic papers featuring a 4-step cyclical verification loop, tri-route intent classification, Playwright MCP web fetching, and backpressure gateway.',
    category: 'LLM & RAG',
    homepageCategoryLabel: 'LLM & RAG',
    icon: 'book',
    featured: false,
    status: 'Research Prototype',
    deploymentType: 'Research Prototype',
    timeline: 'Nov 2026',
    repoUrl: 'https://github.com/kishormaity/Vaani',
    technologies: [
      'Python 3.10+',
      'FAISS',
      'Sentence-Transformers',
      'Cross-Encoder',
      'Groq Cloud',
      'Playwright MCP (stdio)',
      'PyMuPDF',
      'pytest',
    ],
    overview:
      'Vaani (The Relay) is a citation-grounded question-answering architecture over indexed AI research papers paired with a rate-limited LLM gateway and Playwright MCP web retrieval.',
    problemStatement:
      'Academic RAG pipelines often suffer from single-paper context dominance on comparative queries, unverified inline citations, and cascading 429 failures or latency spirals under bursty concurrent load.',
    solution:
      'Implemented a 4-step cyclical RAG state machine (Analyze -> Retrieve -> Draft -> Verify & Loop/Branch), a tri-route intent classifier (CORPUS_RAG, DIRECT_LLM, EXTERNAL_WEB via Playwright MCP stdio), multi-paper quota partitioning, and a gateway combining rolling RPM/TPM token buckets, a concurrency semaphore, and a bounded queue.',
    individualContributions: [
      'Built the PDF extraction, chunking, FAISS indexing (120 pages / 254 chunks across 3 arXiv papers), and Cross-Encoder reranking pipeline.',
      'Implemented citation_verifier.py enforcing exact [arXiv:ID, p.X] provenance with single-retry correction and safe refusal on out-of-scope prompts.',
      'Engineered the LLM gateway (token_bucket.py, llm_gateway.py, retry_policy.py) plus a mathematically calibrated StandinLLMService for repeatable load benchmarks.',
      'Built benchmark scripts (Tables 1, 2a, 2b, 3) and 85 automated pytest unit tests.',
    ],
    architectureSummary:
      'A tri-route classifier dispatches queries to FAISS + Cross-Encoder corpus retrieval, direct Groq chat inference, or Playwright MCP web fetching. Corpus drafts pass through citation verification before returning via a token-bucket + semaphore + bounded-queue LLM gateway.',
    architectureStages: [
      {
        title: 'Tri-Route Classifier',
        nodes: [
          { id: 'cls', label: 'Intent Classifier', sublabel: 'CORPUS / DIRECT / WEB', accent: true },
          { id: 'web', label: 'Playwright MCP', sublabel: 'stdio + httpx Fallback' },
        ],
      },
      {
        title: 'Cyclical RAG Loop',
        nodes: [
          { id: 'ret', label: 'Partitioned FAISS', sublabel: 'ms-marco Cross-Encoder' },
          { id: 'ver', label: 'Citation Verifier', sublabel: '[arXiv:ID, p.X] Check', accent: true },
        ],
      },
      {
        title: 'Resilient Gateway',
        nodes: [
          { id: 'tb', label: 'Dual Token Bucket', sublabel: '30 RPM / 8k TPM' },
          { id: 'sem', label: 'Semaphore & Queue', sublabel: '15 Streams / 50 Queue (503)' },
        ],
      },
    ],
    technicalImplementation: [
      {
        topic: 'Multi-Paper Partitioned Retrieval',
        summary:
          'Balances top-k quotas across referenced papers (1706.03762v7, 2410.00037v1, 2507.07955v2) so comparative prompts receive evidence from every target paper.',
      },
      {
        topic: 'Provenance Verification & Safe Refusal',
        summary:
          'Checks cited arXiv IDs and page numbers against retrieved passages, triggering one targeted feedback retry on ungrounded claims or refusing out-of-scope questions.',
      },
      {
        topic: 'Gateway Load Shedding',
        summary:
          'Caps active streams at 15 and queues up to 50 bursts before shedding excess requests with HTTP 503 QueueOverflowError alongside jittered retry-after backoff.',
      },
    ],
    engineeringDecisions: [
      {
        title: 'Bounded Queue + Explicit 503 Load Shedding vs. Unbounded Retries',
        decision:
          'Enforce a strict 50-slot request queue and shed excess traffic with 503 QueueOverflowError.',
        tradeoff:
          'Drops excess burst requests (5 of 70 in Scenario 5), but prevents memory exhaustion and latency collapse for admitted requests.',
      },
    ],
    reliabilityAndFailureHandling: [
      'Playwright MCP stdio web fetching falls back cleanly to httpx when Node/MCP is unavailable.',
      'Full-jitter exponential backoff parses HTTP 429 retry-after headers (2.0s recovery window).',
      'Offline calibrated StandinLLMService enables deterministic load testing without exhausting Groq quotas.',
    ],
    engineeringChallenges: [
      {
        title: 'Balancing Citation Recall Within an 8,000 TPM Ceiling',
        problem:
          'Passing large k=8 dense passages exceeded token-per-minute limits, while shrinking directly to k=3 hurt citation recall.',
        resolution:
          'Retrieved 8 candidates and reranked down to k=3 with Cross-Encoder ms-marco-MiniLM-L-6-v2, raising Citation Recall from 33.3% to 50.0% in ablation testing.',
      },
    ],
    testingAndEvaluation: [
      '85/85 automated pytest tests passing with 0 warnings and 0 failures (README commit 0ebe968).',
      'Gateway load benchmark (160 simulated requests using calibrated StandinLLMService): 100% success across 10-35 request bursts; in 70-request overflow bursts, 92.9% succeeded and 5 requests were cleanly shed with HTTP 503.',
      '15-question retrieval ablation: Setting C (Cross-Encoder k_cand=8 -> k=3) achieved 50.0% Citation Recall, 15.0% Citation Precision, and 25.4% Answer Accuracy.',
    ],
    verifiedResults: [
      'Demonstrated multi-paper partitioned retrieval, [arXiv:ID, p.X] provenance enforcement, Playwright MCP stdio fetching, and bounded-queue backpressure.',
    ],
    limitationsAndNextSteps: [
      'Corpus is scoped to 3 curated arXiv PDFs (120 pages, 254 chunks), and load benchmarks use the calibrated simulation service.',
      'Setting C Citation Precision (15.0%) and Refusal Accuracy (25.0%) leave room for stronger entailment filtering.',
    ],
    lessonsLearned: [
      'Explicit backpressure and load shedding keep LLM gateways predictable under bursty concurrency.',
    ],
  },
  {
    slug: 'bangkok-buildable',
    title: 'Bangkok Buildable',
    shortTitle: 'Bangkok Buildable',
    homepageSummary:
      'Browser-based 3D architectural feasibility and zoning compliance engine using geospatial geometry.',
    cardSummary:
      'Client-side 3D architectural feasibility explorer for Bangkok featuring UTM metric projection, boolean setback geometry, deterministic parametric massing, and rule checklists.',
    category: 'Full-Stack Engineering',
    homepageCategoryLabel: 'Full-Stack',
    icon: 'building',
    featured: false,
    status: 'Publicly Deployed',
    deploymentType: 'Publicly Deployed',
    timeline: 'Dec 2026',
    repoUrl: 'https://github.com/kishormaity/bangkok-buildable',
    liveDemoUrl: 'https://glittery-cactus-7fd7c5.netlify.app/',
    liveDemoNote:
      'Publicly deployed static Netlify application (HTTP 200 verified); runs entirely client-side on committed Asok Montri Road OpenStreetMap GeoJSON extracts.',
    technologies: [
      'TypeScript',
      'React',
      'Vite',
      'MapLibre GL JS',
      'Terra Draw',
      'proj4',
      'JSTS',
      'polygon-clipping',
      'Vitest & Playwright',
    ],
    overview:
      'Bangkok Buildable is a browser-based preliminary feasibility workspace allowing developers and architects to draw custom plots on Asok Montri Road, test road-width and building-use scenarios (office or condominium), inspect buildable envelopes, and compare two deterministic massing proposals.',
    problemStatement:
      'Preliminary site feasibility requires translating WGS84 geographic coordinates into exact metric setbacks, preventing clearance infringements around concave polygon corners, clipping 3D height planes, and clearly separating geometric pass/fail checks from missing legal evidence.',
    solution:
      'Implemented a pure TypeScript metric geometry and regulatory compliance engine running wholly in the browser over bundled OSM GeoJSON extracts, projecting WGS84 to UTM Zone 47N via proj4, computing conservative setback geometry via JSTS and polygon-clipping, and rendering 2D/3D results in MapLibre GL JS.',
    individualContributions: [
      'Built the WGS84-to-UTM Zone 47N projection pipeline, concave polygon validation, and CAP_FLAT + 64-vertex circumscribed corner setback envelope computation.',
      'Authored the พ.5-3 regulatory rules engine separating modeled statuses (PASS/FAIL/UNKNOWN/NOT_APPLICABLE) from legal evidence provenance (ASSUMED/UNKNOWN).',
      'Implemented deterministic 2-storey and 3-storey parametric footprint generators with independent metric verification (no LLM dependency).',
      'Added Playwright cross-viewport tests and a 180-iteration polygon pipeline benchmark.',
    ],
    architectureSummary:
      'A pure TypeScript scenario reducer drives coordinate projection (EPSG:4326 -> EPSG:32647), พ.5-3 regulatory evaluation, boolean setback & height-plane envelope clipping, deterministic massing generation, and MapLibre GL + Terra Draw visualization.',
    architectureStages: [
      {
        title: 'Map & Projection',
        nodes: [
          { id: 'map', label: 'MapLibre + Terra Draw', sublabel: '126 Buildings / 114 Roads' },
          { id: 'proj', label: 'Metric Projection', sublabel: 'WGS84 -> UTM 47N (proj4)' },
        ],
      },
      {
        title: 'Geometry & Rules',
        nodes: [
          { id: 'env', label: 'Setback & Clipping', sublabel: 'JSTS + polygon-clipping', accent: true },
          { id: 'reg', label: 'พ.5-3 Rules Engine', sublabel: 'FAR / OSR / Parking / Access' },
        ],
      },
      {
        title: 'Massing & Checklist',
        nodes: [
          { id: 'gen', label: '2 & 3 Storey Blocks', sublabel: 'Deterministic Footprint Search' },
          { id: 'chk', label: 'Compliance Checklist', sublabel: 'Modeled vs. Legal Status', accent: true },
        ],
      },
    ],
    technicalImplementation: [
      {
        topic: 'Metric Geometry & Circumscribed Corner Clearances',
        summary:
          'Computes exact-width CAP_FLAT setback strips paired with 64-vertex circumscribed endpoint disks so straight and concave corners strictly respect clearance bounds.',
      },
      {
        topic: 'Modeled vs. Legal Evidence Separation',
        summary:
          'Distinguishes modeled rule violations from missing legal evidence (such as unknown legal road width or unverified parking layouts) via explicit UNKNOWN statuses.',
      },
      {
        topic: 'Independent Massing Validation',
        summary:
          'Generates broad 2-storey (<=7.0 m) and stepped 3-storey (<=10.5 m) massings, then re-measures floor containment and diversity with separate validation checks.',
      },
    ],
    engineeringDecisions: [
      {
        title: 'Client-Side Static GeoJSON vs. Backend GIS Server',
        decision:
          'Bundle preprocessed Asok Montri Road GeoJSON assets and run all geometry/regulatory computations in TypeScript.',
        tradeoff:
          'Geographic context is limited to the Asok Montri Road extract with user-assumed พ.5-3 zoning, but eliminates backend hosting, database maintenance, and API latency.',
      },
    ],
    reliabilityAndFailureHandling: [
      'Build step validates processed GeoJSON assets before bundling.',
      'polygon-clipping multi-primitive boolean difference handles disconnected buildable regions and interior polygon holes safely.',
    ],
    engineeringChallenges: [
      {
        title: 'Concave Corner Clearances & Multi-Part Site Splits',
        problem:
          'Standard inward polygon buffering frequently breaks on acute concave vertices or narrow plots that split into disjoint regions.',
        resolution:
          'Used segment exclusion strips plus circumscribed corner disks subtracted via polygon-clipping, preserving valid multi-polygon envelopes.',
      },
    ],
    testingAndEvaluation: [
      'Pipeline benchmark (6 fixtures x 30 iterations = 180/180 passed on Node v22.17.1): Asok-Demo median 11.73 ms, Rectangle-40x50 5.89 ms, Concave-L 12.93 ms, 128-gon 243.80 ms.',
      'Playwright E2E verified across 6 viewports (1920x1080 down to 360x800 touch) with 0 console, page, or network errors (README commit d15eb38).',
    ],
    verifiedResults: [
      'Verified live browser deployment with interactive plot drawing, regulatory checklists, and side-by-side 3D building comparisons.',
    ],
    limitationsAndNextSteps: [
      'Covers an illustrative Asok Montri Road OSM extract (not citywide Bangkok parcels) and assumes พ.5-3 commercial zoning without cadastral lookup.',
      '124 of 126 surrounding buildings use level-derived/fallback height estimates; engineering scope is capped at 3 storeys, 10.5 m height, and 1,000 m² GFA.',
    ],
    lessonsLearned: [
      'Explicitly modeling UNKNOWN when legal evidence is absent makes compliance software honest and auditable.',
    ],
  },
  {
    slug: 'ai-risk-sentinel',
    title: 'AI Risk Sentinel',
    shortTitle: 'AI Risk Sentinel',
    homepageSummary:
      'Two-stage payment fraud and abuse-ring detection prototype fusing LightGBM, GraphSAGE, and cost policy.',
    cardSummary:
      'Buildathon fraud-detection monorepo progressing from a 408-feature LightGBM baseline to a PyTorch GraphSAGE GNN, isotonic probability calibration, and cost-sensitive decision console.',
    category: 'AI/ML Infrastructure',
    homepageCategoryLabel: 'AI/ML Infra',
    icon: 'shield',
    featured: false,
    status: 'Research Prototype',
    deploymentType: 'Research Prototype',
    timeline: 'Sep 2026',
    repoUrl: 'https://github.com/kishormaity/Razorpay_Buildathon',
    technologies: [
      'Python',
      'LightGBM',
      'PyTorch (GraphSAGE)',
      'SQLite',
      'Isotonic Calibration',
      'FastAPI',
      'Next.js',
    ],
    overview:
      'Developed for the Razorpay Buildathon, AI Risk Sentinel is a two-stage payment fraud and abuse-ring detection workspace progressing from a tabular LightGBM baseline (ai-risk-sentinel-baseline/) to a multi-entity GraphSAGE + stacked fusion prototype (abuse-ring-sentinel/).',
    problemStatement:
      'Coordinated payment abuse rings span shared devices, accounts, and cards that tabular single-transaction models miss, while raw F1 thresholds ignore asymmetric fraud chargeback vs. customer checkout friction costs.',
    solution:
      'Built a leakage-free 408-feature LightGBM baseline alongside an upgraded pipeline modeling multi-entity relationships in SQLite, training a PyTorch GraphSAGE GNN, fusing GBDT + graph + Leiden + Isolation Forest signals, calibrating probabilities via Isotonic Regression, and optimizing ALLOW/REVIEW/BLOCK thresholds.',
    individualContributions: [
      'Implemented the two-stage pipeline spanning LightGBM feature engineering, normalized SQLite entity schema, PyTorch GraphSAGE training, and stacked logistic fusion.',
      'Added Isotonic Calibration and a cost-sensitive policy threshold optimizer comparing friction vs. chargeback costs.',
      'Built the FastAPI risk API and Next.js analyst dashboard displaying TreeSHAP-weighted explainability signals.',
    ],
    architectureSummary:
      'Stage 1 (Model D LightGBM) feeds Stage 2 (SQLite multi-entity graph -> PyTorch GraphSAGE + Leiden + Isolation Forest -> Stacked Logistic Fusion -> Isotonic Calibration -> Cost Policy Optimizer) exposed through FastAPI and a Next.js risk console.',
    architectureStages: [
      {
        title: 'Tabular Baseline',
        nodes: [
          { id: 'lgbm', label: 'Model D LightGBM', sublabel: '408 Leakage-Free Features' },
        ],
      },
      {
        title: 'Graph & Fusion',
        nodes: [
          { id: 'sql', label: 'SQLite Entity Graph', sublabel: 'Multi-Entity Schema' },
          { id: 'gnn', label: 'GraphSAGE GNN', sublabel: '0.18020 PR-AUC', accent: true },
          { id: 'fuse', label: 'Stacked Fusion', sublabel: 'Leiden + Isolation Forest' },
        ],
      },
      {
        title: 'Calibration & UI',
        nodes: [
          { id: 'cal', label: 'Isotonic + Policy', sublabel: '1.4% ECE Cost Matrix', accent: true },
          { id: 'ui', label: 'FastAPI + Next.js', sublabel: 'Analyst Risk Console' },
        ],
      },
    ],
    technicalImplementation: [
      {
        topic: 'Multi-Entity GraphSAGE Aggregation',
        summary:
          'Models shared payment/entity relationships in SQLite and trains a PyTorch GraphSAGE neighbor aggregation layer.',
      },
      {
        topic: 'Isotonic Calibration & Cost Policy',
        summary:
          'Calibrates model scores to empirical probabilities (1.4% ECE reported) before optimizing ALLOW / REVIEW / BLOCK cutoffs against INR chargeback vs. friction cost matrices.',
      },
    ],
    engineeringDecisions: [
      {
        title: 'Cost-Sensitive Thresholding vs. F1 Optimization',
        decision:
          'Optimize decision boundaries against business cost matrices after probability calibration.',
        tradeoff:
          'Requires explicit friction/chargeback cost assumptions, but aligns automated ALLOW/REVIEW/BLOCK decisions with financial risk.',
      },
    ],
    reliabilityAndFailureHandling: [
      'Leakage-free chronological train/test splits prevent future-target leakage in historical feature aggregation.',
      'Server-side routing separates deterministic review thresholds from frontend UI display.',
    ],
    engineeringChallenges: [
      {
        title: 'Comparing Model Ranking Quality vs. Operational Expected Loss',
        problem:
          'While GraphSAGE achieved the highest ranking PR-AUC (0.18020), operating thresholds still determined actual expected loss and false-positive friction.',
        resolution:
          'Tracked both ranking metrics (PR-AUC / ROC-AUC) and calibrated expected INR loss across every evolutionary stage.',
      },
    ],
    testingAndEvaluation: [
      'Evaluated on offline historical buildathon CSV datasets (does not represent live Razorpay production traffic).',
      'Baseline Model D on 15% held-out split (88,581 transactions): +$144,893.32 simulated net loss avoided at 2.94% FPR.',
      'Chronological split progression: GraphSAGE GNN reached 0.18020 PR-AUC / 0.78122 ROC-AUC; Stacked Fusion + Cost Policy reduced simulated Expected Loss from INR 644,603.31 (GBD baseline) to INR 143,417.88 at 3.578% FPR (1.4% ECE).',
    ],
    verifiedResults: [
      'Verified offline experimental progression across 5 documented model stages in the buildathon monorepo.',
    ],
    limitationsAndNextSteps: [
      'Buildathon prototype trained and evaluated solely on static historical datasets; no live payment-gateway deployment or streaming drift monitoring.',
    ],
    lessonsLearned: [
      'Calibration is a prerequisite before using classifier probabilities inside financial cost-optimization formulas.',
    ],
  },
  {
    slug: 'training-wheels',
    title: 'Training Wheels',
    shortTitle: 'Training Wheels',
    homepageSummary:
      'Freelance full-stack AI e-learning and interview prep platform with NextAuth, Firebase, and n8n automation.',
    cardSummary:
      'Deployed full-stack AI e-learning and interview preparation platform built with Next.js, React, TypeScript, Firebase, NextAuth, REST/serverless APIs, OpenAI/Claude, HeyGen, and n8n.',
    category: 'Full-Stack Engineering',
    homepageCategoryLabel: 'Full-Stack',
    icon: 'layers',
    featured: false,
    status: 'Publicly Deployed',
    deploymentType: 'Publicly Deployed',
    timeline: 'May - Jul 2025 (Freelance)',
    liveDemoUrl: 'https://www.trainingwheels.in/',
    liveDemoNote:
      'Public website verified online (HTTP 200); source repository is private client freelance work.',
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
    overview:
      'Training Wheels is a deployed AI-powered e-learning and interview preparation platform delivered as a freelance full-stack engagement (May - July 2025). This case study focuses on its system architecture, authentication, API design, and workflow automation; individual freelance responsibilities are detailed on the About and Journey pages.',
    problemStatement:
      'Learners preparing for technical interviews needed an integrated platform combining structured progress tracking, personalized roadmaps, resume feedback, and interactive mock interviews without fragmented manual steps between frontend state, user sessions, and asynchronous AI jobs.',
    solution:
      'Architected a Next.js + React + TypeScript application styled with Tailwind CSS, combining NextAuth and Firebase for authentication and user state, RESTful APIs and Firebase Functions for backend services, OpenAI/Claude APIs and HeyGen for intelligent learning modules, and n8n for automated workflow orchestration.',
    individualContributions: [
      'Architected end-to-end frontend and backend data flows connecting Next.js App Router views with Firebase Firestore, Firebase Functions, and NextAuth session boundaries.',
      'Structured RESTful API handlers and serverless triggers for resume evaluation, adaptive roadmaps, quiz generation, and progress persistence.',
      'Integrated OpenAI and Claude model calls alongside HeyGen conversational media and n8n orchestration pipelines.',
    ],
    architectureSummary:
      'A responsive Next.js / React / TypeScript frontend communicates with NextAuth + Firebase authentication layers, RESTful API routes, and serverless Firebase Functions, orchestrating OpenAI/Claude inference, HeyGen sessions, and n8n webhook pipelines.',
    architectureStages: [
      {
        title: 'Client & Auth',
        nodes: [
          { id: 'next', label: 'Next.js + React + TS', sublabel: 'Tailwind CSS UI' },
          { id: 'auth', label: 'NextAuth & Firebase', sublabel: 'Session & User State' },
        ],
      },
      {
        title: 'Backend & Automation',
        nodes: [
          { id: 'api', label: 'REST APIs & Functions', sublabel: 'Firebase Functions + Firestore' },
          { id: 'n8n', label: 'n8n Orchestration', sublabel: 'Automated Workflows', accent: true },
        ],
      },
      {
        title: 'AI Services',
        nodes: [
          { id: 'llm', label: 'OpenAI & Claude APIs', sublabel: 'Resume, Quizzes, Roadmaps' },
          { id: 'hg', label: 'HeyGen Integration', sublabel: 'Interview Simulations' },
        ],
      },
    ],
    technicalImplementation: [
      {
        topic: 'Authentication & User State',
        summary:
          'Combined NextAuth session flows with Firebase Auth and Firestore persistence to gate protected learning roadmaps, progress tracking, and interview sessions.',
      },
      {
        topic: 'RESTful APIs & Serverless Functions',
        summary:
          'Built REST endpoints and Firebase Functions handling dynamic quiz generation, resume parsing inputs, and real-time feedback payloads.',
      },
      {
        topic: 'n8n Workflow Automation',
        summary:
          'Offloaded multi-step background orchestration and notification/sync triggers to n8n workflows, reducing manual operational steps.',
      },
      {
        topic: 'AI & Conversational Integrations',
        summary:
          'Connected OpenAI and Claude APIs for resume analysis and roadmaps alongside HeyGen integration for interactive interview practice.',
      },
    ],
    engineeringDecisions: [
      {
        title: 'NextAuth + Firebase Serverless vs. Custom Stateful Backend',
        decision:
          'Pair Next.js API routes and Firebase Functions with NextAuth and n8n workflow orchestration.',
        tradeoff:
          'Trades custom container control for faster solo delivery, managed authentication, and minimal server maintenance.',
      },
    ],
    reliabilityAndFailureHandling: [
      'Auth-gated API boundaries via NextAuth and Firebase security rules.',
      'Asynchronous workflow decoupling via n8n and serverless functions to isolate long-running AI tasks from UI navigation.',
    ],
    engineeringChallenges: [
      {
        title: 'Coordinating Multi-Provider Conversational & Document Pipelines',
        problem:
          'Synchronizing resume parsing, quiz state, progress tracking, and external conversational APIs cleanly inside serverless request lifecycles.',
        resolution:
          'Split synchronous request validation in REST/Firebase Functions from multi-step asynchronous execution orchestrated in n8n.',
      },
    ],
    testingAndEvaluation: [
      'Live site availability verified via HTTP 200 check at trainingwheels.in; internal test coverage and production usage metrics are private to the client platform.',
    ],
    verifiedResults: [
      'Shipped live full-stack modules powering AI interview practice, personalized learning roadmaps, progress tracking, resume analysis, and n8n automation.',
    ],
    limitationsAndNextSteps: [
      'Client source repository is private; public case study reflects verified architecture and freelance deliverables without fabricating user metrics.',
    ],
    lessonsLearned: [
      'Clear separation between authentication boundaries, REST/serverless handlers, and workflow orchestration simplifies iterating on multi-provider AI products.',
    ],
  },
];

export const FEATURED_PROJECTS = PROJECTS.filter((project) => project.featured);

export function getProjectBySlug(slug: string): ProjectCaseStudy | undefined {
  return PROJECTS.find((project) => project.slug === slug);
}
