import { useState } from 'react'
import { Activity, AlertTriangle, CheckCircle2, Database, GitBranch, Lock, Network, Shield, TrendingUp } from 'lucide-react'
import { ProjectItem } from '../data/portfolioData'

const AGENTSHIELD_PIPELINE = [
  { id: 'agent', title: 'AI Agent', sub: 'LangGraph LLM Node', status: 'Active', detail: 'Autonomous agent plans and selects external tools during execution.' },
  { id: 'tool', title: 'Tool Access', sub: 'External API / FS Call', status: 'Intercepted', detail: 'Tool invocation request is routed through the governance boundary.' },
  { id: 'monitor', title: 'Monitoring Layer', sub: 'FastAPI Telemetry', status: 'Inspecting', detail: 'FastAPI monitoring layer captures parameters, context, and execution trace.' },
  { id: 'perm', title: 'Permission Check', sub: 'Neo4j Policy Graph', status: 'Enforced', detail: 'Validates agent-tool permissions against Neo4j relationship policies.' },
  { id: 'detect', title: 'Activity Detection', sub: 'Unsafe / Anomaly Flag', status: 'Verified', detail: 'Flags unauthorized or suspicious tool behavior in real time.' },
  { id: 'dash', title: 'Security Dashboard', sub: 'PostgreSQL Audit Trail', status: 'Logged', detail: 'Persists execution records in PostgreSQL for governance visibility.' },
]

export function AgentShieldVisual() {
  const [activeStep, setActiveStep] = useState(3)
  const currentStep = AGENTSHIELD_PIPELINE[activeStep] ?? AGENTSHIELD_PIPELINE[0]

  return (
    <div className="relative flex h-full flex-col justify-between rounded-lg border border-white/[0.08] bg-[#0B0D14] p-4 sm:p-5">
      <div className="mb-3 flex items-center justify-between border-b border-white/[0.06] pb-3">
        <div className="flex items-center gap-2 font-mono text-[11px] tracking-[0.14em] text-[#8B5CF6] uppercase">
          <Shield className="h-3.5 w-3.5" />
          <span>Governance Pipeline Architecture</span>
        </div>
        <span className="rounded border border-[#8B5CF6]/30 bg-[#8B5CF6]/10 px-2 py-0.5 font-mono text-[10px] text-[#F5F5F7]">
          Interactive Flow
        </span>
      </div>

      {/* Pipeline Steps */}
      <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
        {AGENTSHIELD_PIPELINE.map((step, index) => {
          const isSelected = activeStep === index
          return (
            <button
              key={step.id}
              type="button"
              onClick={() => setActiveStep(index)}
              onMouseEnter={() => setActiveStep(index)}
              className={`flex items-center justify-between rounded-md border px-3 py-2 text-left transition-all ${
                isSelected
                  ? 'border-[#8B5CF6]/60 bg-[#8B5CF6]/12'
                  : 'border-white/[0.07] bg-[#12151D]/80 hover:border-white/15'
              }`}
            >
              <div className="min-w-0">
                <div className="flex items-center gap-2">
                  <span className="font-mono text-[10px] text-[#8B5CF6]">0{index + 1}</span>
                  <span className="truncate font-display text-xs font-medium text-[#F5F5F7]">
                    {step.title}
                  </span>
                </div>
                <p className="mt-0.5 truncate pl-5 font-mono text-[10px] text-[#A3A6B5]">
                  {step.sub}
                </p>
              </div>
              <span
                className={`ml-2 shrink-0 rounded px-1.5 py-0.5 font-mono text-[9px] uppercase ${
                  isSelected
                    ? 'bg-[#8B5CF6]/25 text-[#F5F5F7]'
                    : 'bg-white/[0.04] text-[#A3A6B5]'
                }`}
              >
                {step.status}
              </span>
            </button>
          )
        })}
      </div>

      {/* Active Stage Readout */}
      <div className="mt-3 rounded border border-[#8B5CF6]/25 bg-[#12151D]/90 px-3 py-2 font-mono text-[11px] text-[#A3A6B5]">
        <span className="text-[#8B5CF6]">0{activeStep + 1} // {currentStep.title}:</span>{' '}
        <span className="text-[#F5F5F7]/90">{currentStep.detail}</span>
      </div>

      {/* Interconnected Graph Footer */}
      <div className="mt-4 grid grid-cols-3 gap-2 border-t border-white/[0.06] pt-3">
        <div className="flex items-center gap-2 rounded border border-white/[0.06] bg-[#12151D]/70 px-2.5 py-2">
          <Lock className="h-3.5 w-3.5 shrink-0 text-[#8B5CF6]" />
          <div className="min-w-0">
            <div className="truncate font-mono text-[10px] text-[#F5F5F7]">Policy Gate</div>
            <div className="truncate font-mono text-[9px] text-[#A3A6B5]">Tool Scope</div>
          </div>
        </div>
        <div className="flex items-center gap-2 rounded border border-white/[0.06] bg-[#12151D]/70 px-2.5 py-2">
          <Network className="h-3.5 w-3.5 shrink-0 text-[#63D9E8]" />
          <div className="min-w-0">
            <div className="truncate font-mono text-[10px] text-[#F5F5F7]">Neo4j Graph</div>
            <div className="truncate font-mono text-[9px] text-[#A3A6B5]">Agent ↔ Tool</div>
          </div>
        </div>
        <div className="flex items-center gap-2 rounded border border-white/[0.06] bg-[#12151D]/70 px-2.5 py-2">
          <Database className="h-3.5 w-3.5 shrink-0 text-[#4D8DFF]" />
          <div className="min-w-0">
            <div className="truncate font-mono text-[10px] text-[#F5F5F7]">PostgreSQL</div>
            <div className="truncate font-mono text-[9px] text-[#A3A6B5]">Audit Logs</div>
          </div>
        </div>
      </div>
    </div>
  )
}

