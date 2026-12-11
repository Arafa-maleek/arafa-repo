import type { ProjectDiagramId } from '../data/portfolio';

interface ProjectArchitectureDiagramProps {
  diagramId: ProjectDiagramId;
}

const NODE_BASE =
  'fill-white dark:fill-[#141418] stroke-zinc-300 dark:stroke-zinc-700';
const NODE_ACCENT =
  'fill-emerald-50 dark:fill-emerald-950/50 stroke-emerald-700 dark:stroke-emerald-500/80';
const GROUP_BOX =
  'fill-zinc-100/70 dark:fill-zinc-900/50 stroke-zinc-300 dark:stroke-zinc-800';
const LINE_BASE = 'stroke-zinc-400 dark:stroke-zinc-600';
const LINE_ACCENT = 'stroke-emerald-700 dark:stroke-emerald-400';
const TEXT_TITLE =
  'fill-zinc-950 dark:fill-zinc-100 font-mono text-[11.5px] font-medium';
const TEXT_ACCENT_TITLE =
  'fill-emerald-950 dark:fill-emerald-200 font-mono text-[11.5px] font-medium';
const TEXT_SUB = 'fill-zinc-600 dark:fill-zinc-400 font-mono text-[9.5px]';
const TEXT_ACCENT_SUB =
  'fill-emerald-800 dark:fill-emerald-400/90 font-mono text-[9.5px]';

function ArrowDefs({ idPrefix }: { idPrefix: string }) {
  return (
    <defs>
      <marker
        id={`${idPrefix}-arrow-muted`}
        viewBox="0 0 10 10"
        refX="8"
        refY="5"
        markerWidth="6"
        markerHeight="6"
        orient="auto-start-reverse"
      >
        <path
          d="M 1 1.5 L 8.5 5 L 1 8.5 z"
          className="fill-zinc-400 dark:fill-zinc-600"
        />
      </marker>
      <marker
        id={`${idPrefix}-arrow-accent`}
        viewBox="0 0 10 10"
        refX="8"
        refY="5"
        markerWidth="6"
        markerHeight="6"
        orient="auto-start-reverse"
      >
        <path
          d="M 1 1.5 L 8.5 5 L 1 8.5 z"
          className="fill-emerald-700 dark:fill-emerald-400"
        />
      </marker>
    </defs>
  );
}

