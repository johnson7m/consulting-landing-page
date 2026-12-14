import MotionReveal from "../components/MotionReveal";
import {
  ArrowUpRight,
  BarChart3,
  BriefcaseBusiness,
  CircleCheckBig,
  GitBranch,
  ListChecks,
  MonitorCheck,
  TriangleAlert,
} from "lucide-react";

function HeroMetric({ label, value, icon, tone = "neutral" }) {
  const MetricIcon = icon;
  const toneClasses = tone === "sky" ? "text-sky-600" : "text-slate-700";

  return (
    <div className="p-4 sm:p-5">
      <div className="flex items-center justify-between gap-3">
        <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-slate-500">
          {label}
        </p>
        <MetricIcon className={`h-4 w-4 shrink-0 ${toneClasses}`} />
      </div>

      <p className="mt-3 text-2xl font-semibold text-slate-950">{value}</p>
    </div>
  );
}

function FocusRow({ label, value, width }) {
  return (
    <div className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-4">
      <div>
        <p className="text-sm font-medium text-slate-800">{label}</p>
        <div className="mt-2 h-2 overflow-hidden rounded-full bg-slate-200">
          <div className="h-full rounded-full bg-sky-500" style={{ width }} />
        </div>
      </div>
      <span className="text-sm font-semibold text-slate-950">{value}</span>
    </div>
  );
}

function WorkflowStep({ icon, title, text }) {
  const StepIcon = icon;

  return (
    <div className="flex gap-3 py-4">
      <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-sky-50 text-sky-600 ring-1 ring-sky-100">
        <StepIcon className="h-4 w-4" />
      </div>
      <div>
        <p className="text-sm font-semibold text-slate-950">{title}</p>
        <p className="mt-1 text-sm leading-6 text-slate-600">{text}</p>
      </div>
    </div>
  );
}

