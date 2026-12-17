import { useState } from 'react';
import { ExternalLink, GitBranch, Layers, Webhook } from 'lucide-react';
import {
  BRAND,
  DAILY_PLATFORMS,
  TECH_STACK_GROUPS,
  WORKFLOW_SHOWCASE,
} from '../data/agencyData';

const PIPELINE_STAGES = [
  { stage: 'New Inbound Lead', count: 148, value: '$74,000', conversion: '100%' },
  { stage: 'SMS Engaged', count: 112, value: '$56,000', conversion: '75.7%' },
  { stage: 'Call Booked', count: 54, value: '$43,200', conversion: '36.5%' },
  { stage: 'Proposal Sent', count: 31, value: '$31,000', conversion: '20.9%' },
  { stage: 'Closed Won', count: 19, value: '$24,700', conversion: '12.8%' },
];

export function WorkflowsAndStack() {
  const [selectedWorkflowId, setSelectedWorkflowId] = useState(WORKFLOW_SHOWCASE[0].id);
  const [branchState, setBranchState] = useState<'replied' | 'noreply'>('replied');

  const activeWorkflow =
    WORKFLOW_SHOWCASE.find((w) => w.id === selectedWorkflowId) || WORKFLOW_SHOWCASE[0];

  return (
    <section id="stack" className="py-20 lg:py-28 bg-white border-b border-stone-200">
      <div className="max-w-[1280px] mx-auto px-5 sm:px-8">
        {/* Heading + Google Drive Link */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-14">
          <div className="max-w-2xl">
            <p className="text-[13px] font-medium text-[#9A6518] mb-3">
              Behind the Scenes Workflows &amp; Technical Depth
            </p>
            <h2
              className="font-display text-3xl sm:text-4xl font-semibold tracking-tight text-[#111418] mb-3"
              style={{ textWrap: 'balance' }}
            >
              Beyond drag-and-drop
            </h2>
            <p className="text-base text-stone-600 leading-relaxed">
              Production GoHighLevel automation trees, webhook orchestration, custom JavaScript widgets, and live pipeline architecture.
            </p>
          </div>

          <a
            href={BRAND.drivePortfolioUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-md border border-stone-300 text-xs font-semibold text-[#111418] hover:bg-stone-50 transition-colors whitespace-nowrap shrink-0"
          >
            <span>View full portfolio on Google Drive</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </a>
        </div>

        {/* 6 Automation Workflows Showcase + Interactive Inspector */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 mb-16">
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
            {WORKFLOW_SHOWCASE.map((wf, index) => {
              const isSelected = wf.id === activeWorkflow.id;
              return (
                <button
                  key={wf.id}
                  type="button"
                  onClick={() => setSelectedWorkflowId(wf.id)}
                  className={`text-left p-5 rounded-lg border transition-colors duration-150 cursor-pointer flex flex-col justify-between ${
                    isSelected
                      ? 'bg-[#0C0F14] text-white border-[#0C0F14]'
                      : 'bg-[#FAFAF8] text-[#111418] border-stone-200 hover:border-stone-400'
                  }`}
                >
                  <div>
                    <div
                      className={`text-xs font-mono-data mb-2 ${
                        isSelected ? 'text-[#E5B869]' : 'text-[#9A6518]'
                      }`}
                    >
                      WF-0{index + 1} · {wf.nodes.length} Nodes
                    </div>
                    <h3 className="font-display text-base font-semibold mb-2">
                      {wf.title}
                    </h3>
                    <p
                      className={`text-xs leading-relaxed ${
                        isSelected ? 'text-stone-300' : 'text-stone-600'
                      }`}
                    >
                      {wf.summary}
                    </p>
                  </div>
                  <div
                    className={`mt-4 pt-3 border-t text-xs font-medium ${
                      isSelected
                        ? 'border-white/10 text-[#E5B869]'
                        : 'border-stone-200 text-stone-500'
                    }`}
                  >
                    {isSelected ? 'Inspecting logic tree' : 'Inspect workflow nodes'}
                  </div>
                </button>
              );
            })}
          </div>

          {/* Live Workflow Node Tree Inspector */}
          <div className="lg:col-span-5 rounded-lg bg-[#0C0F14] text-white border border-stone-800 p-6 sm:p-7 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between gap-4 pb-4 border-b border-white/10 mb-6">
                <div>
                  <div className="text-xs font-mono-data text-[#E5B869]">
                    Workflow Schematic
                  </div>
                  <h3 className="font-display text-lg font-semibold mt-0.5">
                    {activeWorkflow.title}
                  </h3>
                </div>
                <GitBranch className="w-5 h-5 text-stone-400 shrink-0" />
              </div>

              <div className="space-y-3">
                {activeWorkflow.nodes.map((node, i) => (
                  <div key={`${activeWorkflow.id}-${i}`} className="relative">
                    <div className="flex items-center gap-3 p-3.5 rounded-md bg-[#161B24] border border-white/10">
                      <span className="font-mono-data text-[11px] font-semibold text-[#E5B869] w-16 shrink-0">
                        {node.type}
                      </span>
                      <span className="text-sm text-stone-100">{node.label}</span>
                    </div>
                    {i < activeWorkflow.nodes.length - 1 && (
                      <div
                        aria-hidden="true"
                        className="ml-8 h-3 w-px bg-white/20"
                      />
                    )}
                  </div>
                ))}
              </div>
            </div>

            <p className="text-xs text-stone-400 mt-6 pt-4 border-t border-white/10 leading-relaxed">
              {activeWorkflow.summary}
            </p>
          </div>
        </div>

        {/* Two Technical Depth Visual Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-16">
          {/* Card 1: Multi-step Workflow Automation Visual Card */}
          <div className="rounded-lg bg-[#FAFAF8] border border-stone-200 p-6 sm:p-8 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between gap-4 mb-5">
                <div>
                  <div className="text-xs font-medium text-[#9A6518]">
                    GoHighLevel Logic Engine
                  </div>
                  <h3 className="font-display text-xl font-semibold text-[#111418] mt-1">
                    Multi-step workflow automation
                  </h3>
                </div>
                <Webhook className="w-5 h-5 text-stone-500" />
              </div>
              <p className="text-sm text-stone-600 mb-6">
                Triggers, conditional branching, wait timers, and webhook updates engineered inside GoHighLevel so zero leads slip through.
              </p>

              {/* Interactive Branching Switch */}
              <div className="flex items-center gap-1 p-1 bg-stone-200/80 rounded-md w-fit mb-5">
                <button
                  type="button"
                  onClick={() => setBranchState('replied')}
                  className={`px-3 py-1.5 text-xs font-medium rounded-sm transition-colors cursor-pointer ${
                    branchState === 'replied'
                      ? 'bg-white text-[#111418] shadow-xs'
                      : 'text-stone-600 hover:text-[#111418]'
                  }`}
                >
                  Branch A: Lead Replied
                </button>
                <button
                  type="button"
                  onClick={() => setBranchState('noreply')}
                  className={`px-3 py-1.5 text-xs font-medium rounded-sm transition-colors cursor-pointer ${
                    branchState === 'noreply'
                      ? 'bg-white text-[#111418] shadow-xs'
                      : 'text-stone-600 hover:text-[#111418]'
                  }`}
                >
                  Branch B: No Reply (48h)
                </button>
              </div>

              {/* Clean Node Schematic */}
              <div className="p-5 rounded-md bg-white border border-stone-200 space-y-3 text-xs">
                <div className="flex items-center justify-between py-2 px-3 rounded bg-stone-50 border border-stone-200">
                  <span className="font-mono-data font-semibold text-[#9A6518]">
                    TRIGGER
                  </span>
                  <span className="font-medium text-[#111418]">
                    Funnel Form Submitted + Tag: New Lead
                  </span>
                </div>
                <div className="flex items-center justify-between py-2 px-3 rounded bg-stone-50 border border-stone-200">
                  <span className="font-mono-data font-semibold text-stone-600">
                    IF / ELSE
                  </span>
                  <span className="font-medium text-[#111418]">
                    Customer Replied Within 15 Minutes?
                  </span>
                </div>
                {branchState === 'replied' ? (
                  <div className="py-2.5 px-3 rounded bg-[#0C0F14] text-white flex items-center justify-between">
                    <span className="font-mono-data text-[#E5B869]">TRUE PATH</span>
                    <span>Send Booking Calendar + Notify Closer on Slack</span>
                  </div>
                ) : (
                  <div className="py-2.5 px-3 rounded bg-stone-100 text-[#111418] border border-stone-300 flex items-center justify-between">
                    <span className="font-mono-data text-[#9A6518]">FALSE PATH</span>
                    <span>Trigger 7-Day Multi-Channel SMS &amp; Voicemail Drop</span>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Card 2: CRM Pipeline & Reporting Dashboard Visual Card */}
          <div className="rounded-lg bg-[#FAFAF8] border border-stone-200 p-6 sm:p-8 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between gap-4 mb-5">
                <div>
                  <div className="text-xs font-medium text-[#9A6518]">
                    Pipeline Visibility
                  </div>
                  <h3 className="font-display text-xl font-semibold text-[#111418] mt-1">
                    CRM pipeline &amp; reporting dashboard
                  </h3>
                </div>
                <Layers className="w-5 h-5 text-stone-500" />
              </div>
              <p className="text-sm text-stone-600 mb-6">
                Automated opportunity stage movement, lead value attribution, and real-time conversion metrics across every client sub-account.
              </p>

              {/* Tabular Pipeline Table */}
              <div className="rounded-md bg-white border border-stone-200 overflow-hidden">
                <div className="grid grid-cols-12 px-4 py-2.5 bg-stone-50 border-b border-stone-200 text-[11px] font-semibold text-stone-500">
                  <span className="col-span-5">Pipeline Stage</span>
                  <span className="col-span-2 text-right">Leads</span>
                  <span className="col-span-3 text-right">Pipeline Value</span>
                  <span className="col-span-2 text-right">Conv.</span>
                </div>
                <div className="divide-y divide-stone-100">
                  {PIPELINE_STAGES.map((row) => (
                    <div
                      key={row.stage}
                      className="grid grid-cols-12 px-4 py-2.5 text-xs items-center"
                    >
                      <span className="col-span-5 font-medium text-[#111418]">
                        {row.stage}
                      </span>
                      <span className="col-span-2 text-right font-mono-data text-stone-600">
                        {row.count}
                      </span>
                      <span className="col-span-3 text-right font-mono-data font-medium text-[#111418]">
                        {row.value}
                      </span>
                      <span className="col-span-2 text-right font-mono-data text-[#9A6518]">
                        {row.conversion}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Technical Stack 3-Column Breakdown */}
        <div className="grid grid-cols-1 md:grid-cols-3 border-t border-l border-stone-200 mb-12">
          {TECH_STACK_GROUPS.map((group) => (
            <div
              key={group.title}
              className="p-7 border-r border-b border-stone-200 bg-[#FAFAF8]/50"
            >
              <h3 className="font-display text-base font-semibold text-[#111418] mb-4">
                {group.title}
              </h3>
              <ul className="grid grid-cols-2 gap-y-2.5 gap-x-3 text-sm text-stone-700">
                {group.items.map((item) => (
                  <li key={item} className="leading-snug">
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Platforms I Work With Daily */}
        <div className="pt-8 border-t border-stone-200 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <span className="text-xs font-semibold text-stone-500 shrink-0">
            Platforms I work with daily
          </span>
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-sm font-medium text-[#111418]">
            {DAILY_PLATFORMS.map((platform, idx) => (
              <span key={platform} className="inline-flex items-center">
                <span>{platform}</span>
                {idx < DAILY_PLATFORMS.length - 1 && (
                  <span aria-hidden="true" className="ml-6 text-stone-300">
                    /
                  </span>
                )}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