export function ProjectArchitectureDiagram({
  diagramId,
}: ProjectArchitectureDiagramProps) {
  if (diagramId === 'farmerhub') {
    return (
      <svg
        viewBox="0 0 760 256"
        role="img"
        aria-label="FarmerHub offline-first data sync, LightGBM spoilage scoring, Gemini 2.5 Flash advisory, and local-language voice pipeline architecture"
        className="w-full h-auto block"
      >
        <ArrowDefs idPrefix="fh" />

        {/* Group outline: AI & Risk Core */}
        <rect
          x="372"
          y="22"
          width="174"
          height="212"
          rx="12"
          strokeDasharray="4 4"
          strokeWidth="1.25"
          className={GROUP_BOX}
        />
        <text x="459" y="44" textAnchor="middle" className={TEXT_SUB}>
          Advisory Core
        </text>

        {/* Channel Nodes */}
        <rect x="18" y="46" width="146" height="66" rx="10" strokeWidth="1.25" className={NODE_BASE} />
        <text x="91" y="74" textAnchor="middle" className={TEXT_TITLE}>
          Syncable Web App
        </text>
        <text x="91" y="93" textAnchor="middle" className={TEXT_SUB}>
          Local Offline Cache
        </text>

        <rect x="18" y="144" width="146" height="66" rx="10" strokeWidth="1.25" className={NODE_BASE} />
        <text x="91" y="172" textAnchor="middle" className={TEXT_TITLE}>
          USSD Gateway
        </text>
        <text x="91" y="191" textAnchor="middle" className={TEXT_SUB}>
          Feature-Phone Flow
        </text>

        {/* Delta Sync Bridge */}
        <rect x="204" y="95" width="130" height="66" rx="10" strokeWidth="1.4" className={NODE_ACCENT} />
        <text x="269" y="123" textAnchor="middle" className={TEXT_ACCENT_TITLE}>
          Delta Sync Layer
        </text>
        <text x="269" y="142" textAnchor="middle" className={TEXT_ACCENT_SUB}>
          Queue &amp; Reconcile
        </text>

        {/* Inference Nodes */}
        <rect x="392" y="60" width="134" height="66" rx="10" strokeWidth="1.25" className={NODE_BASE} />
        <text x="459" y="88" textAnchor="middle" className={TEXT_TITLE}>
          LightGBM Model
        </text>
        <text x="459" y="107" textAnchor="middle" className={TEXT_SUB}>
          Storage Risk Score
        </text>

        <rect x="392" y="146" width="134" height="66" rx="10" strokeWidth="1.4" className={NODE_ACCENT} />
        <text x="459" y="174" textAnchor="middle" className={TEXT_ACCENT_TITLE}>
          Gemini 2.5 Flash
        </text>
        <text x="459" y="193" textAnchor="middle" className={TEXT_ACCENT_SUB}>
          Actionable Advisory
        </text>

        {/* Output Speech Node */}
        <rect x="582" y="95" width="160" height="66" rx="10" strokeWidth="1.4" className={NODE_ACCENT} />
        <text x="662" y="123" textAnchor="middle" className={TEXT_ACCENT_TITLE}>
          Voice Guidance
        </text>
        <text x="662" y="142" textAnchor="middle" className={TEXT_ACCENT_SUB}>
          Gemini &amp; Meta MMS-TTS
        </text>

        {/* Connectors */}
        <path
          d="M 164 79 H 184 V 118 H 201"
          fill="none"
          strokeWidth="1.4"
          markerEnd="url(#fh-arrow-accent)"
          className={LINE_ACCENT}
        />
        <path
          d="M 164 177 H 184 V 138 H 201"
          fill="none"
          strokeWidth="1.4"
          markerEnd="url(#fh-arrow-accent)"
          className={LINE_ACCENT}
        />
        <path
          d="M 334 118 H 360 V 93 H 389"
          fill="none"
          strokeWidth="1.35"
          markerEnd="url(#fh-arrow-muted)"
          className={LINE_BASE}
        />
        <path
          d="M 334 138 H 360 V 179 H 389"
          fill="none"
          strokeWidth="1.4"
          markerEnd="url(#fh-arrow-accent)"
          className={LINE_ACCENT}
        />
        <path
          d="M 459 126 V 143"
          fill="none"
          strokeWidth="1.35"
          markerEnd="url(#fh-arrow-accent)"
          className={LINE_ACCENT}
        />
        <path
          d="M 526 179 H 560 V 128 H 579"
          fill="none"
          strokeWidth="1.4"
          markerEnd="url(#fh-arrow-accent)"
          className={LINE_ACCENT}
        />
      </svg>
    );
  }

  if (diagramId === 'ledgerengine') {
    return (
      <svg
        viewBox="0 0 760 236"
        role="img"
        aria-label="LedgerEngine FastAPI request lifecycle from API key header authentication through latency-auditing decorator, Pydantic validation, settlement engine, and ledger store"
        className="w-full h-auto block"
      >
        <ArrowDefs idPrefix="le" />

        {/* FastAPI Boundary */}
        <rect
          x="146"
          y="24"
          width="454"
          height="136"
          rx="12"
          strokeDasharray="4 4"
          strokeWidth="1.25"
          className={GROUP_BOX}
        />
        <text x="373" y="46" textAnchor="middle" className={TEXT_SUB}>
          FastAPI Request Guard &amp; Settlement Pipeline
        </text>

        {/* Nodes */}
        <rect x="14" y="68" width="104" height="66" rx="10" strokeWidth="1.25" className={NODE_BASE} />
        <text x="66" y="96" textAnchor="middle" className={TEXT_TITLE}>
          REST Client
        </text>
        <text x="66" y="114" textAnchor="middle" className={TEXT_SUB}>
          JSON + Key
        </text>

        <rect x="164" y="68" width="124" height="66" rx="10" strokeWidth="1.4" className={NODE_ACCENT} />
        <text x="226" y="96" textAnchor="middle" className={TEXT_ACCENT_TITLE}>
          API Key Guard
        </text>
        <text x="226" y="114" textAnchor="middle" className={TEXT_ACCENT_SUB}>
          Header Auth
        </text>

        <rect x="311" y="68" width="126" height="66" rx="10" strokeWidth="1.25" className={NODE_BASE} />
        <text x="374" y="96" textAnchor="middle" className={TEXT_TITLE}>
          Audit Decorator
        </text>
        <text x="374" y="114" textAnchor="middle" className={TEXT_SUB}>
          Latency Timing
        </text>

        <rect x="460" y="68" width="124" height="66" rx="10" strokeWidth="1.4" className={NODE_ACCENT} />
        <text x="522" y="96" textAnchor="middle" className={TEXT_ACCENT_TITLE}>
          Pydantic Schema
        </text>
        <text x="522" y="114" textAnchor="middle" className={TEXT_ACCENT_SUB}>
          Strict Validation
        </text>

        <rect x="628" y="68" width="118" height="66" rx="10" strokeWidth="1.25" className={NODE_BASE} />
        <text x="687" y="96" textAnchor="middle" className={TEXT_TITLE}>
          Ledger Core
        </text>
        <text x="687" y="114" textAnchor="middle" className={TEXT_SUB}>
          Settle &amp; Record
        </text>

        {/* Early Reject Line */}
        <path
          d="M 226 134 V 192 H 66 V 137"
          fill="none"
          strokeWidth="1.25"
          strokeDasharray="4 3"
          markerEnd="url(#le-arrow-muted)"
          className={LINE_BASE}
        />
        <path
          d="M 522 134 V 192 H 226"
          fill="none"
          strokeWidth="1.25"
          strokeDasharray="4 3"
          className={LINE_BASE}
        />
        <text x="374" y="212" textAnchor="middle" className={TEXT_SUB}>
          Early rejection (401 Unauthorized / 422 Schema Mismatch) before state mutation
        </text>

        {/* Forward Connectors */}
        <path
          d="M 118 101 H 161"
          fill="none"
          strokeWidth="1.4"
          markerEnd="url(#le-arrow-accent)"
          className={LINE_ACCENT}
        />
        <path
          d="M 288 101 H 308"
          fill="none"
          strokeWidth="1.4"
          markerEnd="url(#le-arrow-accent)"
          className={LINE_ACCENT}
        />
        <path
          d="M 437 101 H 457"
          fill="none"
          strokeWidth="1.4"
          markerEnd="url(#le-arrow-accent)"
          className={LINE_ACCENT}
        />
        <path
          d="M 584 101 H 625"
          fill="none"
          strokeWidth="1.4"
          markerEnd="url(#le-arrow-accent)"
          className={LINE_ACCENT}
        />
      </svg>
    );
  }

  if (diagramId === 'study-assistant') {
    return (
      <svg
        viewBox="0 0 760 256"
        role="img"
        aria-label="Multimodal Student Study and Research Assistant architecture routing inputs through Gemini API into Socratic Chat Reply and interactive Study Board synced to browser LocalStorage"
        className="w-full h-auto block"
      >
        <ArrowDefs idPrefix="sa" />

        {/* Input */}
        <rect x="22" y="64" width="152" height="72" rx="10" strokeWidth="1.25" className={NODE_BASE} />
        <text x="98" y="95" textAnchor="middle" className={TEXT_TITLE}>
          Study Context
        </text>
        <text x="98" y="114" textAnchor="middle" className={TEXT_SUB}>
          Notes &amp; Prompts
        </text>

        {/* Reasoning Layer */}
        <rect x="218" y="64" width="166" height="72" rx="10" strokeWidth="1.4" className={NODE_ACCENT} />
        <text x="301" y="95" textAnchor="middle" className={TEXT_ACCENT_TITLE}>
          Gemini API Layer
        </text>
        <text x="301" y="114" textAnchor="middle" className={TEXT_ACCENT_SUB}>
          Google AI Studio Tuned
        </text>

        {/* Dual Workspace Surfaces */}
        <rect x="444" y="24" width="292" height="66" rx="10" strokeWidth="1.25" className={NODE_BASE} />
        <text x="590" y="52" textAnchor="middle" className={TEXT_TITLE}>
          Socratic Chat Reply Tutor
        </text>
        <text x="590" y="71" textAnchor="middle" className={TEXT_SUB}>
          Guided Follow-Up Questions
        </text>

        <rect x="444" y="108" width="292" height="66" rx="10" strokeWidth="1.4" className={NODE_ACCENT} />
        <text x="590" y="136" textAnchor="middle" className={TEXT_ACCENT_TITLE}>
          Interactive Study Board
        </text>
        <text x="590" y="155" textAnchor="middle" className={TEXT_ACCENT_SUB}>
          Automated Quizzes &amp; Exam-Trap Summaries
        </text>

        {/* LocalStorage Spanning Layer */}
        <rect x="218" y="198" width="518" height="44" rx="10" strokeWidth="1.25" className={NODE_BASE} />
        <text x="477" y="224" textAnchor="middle" className={TEXT_SUB}>
          Browser LocalStorage — Persistent Transcripts, Quizzes &amp; Session Hydration
        </text>

        {/* Connectors */}
        <path
          d="M 174 100 H 215"
          fill="none"
          strokeWidth="1.4"
          markerEnd="url(#sa-arrow-accent)"
          className={LINE_ACCENT}
        />
        <path
          d="M 384 88 H 414 V 57 H 441"
          fill="none"
          strokeWidth="1.4"
          markerEnd="url(#sa-arrow-accent)"
          className={LINE_ACCENT}
        />
        <path
          d="M 384 112 H 414 V 141 H 441"
          fill="none"
          strokeWidth="1.4"
          markerEnd="url(#sa-arrow-accent)"
          className={LINE_ACCENT}
        />
        <path
          d="M 301 139 V 195"
          fill="none"
          strokeWidth="1.25"
          markerStart="url(#sa-arrow-muted)"
          markerEnd="url(#sa-arrow-muted)"
          className={LINE_BASE}
        />
        <path
          d="M 590 177 V 195"
          fill="none"
          strokeWidth="1.25"
          markerStart="url(#sa-arrow-muted)"
          markerEnd="url(#sa-arrow-muted)"
          className={LINE_BASE}
        />
      </svg>
    );
  }

  return (
    <svg
      viewBox="0 0 760 256"
      role="img"
      aria-label="Modular Task Management web app and scheduler.py CLI connecting to a multi-file FastAPI engine and OpenAI API prioritization service"
      className="w-full h-auto block"
    >
      <ArrowDefs idPrefix="tc" />

      {/* Interfaces */}
      <rect x="20" y="34" width="166" height="66" rx="10" strokeWidth="1.25" className={NODE_BASE} />
      <text x="103" y="62" textAnchor="middle" className={TEXT_TITLE}>
        Web Task Board
      </text>
      <text x="103" y="81" textAnchor="middle" className={TEXT_SUB}>
        HTML / CSS Client
      </text>

      <rect x="20" y="138" width="166" height="66" rx="10" strokeWidth="1.4" className={NODE_ACCENT} />
      <text x="103" y="166" textAnchor="middle" className={TEXT_ACCENT_TITLE}>
        scheduler.py CLI
      </text>
      <text x="103" y="185" textAnchor="middle" className={TEXT_ACCENT_SUB}>
        Terminal Workflow
      </text>

      {/* Multi-file FastAPI Engine */}
      <rect
        x="246"
        y="24"
        width="284"
        height="118"
        rx="12"
        strokeWidth="1.4"
        className={NODE_ACCENT}
      />
      <text x="388" y="50" textAnchor="middle" className={TEXT_ACCENT_TITLE}>
        Multi-File FastAPI Engine
      </text>

      <rect x="264" y="68" width="76" height="54" rx="7" strokeWidth="1.15" className={NODE_BASE} />
      <text x="302" y="99" textAnchor="middle" className={TEXT_SUB}>
        Routers
      </text>

      <rect x="350" y="68" width="76" height="54" rx="7" strokeWidth="1.15" className={NODE_BASE} />
      <text x="388" y="99" textAnchor="middle" className={TEXT_SUB}>
        Schemas
      </text>

      <rect x="436" y="68" width="76" height="54" rx="7" strokeWidth="1.15" className={NODE_BASE} />
      <text x="474" y="99" textAnchor="middle" className={TEXT_SUB}>
        Services
      </text>

      {/* OpenAI Priority Assistant */}
      <rect x="246" y="176" width="284" height="56" rx="10" strokeWidth="1.25" className={NODE_BASE} />
      <text x="388" y="201" textAnchor="middle" className={TEXT_TITLE}>
        OpenAI API Scheduler
      </text>
      <text x="388" y="218" textAnchor="middle" className={TEXT_SUB}>
        Priority Ordering &amp; Time Blocks
      </text>

      {/* Task Repository */}
      <rect x="588" y="50" width="152" height="66" rx="10" strokeWidth="1.25" className={NODE_BASE} />
      <text x="664" y="78" textAnchor="middle" className={TEXT_TITLE}>
        Task Store
      </text>
      <text x="664" y="97" textAnchor="middle" className={TEXT_SUB}>
        Structured Records
      </text>

      {/* Connectors */}
      <path
        d="M 186 67 H 243"
        fill="none"
        strokeWidth="1.4"
        markerEnd="url(#tc-arrow-accent)"
        className={LINE_ACCENT}
      />
      <path
        d="M 186 171 H 216 V 98 H 243"
        fill="none"
        strokeWidth="1.35"
        markerEnd="url(#tc-arrow-muted)"
        className={LINE_BASE}
      />
      <path
        d="M 186 184 H 216 V 204 H 243"
        fill="none"
        strokeWidth="1.4"
        markerEnd="url(#tc-arrow-accent)"
        className={LINE_ACCENT}
      />
      <path
        d="M 388 145 V 173"
        fill="none"
        strokeWidth="1.25"
        markerStart="url(#tc-arrow-muted)"
        markerEnd="url(#tc-arrow-muted)"
        className={LINE_BASE}
      />
      <path
        d="M 530 83 H 585"
        fill="none"
        strokeWidth="1.4"
        markerEnd="url(#tc-arrow-accent)"
        className={LINE_ACCENT}
      />
    </svg>
  );
}