function Hero() {
  const deskUrl = import.meta.env.VITE_START_DESK_URL;
  return (
    <section
      id="top"
      className="relative overflow-hidden border-b border-slate-200 bg-stone-50 pt-20 md:pt-24 lg:pt-28"
    >
      <div className="relative mx-auto w-[min(1100px,92%)] pb-24 md:pb-28 lg:pb-32">
        <div className="grid gap-16 lg:grid-cols-[1.02fr_0.98fr] lg:items-center">
          <MotionReveal>
            <p className="mb-5 text-[11px] font-semibold uppercase tracking-[0.28em] text-slate-500">
              Operational Bottleneck Assessment & Systems Execution
            </p>

            <h1 className="max-w-3xl text-4xl font-semibold leading-[1.04] tracking-normal text-slate-950 sm:text-5xl lg:text-7xl">
              Resolve the bottlenecks that make operations hard to scale.
            </h1>

            <p className="mt-8 max-w-2xl text-[17px] leading-8 text-slate-600 md:text-xl">
              Visible Gap helps staffing, workforce, and growing organizations
              identify the ownership gaps, manual handoffs, fragmented systems,
              and unreliable reporting that slow execution and weaken leadership
              decision confidence.
            </p>

            <div className="mt-10 flex flex-wrap gap-4">
              <a
                href={deskUrl || "#assessment"}
                className="rounded-full bg-slate-950 px-6 py-3.5 text-sm font-medium text-white transition hover:bg-slate-800"
              >
                {deskUrl ? "Open the free Start Desk" : "Identify Operational Bottlenecks"}
              </a>

              <a
                href="#deliverables"
                className="rounded-full border border-slate-300 px-6 py-3.5 text-sm font-medium text-slate-900 transition hover:bg-white"
              >
                Review Deliverables
              </a>
            </div>

            <div className="mt-14 grid max-w-2xl gap-8 sm:grid-cols-2">
              <MotionReveal delay={0.08} y={16} className="border-t border-slate-200 pt-5">
                <div className="flex items-center gap-2 text-sky-600">
                  <BriefcaseBusiness className="h-4 w-4" />
                  <span className="text-sm font-medium text-slate-950">
                    Staffing & workforce operators
                  </span>
                </div>

                <p className="mt-3 text-sm leading-7 text-slate-600">
                  ATS/VMS reconciliation, onboarding delays, recruiter/admin
                  duplication, account health reporting, and escalation ownership.
                </p>
              </MotionReveal>

              <MotionReveal delay={0.14} y={16} className="border-t border-slate-200 pt-5">
                <div className="flex items-center gap-2 text-sky-600">
                  <MonitorCheck className="h-4 w-4" />
                  <span className="text-sm font-medium text-slate-950">
                    Scaling owner-led teams
                  </span>
                </div>

                <p className="mt-3 text-sm leading-7 text-slate-600">
                  For 10-150 employee organizations where spreadsheet dependency,
                  tool sprawl, and informal ownership are starting to break execution.
                </p>
              </MotionReveal>
            </div>
          </MotionReveal>

          <MotionReveal delay={0.12}>
            <div className="relative overflow-hidden rounded-[32px] border border-slate-200 bg-white shadow-[0_28px_80px_rgba(15,23,42,0.08)]">
              <div
                aria-hidden="true"
                className="absolute -right-20 -top-24 h-56 w-56 rounded-full bg-sky-500/10 blur-3xl"
              />
              <div
                aria-hidden="true"
                className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-sky-500/40 to-transparent"
              />

              <div className="relative p-6 md:p-7">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-slate-500">
                      Bottleneck Map
                    </p>
                    <p className="mt-2 text-sm font-medium text-slate-950">
                      Where execution breaks before leaders see it
                    </p>
                  </div>
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-sky-50 text-sky-600 ring-1 ring-sky-100">
                    <BarChart3 className="h-4 w-4" />
                  </div>
                </div>
              </div>

              <div className="relative grid divide-y divide-slate-200 border-y border-slate-200 sm:grid-cols-3 sm:divide-x sm:divide-y-0">
                <HeroMetric label="Manual" value="Handoffs" icon={TriangleAlert} />
                <HeroMetric label="Unclear" value="Owners" icon={ListChecks} />
                <HeroMetric label="Reliable" value="Cadence" icon={CircleCheckBig} tone="sky" />
              </div>

              <div className="relative grid gap-0 lg:grid-cols-[0.95fr_1.05fr]">
                <div className="p-6 md:p-7">
                  <div className="mb-6 flex items-center gap-2 text-slate-700">
                    <GitBranch className="h-4 w-4 text-sky-600" />
                    <span className="text-sm font-medium">Operational risk areas</span>
                  </div>

                  <div className="space-y-6">
                    <FocusRow label="ATS/VMS reconciliation effort" value="High" width="88%" />
                    <FocusRow label="Onboarding ownership clarity" value="Mixed" width="68%" />
                    <FocusRow label="Executive reporting reliability" value="Needs structure" width="76%" />
                  </div>
                </div>

                <div className="border-t border-slate-200 p-6 md:p-7 lg:border-l lg:border-t-0">
                  <div className="mb-2 flex items-center gap-2 text-slate-700">
                    <ListChecks className="h-4 w-4 text-sky-600" />
                    <span className="text-sm font-medium">Resolution sequence</span>
                  </div>

                  <div className="divide-y divide-slate-200">
                    <WorkflowStep
                      icon={TriangleAlert}
                      title="Diagnose bottlenecks"
                      text="Surface where work stalls, duplicates, escalates, or becomes invisible to leadership."
                    />
                    <WorkflowStep
                      icon={GitBranch}
                      title="Structure ownership"
                      text="Define who owns each stage, handoff, field, report, and operating decision."
                    />
                    <WorkflowStep
                      icon={BarChart3}
                      title="Build execution control"
                      text="Create the workflows, reporting cadence, and system changes needed to scale cleanly."
                    />
                  </div>
                </div>
              </div>

              <div className="relative flex items-center gap-2 border-t border-slate-200 px-6 py-4 text-sm font-medium text-sky-600 md:px-7">
                <span>Operational leverage before more headcount or tools</span>
                <ArrowUpRight className="h-4 w-4" />
              </div>
            </div>
          </MotionReveal>
        </div>
      </div>
    </section>
  );
}

export default Hero;
