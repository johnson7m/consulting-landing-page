import { useState } from "react";
import MotionReveal from "../components/MotionReveal";
import {
  ArrowUpRight,
  BarChart3,
  ChevronDown,
  ClipboardCheck,
  GitBranch,
  TriangleAlert,
} from "lucide-react";

function ScorecardItem({ label, detail, icon }) {
  const [open, setOpen] = useState(false);
  const ItemIcon = icon;

  return (
    <div className="border-t border-slate-200 pt-4">
      <button
        type="button"
        aria-expanded={open}
        onClick={() => setOpen((current) => !current)}
        className="flex w-full items-center justify-between gap-4 text-left"
      >
        <span className="flex items-center gap-3">
          <ItemIcon className="h-4 w-4 text-sky-600" />
          <span className="text-sm font-semibold text-slate-950">{label}</span>
        </span>
        <ChevronDown
          className={`h-4 w-4 shrink-0 text-slate-400 transition ${
            open ? "rotate-180 text-slate-700" : ""
          }`}
        />
      </button>

      <div
        className={`grid transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
          open ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
        }`}
      >
        <div className="overflow-hidden">
          <p className="mt-3 text-sm leading-6 text-slate-600">{detail}</p>
        </div>
      </div>
    </div>
  );
}

function Assessment() {
  const dimensions = [
    {
      label: "Reporting reliability",
      detail: "Can leadership trust the numbers without manual explanation?",
      icon: BarChart3,
    },
    {
      label: "Workflow ownership",
      detail: "Does each stage have a clear owner, trigger, and escalation path?",
      icon: GitBranch,
    },
    {
      label: "Systems fragmentation",
      detail: "Where do ATS, VMS, CRM, spreadsheets, and internal tools disagree?",
      icon: TriangleAlert,
    },
    {
      label: "Scaling readiness",
      detail: "What will break as volume, accounts, starts, or headcount increase?",
      icon: ClipboardCheck,
    },
  ];

  return (
    <section
      id="assessment"
      className="relative overflow-hidden border-t border-slate-200/80 py-20 md:py-28"
    >
      <div className="relative z-10 mx-auto w-[min(1100px,92%)]">
        <div className="grid gap-14 lg:grid-cols-[1fr_0.86fr] lg:items-center">
          <MotionReveal>
            <p className="mb-3 text-[11px] font-semibold uppercase tracking-[0.24em] text-slate-500">
              Operational assessment
            </p>

            <h2 className="text-4xl font-semibold tracking-normal text-slate-950 sm:text-5xl lg:text-6xl">
              Take the assessment to identify bottlenecks slowing execution, reporting, and scale
            </h2>

            <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-600">
              The interactive Operational Bottleneck Assessment gives leaders a
              surface-level health grade across reporting reliability, ownership,
              systems fragmentation, handoffs, and scaling readiness.
            </p>

            <div className="mt-10 flex flex-wrap gap-4">
              <a
                href="/assessment"
                className="rounded-full bg-slate-950 px-6 py-3.5 text-sm font-medium text-white transition hover:bg-slate-800"
              >
                Take the Assessment
              </a>
              <a
                href="/pricing"
                className="rounded-full border border-slate-300 px-6 py-3.5 text-sm font-medium text-slate-900 transition hover:bg-stone-50"
              >
                See Follow-Up Pricing
              </a>
            </div>
          </MotionReveal>

          <MotionReveal delay={0.08}>
            <div className="assessment-scorecard-panel rounded-[28px] bg-stone-50 p-5 shadow-[0_18px_52px_rgba(15,23,42,0.055)] ring-1 ring-slate-200 lg:max-w-[500px] lg:justify-self-end">
              <div className="mb-6 flex items-start justify-between gap-4">
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-slate-500">
                    Bottleneck scorecard
                  </p>
                  <p className="mt-2 text-sm font-medium text-slate-950">
                    Categories scored in the interactive assessment
                  </p>
                </div>
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-sky-50 text-sky-600 ring-1 ring-sky-100">
                  <ClipboardCheck className="h-5 w-5" />
                </div>
              </div>

              <div className="grid gap-5 sm:grid-cols-2">
                {dimensions.map((item) => (
                  <ScorecardItem key={item.label} {...item} />
                ))}
              </div>

              <div className="mt-6 flex items-center gap-2 border-t border-slate-200 pt-5 text-sm font-medium text-sky-600">
                <span>Built to qualify fit and surface early operating risk</span>
                <ArrowUpRight className="h-4 w-4" />
              </div>
            </div>
          </MotionReveal>
        </div>
      </div>
    </section>
  );
}

export default Assessment;
