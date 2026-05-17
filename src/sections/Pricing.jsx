import MotionReveal from "../components/MotionReveal";
import {
  BarChart3,
  CircleCheckBig,
  ClipboardCheck,
  FileText,
  LifeBuoy,
  Settings2,
  Store,
  Workflow,
} from "lucide-react";

function PriceCard({
  icon,
  title,
  price,
  label,
  description,
  receives,
  timeline,
  bestFor,
}) {
  const PriceIcon = icon;

  return (
    <div className="pricing-shine-card relative flex h-full flex-col overflow-hidden rounded-[28px] bg-white p-6 shadow-[0_18px_50px_rgba(15,23,42,0.05)] ring-1 ring-slate-200">
      <div className="relative z-10">
        <div className="flex items-start justify-between gap-4">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-sky-50 text-sky-600 ring-1 ring-sky-100">
            <PriceIcon className="h-5 w-5" />
          </div>
          <span className="rounded-full bg-stone-50/70 px-3 py-1 text-xs font-medium text-slate-600 ring-1 ring-slate-200">
            {label}
          </span>
        </div>

        <h3 className="mt-6 text-xl font-semibold tracking-normal text-slate-950">
          {title}
        </h3>
        <p className="mt-3 text-2xl font-semibold text-slate-950">{price}</p>
        <p className="mt-4 text-sm leading-7 text-slate-600">{description}</p>

        <div className="mt-6 border-t border-slate-200 pt-5">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-slate-500">
            You receive
          </p>
          <ul className="mt-3 space-y-2">
            {receives.map((item) => (
              <li key={item} className="flex gap-3 text-sm leading-6 text-slate-700">
                <CircleCheckBig className="mt-1 h-4 w-4 shrink-0 text-sky-600" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-6 border-t border-slate-200 pt-5">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-slate-500">
            Typical timeline
          </p>
          <p className="mt-3 text-sm leading-6 text-slate-700">{timeline}</p>
        </div>

        <div className="mt-6 border-t border-slate-200 pt-5">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-slate-500">
            Best for
          </p>
          <p className="mt-3 text-sm leading-6 text-slate-700">{bestFor}</p>
        </div>
      </div>
    </div>
  );
}

function ScopeNote() {
  const items = [
    "Number of teams, tools, and workflows involved",
    "Depth of ownership mapping, reporting architecture, and implementation support",
    "Urgency, system access, and whether remediation work is included",
  ];

  return (
    <div className="rounded-[24px] bg-slate-950 p-6 text-white shadow-[0_20px_60px_rgba(15,23,42,0.12)]">
      <div className="flex items-center gap-2 text-sky-300">
        <CircleCheckBig className="h-4 w-4" />
        <p className="text-sm font-medium text-white">Transparent, scope-aware pricing</p>
      </div>
      <p className="mt-4 text-sm leading-7 text-slate-300">
        Final pricing depends on the operational complexity, number of systems,
        urgency, and implementation depth. The ranges below help leaders understand
        the likely investment before scheduling an operational review.
      </p>
      <div className="mt-6 space-y-3">
        {items.map((item) => (
          <div key={item} className="border-t border-white/10 pt-3">
            <p className="text-sm leading-6 text-slate-200">{item}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

function Pricing() {
  const deliverables = [
    {
      title: "Operational Bottleneck Assessment",
      price: "$750-$1,500",
      label: "Typical range",
      description:
        "A focused diagnostic for leaders who need to understand where execution is slowing down and why the current operating model is not scaling.",
      receives: ["Bottleneck map", "Operational risk inventory", "Prioritized remediation path"],
      timeline: "About 1-2 weeks",
      bestFor: "Teams seeing reporting distrust, missed handoffs, duplicate admin work, or unclear accountability.",
      icon: ClipboardCheck,
    },
    {
      title: "Workflow & Systems Resolution Blueprint",
      price: "$1,500-$3,500",
      label: "Typical range",
      description:
        "A practical roadmap documenting current-state bottlenecks, ownership gaps, system dependencies, and the future-state operating structure.",
      receives: ["Workflow ownership map", "System and data recommendations", "Implementation backlog"],
      timeline: "About 2-4 weeks",
      bestFor: "Operators who need an implementation path before adding tools, automation, or headcount.",
      icon: Workflow,
    },
    {
      title: "Leadership Reporting Architecture",
      price: "$2,500-$7,500+",
      label: "Project-based",
      description:
        "Design the reporting model leaders need to monitor pipeline, account health, starts, delivery risk, stuck work, and ownership.",
      receives: ["Metric definitions", "Reporting logic", "Decision-ready operating views"],
      timeline: "About 3-8 weeks",
      bestFor: "Teams where leadership reporting depends on manual rollups, side-channel updates, or conflicting spreadsheets.",
      icon: BarChart3,
    },
    {
      title: "CRM / Process Cleanup Sprint",
      price: "$2,500-$6,000+",
      label: "Project-based",
      description:
        "Clean up the fields, stages, ownership rules, and activity logic that determine whether the CRM reflects actual execution.",
      receives: ["Cleanup checklist", "Field and stage recommendations", "Accountability and reporting foundation fixes"],
      timeline: "About 2-6 weeks",
      bestFor: "Teams whose CRM obscures follow-up, stuck work, client health, or process accountability.",
      icon: Settings2,
    },
    {
      title: "Growing Organization Systems Starter",
      price: "$1,500-$3,000",
      label: "Typical range",
      description:
        "A lightweight operating model for 10-150 employee teams whose coordination, reporting, and ownership have outgrown informal systems.",
      receives: ["Operating structure snapshot", "Simple management metrics plan", "System-of-record recommendation"],
      timeline: "About 1-3 weeks",
      bestFor: "Founder-led or owner-led teams with spreadsheet dependency, inconsistent reporting, and scaling pains.",
      icon: Store,
    },
    {
      title: "Ongoing Advisory / Fractional Systems Support",
      price: "Starting at $1,500/mo",
      label: "Monthly",
      description:
        "Ongoing operational systems support for teams implementing workflow changes, reporting improvements, and ownership structure.",
      receives: ["Monthly systems support", "Priority backlog guidance", "Reporting and workflow accountability iteration"],
      timeline: "Month-to-month or scoped retainer",
      bestFor: "Teams that need steady operational systems guidance without hiring a full-time internal operator.",
      icon: LifeBuoy,
    },
  ];

  return (
    <section id="pricing" className="border-t border-slate-200 bg-stone-50 py-24 md:py-32">
      <div className="mx-auto w-[min(1100px,92%)]">
        <div className="grid gap-12 lg:grid-cols-[1fr_0.72fr] lg:items-end">
          <MotionReveal className="max-w-3xl">
            <p className="mb-3 text-[11px] font-semibold uppercase tracking-[0.24em] text-slate-500">
              Pricing
            </p>

            <h2 className="text-4xl font-semibold tracking-normal text-slate-950 sm:text-5xl lg:text-6xl">
              Project-based pricing for diagnostic and implementation work
            </h2>

            <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-600">
              Pricing is transparent without turning operational work into a
              commodity. Start with the diagnostic layer, then deepen into
              architecture, cleanup, reporting, or ongoing support where the
              bottleneck requires it.
            </p>
          </MotionReveal>

          <MotionReveal delay={0.08}>
            <ScopeNote />
          </MotionReveal>
        </div>

        <div className="mt-16 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {deliverables.map((item, index) => (
            <MotionReveal key={item.title} delay={index * 0.04}>
              <PriceCard {...item} />
            </MotionReveal>
          ))}
        </div>

        <MotionReveal delay={0.1} className="mt-12">
          <div className="flex flex-col gap-4 border-t border-slate-200 pt-8 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="text-sm font-semibold text-slate-950">
                Not sure where to start?
              </p>
              <p className="mt-2 text-sm leading-6 text-slate-600">
                Most teams begin with an Operational Bottleneck Assessment or Workflow & Systems Resolution Blueprint.
              </p>
            </div>
            <a
              href="#contact"
              className="inline-flex items-center justify-center rounded-full bg-slate-950 px-6 py-3.5 text-sm font-medium text-white transition hover:bg-slate-800"
            >
              Schedule an Operational Review
            </a>
          </div>
        </MotionReveal>
      </div>
    </section>
  );
}

export default Pricing;