export function SupplyChainXVisual() {
  const [selectedNode, setSelectedNode] = useState<'forecast' | 'inventory' | 'supplier'>('forecast')

  return (
    <div className="flex h-full flex-col justify-between rounded-lg border border-white/[0.08] bg-[#0B0D14] p-4 sm:p-5">
      <div className="mb-3 flex items-center justify-between border-b border-white/[0.06] pb-3">
        <div className="flex items-center gap-2 font-mono text-[11px] tracking-[0.14em] text-[#4D8DFF] uppercase">
          <TrendingUp className="h-3.5 w-3.5" />
          <span>Intelligence Console Concept</span>
        </div>
        <span className="font-mono text-[10px] text-[#A3A6B5]/80">Abstract Model Flow</span>
      </div>

      {/* Mode Switcher */}
      <div className="mb-3 grid grid-cols-3 gap-1.5">
        {[
          { id: 'forecast', label: 'Demand Curve' },
          { id: 'inventory', label: 'Inventory Plan' },
          { id: 'supplier', label: 'Supplier Graph' },
        ].map((tab) => (
          <button
            key={tab.id}
            type="button"
            onClick={() => setSelectedNode(tab.id as typeof selectedNode)}
            className={`rounded border px-2 py-1 font-mono text-[10px] transition-colors ${
              selectedNode === tab.id
                ? 'border-[#4D8DFF]/60 bg-[#4D8DFF]/15 text-[#F5F5F7]'
                : 'border-white/[0.07] bg-[#12151D] text-[#A3A6B5] hover:text-[#F5F5F7]'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Abstract SVG Visualization */}
      <div className="relative flex-1 rounded-md border border-white/[0.06] bg-[#12151D]/60 p-3">
        {selectedNode === 'forecast' && (
          <div className="flex h-full flex-col justify-between">
            <div className="flex items-center justify-between font-mono text-[10px] text-[#A3A6B5]">
              <span>XGBoost · Scikit-learn Horizon</span>
              <span className="text-[#4D8DFF]">FastAPI + Redis</span>
            </div>
            <svg viewBox="0 0 280 96" className="my-2 h-24 w-full overflow-visible" aria-hidden="true">
              <defs>
                <linearGradient id="scxFill" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#4D8DFF" stopOpacity="0.28" />
                  <stop offset="100%" stopColor="#4D8DFF" stopOpacity="0" />
                </linearGradient>
              </defs>
              <line x1="0" y1="78" x2="280" y2="78" stroke="rgba(255,255,255,0.08)" strokeDasharray="3 3" />
              <line x1="0" y1="42" x2="280" y2="42" stroke="rgba(255,255,255,0.06)" strokeDasharray="3 3" />
              <path
                d="M 6 68 C 44 62, 62 38, 96 46 C 128 54, 152 24, 188 28 C 222 32, 246 14, 274 18 L 274 88 L 6 88 Z"
                fill="url(#scxFill)"
              />
              <path
                d="M 6 68 C 44 62, 62 38, 96 46 C 128 54, 152 24, 188 28 C 222 32, 246 14, 274 18"
                fill="none"
                stroke="#4D8DFF"
                strokeWidth="2"
              />
              <path
                d="M 188 28 C 220 20, 248 26, 274 12"
                fill="none"
                stroke="#63D9E8"
                strokeDasharray="4 3"
                strokeWidth="1.75"
              />
              <circle cx="188" cy="28" r="3.5" fill="#63D9E8" />
              <circle cx="274" cy="18" r="3" fill="#4D8DFF" />
            </svg>
            <div className="flex justify-between font-mono text-[9px] text-[#A3A6B5]/80">
              <span>Historical Demand</span>
              <span>Predicted Window</span>
            </div>
          </div>
        )}

        {selectedNode === 'inventory' && (
          <div className="flex h-full flex-col justify-between gap-2.5">
            <div className="flex items-center justify-between font-mono text-[10px] text-[#A3A6B5]">
              <span>Inventory Optimization Signals</span>
              <span className="text-[#63D9E8]">Sample Allocation</span>
            </div>
            <div className="space-y-2 py-1">
              {[
                { label: 'Tier-A SKUs', width: '78%', tag: 'Optimal' },
                { label: 'Safety Buffer', width: '54%', tag: 'Balanced' },
                { label: 'Reorder Queue', width: '36%', tag: 'Monitored' },
              ].map((row) => (
                <div key={row.label} className="space-y-1">
                  <div className="flex justify-between font-mono text-[10px]">
                    <span className="text-[#F5F5F7]">{row.label}</span>
                    <span className="text-[#A3A6B5]">{row.tag}</span>
                  </div>
                  <div className="h-1.5 w-full overflow-hidden rounded-full bg-white/[0.06]">
                    <div
                      className="h-full rounded-full bg-gradient-to-r from-[#4D8DFF] to-[#63D9E8]"
                      style={{ width: row.width }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {selectedNode === 'supplier' && (
          <div className="flex h-full flex-col justify-between">
            <div className="flex items-center justify-between font-mono text-[10px] text-[#A3A6B5]">
              <span>Neo4j Supplier Risk Topology</span>
              <span className="text-[#8B5CF6]">Graph Relations</span>
            </div>
            <svg viewBox="0 0 260 94" className="my-1 h-24 w-full" aria-hidden="true">
              <line x1="130" y1="47" x2="48" y2="22" stroke="rgba(99,217,232,0.4)" strokeWidth="1.2" />
              <line x1="130" y1="47" x2="48" y2="74" stroke="rgba(77,141,255,0.4)" strokeWidth="1.2" />
              <line x1="130" y1="47" x2="212" y2="22" stroke="rgba(139,92,246,0.45)" strokeWidth="1.2" />
              <line x1="130" y1="47" x2="212" y2="74" stroke="rgba(77,141,255,0.4)" strokeWidth="1.2" />
              <circle cx="130" cy="47" r="14" fill="#12151D" stroke="#4D8DFF" strokeWidth="1.5" />
              <text x="130" y="50" textAnchor="middle" fill="#F5F5F7" fontSize="8" fontFamily="monospace">
                HUB
              </text>
              {[
                { x: 48, y: 22, label: 'S1', color: '#63D9E8' },
                { x: 48, y: 74, label: 'S2', color: '#4D8DFF' },
                { x: 212, y: 22, label: 'RISK', color: '#8B5CF6' },
                { x: 212, y: 74, label: 'S3', color: '#4D8DFF' },
              ].map((n) => (
                <g key={n.label}>
                  <circle cx={n.x} cy={n.y} r="10" fill="#12151D" stroke={n.color} strokeWidth="1.3" />
                  <text x={n.x} y={n.y + 3} textAnchor="middle" fill="#F5F5F7" fontSize="7" fontFamily="monospace">
                    {n.label}
                  </text>
                </g>
              ))}
            </svg>
          </div>
        )}
      </div>
    </div>
  )
}

const SDPT_NODES = [
  { id: 'app', label: 'Main Application', role: 'Root Package', status: 'Root', x: 50, y: 18 },
  { id: 'depA', label: 'fastapi-core', role: 'Direct Dependency', status: 'Verified', x: 20, y: 54 },
  { id: 'depB', label: 'auth-middleware', role: 'Direct Dependency', status: 'Verified', x: 80, y: 54 },
  { id: 'depC', label: 'crypto-utils', role: 'Transitive Package', status: 'Risk Alert', x: 50, y: 84 },
] as const

export function SDPTVisual() {
  const [selectedPkg, setSelectedPkg] = useState<string>('depC')
  const activeNode = SDPT_NODES.find((n) => n.id === selectedPkg) ?? SDPT_NODES[0]

  return (
    <div className="flex h-full flex-col justify-between rounded-lg border border-white/[0.08] bg-[#0B0D14] p-4 sm:p-5">
      <div className="mb-3 flex items-center justify-between border-b border-white/[0.06] pb-3">
        <div className="flex items-center gap-2 font-mono text-[11px] tracking-[0.14em] text-[#63D9E8] uppercase">
          <GitBranch className="h-3.5 w-3.5" />
          <span>Dependency Provenance Graph</span>
        </div>
        <span className="font-mono text-[10px] text-[#A3A6B5]/80">Neo4j · Validation</span>
      </div>

      {/* Interactive Graph Canvas */}
      <div className="relative h-36 w-full rounded-md border border-white/[0.06] bg-[#12151D]/60">
        <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="h-full w-full" aria-hidden="true">
          <line x1="50" y1="22" x2="20" y2="54" stroke="rgba(99,217,232,0.35)" strokeWidth="0.7" />
          <line x1="50" y1="22" x2="80" y2="54" stroke="rgba(99,217,232,0.35)" strokeWidth="0.7" />
          <line x1="20" y1="54" x2="50" y2="84" stroke="rgba(139,92,246,0.45)" strokeDasharray="1.5 1.5" strokeWidth="0.7" />
          <line x1="80" y1="54" x2="50" y2="84" stroke="rgba(77,141,255,0.35)" strokeWidth="0.7" />
        </svg>

        {SDPT_NODES.map((node) => {
          const isSelected = node.id === selectedPkg
          const isAlert = node.status === 'Risk Alert'
          return (
            <button
              key={node.id}
              type="button"
              onClick={() => setSelectedPkg(node.id)}
              style={{ left: `${node.x}%`, top: `${node.y}%` }}
              className={`absolute -translate-x-1/2 -translate-y-1/2 rounded border px-2 py-1 font-mono text-[10px] transition-all ${
                isSelected
                  ? isAlert
                    ? 'border-amber-400/70 bg-amber-400/15 text-amber-200'
                    : 'border-[#63D9E8]/70 bg-[#63D9E8]/15 text-white'
                  : 'border-white/15 bg-[#0B0D14]/95 text-[#A3A6B5] hover:border-white/30 hover:text-white'
              }`}
            >
              {node.label}
            </button>
          )
        })}
      </div>

      {/* Selected Provenance Inspector */}
      <div className="mt-3 flex items-center justify-between rounded border border-white/[0.06] bg-[#12151D]/80 px-3 py-2">
        <div className="flex items-center gap-2 min-w-0">
          {activeNode.status === 'Risk Alert' ? (
            <AlertTriangle className="h-3.5 w-3.5 shrink-0 text-amber-400" />
          ) : (
            <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-[#63D9E8]" />
          )}
          <div className="min-w-0">
            <div className="truncate font-mono text-[11px] text-[#F5F5F7]">
              {activeNode.label}
            </div>
            <div className="truncate font-mono text-[9px] text-[#A3A6B5]">
              {activeNode.role}
            </div>
          </div>
        </div>
        <span
          className={`shrink-0 rounded px-2 py-0.5 font-mono text-[10px] ${
            activeNode.status === 'Risk Alert'
              ? 'bg-amber-400/15 text-amber-300'
              : 'bg-[#63D9E8]/15 text-[#63D9E8]'
          }`}
        >
          {activeNode.status}
        </span>
      </div>
    </div>
  )
}

export function ProjectVisual({ projectId }: { projectId: ProjectItem['id'] }) {
  if (projectId === 'agentshield') return <AgentShieldVisual />
  if (projectId === 'supplychainx') return <SupplyChainXVisual />
  return <SDPTVisual />
}

export function ArchitectureDiagram({ project }: { project: ProjectItem }) {
  return (
    <div className="rounded-lg border border-white/[0.08] bg-[#0B0D14] p-4 sm:p-5">
      <div className="mb-4 flex items-center gap-2 font-mono text-xs tracking-[0.16em] text-[#A3A6B5] uppercase">
        <Activity className="h-3.5 w-3.5 text-[#63D9E8]" />
        <span>System Architecture Flow</span>
      </div>
      <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-3">
        {project.architecture.map((step, idx) => (
          <div
            key={step.id}
            className="relative flex flex-col justify-between rounded-md border border-white/[0.08] bg-[#12151D] p-3.5"
          >
            <div className="flex items-center justify-between">
              <span className="font-mono text-[10px] text-[#8B5CF6]">STAGE 0{idx + 1}</span>
              {step.tech && (
                <span className="font-mono text-[10px] text-[#63D9E8]">{step.tech}</span>
              )}
            </div>
            <div className="mt-2 font-display text-sm font-medium text-[#F5F5F7]">
              {step.label}
            </div>
            <p className="mt-1 text-xs text-[#A3A6B5]">{step.sublabel}</p>
          </div>
        ))}
      </div>
    </div>
  )
}
