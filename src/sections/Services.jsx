import MotionReveal from "../components/MotionReveal";
import {
  ArrowUpRight,
  BarChart3,
  CircleCheckBig,
  ClipboardCheck,
  Database,
  FileText,
  GitBranch,
  Settings2,
  Workflow,
} from "lucide-react";

function ServiceCard({ icon, title, issue, impact, outcome }) {
  const ServiceIcon = icon;

  return (
    <div className="h-full rounded-[24px] bg-white p-6 shadow-[0_18px_50px_rgba(15,23,42,0.05)] ring-1 ring-slate-200">
      <div className="flex items-start justify-between gap-4">
        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-sky-50 text-sky-600 ring-1 ring-sky-100">
          <ServiceIcon className="h-5 w-5" />
        </div>
        <ArrowUpRight className="h-4 w-4 shrink-0 text-slate-300" />
      </div>

      <h3 className="mt-6 text-xl font-semibold tracking-normal text-slate-950">
        {title}
      </h3>

      <div className="mt-6 space-y-5">
        <div className="border-t border-slate-200 pt-4">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-slate-500">
            Operational issue
          </p>
          <p className="mt-2 text-sm leading-6 text-slate-700">{issue}</p>
        </div>

        <div className="border-t border-slate-200 pt-4">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-slate-500">
            Business impact
          </p>
          <p className="mt-2 text-sm leading-6 text-slate-700">{impact}</p>
        </div>

        <div className="border-t border-slate-200 pt-4">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-slate-500">
            Practical outcome
          </p>
          <p className="mt-2 text-sm font-medium leading-6 text-slate-950">
            {outcome}
          </p>
        </div>
      </div>
    </div>
  );
}

function FlowNode({ icon, label, detail }) {
  const NodeIcon = icon;

  return (
    <div className="flex items-start gap-3 rounded-2xl bg-white px-4 py-4 ring-1 ring-slate-200">
      <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-sky-50 text-sky-600 ring-1 ring-sky-100">
        <NodeIcon className="h-4 w-4" />
      </div>
      <div>
        <p className="text-sm font-semibold text-slate-950">{label}</p>
        <p className="mt-1 text-xs leading-5 text-slate-500">{detail}</p>
      </div>
    </div>
  );
}

function ServicesVisual() {
  const steps = [
    {
      icon: Database,
      label: "Operational evidence",
      detail: "Reports, handoffs, system fields, escalations, and manual workarounds",
    },
    {
      icon: ClipboardCheck,
      label: "Bottleneck diagnosis",
      detail: "Where execution stalls, duplicates, becomes unreliable, or lacks ownership",
    },
    {
      icon: GitBranch,
      label: "Resolution architecture",
      detail: "Ownership model, process logic, reporting requirements, and system changes",
    },
    {
      icon: BarChart3,
      label: "Executive operating cadence",
      detail: "Decision-ready reporting, workflow accountability, and implementation sequence",
    },
  ];

  return (
    <div className="rounded-[28px] bg-white p-6 shadow-[0_20px_60px_rgba(15,23,42,0.06)] ring-1 ring-slate-200">
      <div className="mb-5">
        <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-slate-500">
          Resolution model
        </p>
        <p className="mt-2 text-sm font-medium text-slate-950">
          Diagnose constraints before prescribing tools
        </p>
      </div>

      <div className="grid gap-3">
        {steps.map((step) => (
          <FlowNode key={step.label} {...step} />
        ))}
      </div>

      <div className="mt-5 rounded-2xl bg-sky-50 p-4 ring-1 ring-sky-100">
        <p className="text-sm font-medium text-slate-950">
          The work produces operational leverage
        </p>
        <p className="mt-2 text-sm leading-6 text-slate-600">
          The goal is not another deck. It is clearer ownership, less manual
          reconciliation, more reliable reporting, and a practical path to scale.
        </p>
      </div>
    </div>
  );
}

function Services() {
  const services = [
    {
      title: "Operational Bottleneck Assessment",
      issue:
        "Execution is slowing down, but the root cause is buried across people, process, systems, and reporting.",
      impact:
        "Leaders keep treating symptoms: more meetings, more spreadsheets, more manual follow-up, and more tool cleanup.",
      outcome:
        "A prioritized bottleneck map showing what is breaking, why it matters, and what to resolve first.",
      icon: ClipboardCheck,
    },
    {
      title: "ATS/VMS Process Mapping",
      issue:
        "Recruiters, admins, and account teams are reconciling statuses and ownership across ATS, VMS, CRM, and compliance workflows.",
      impact:
        "Delivery slows, admin duplication increases, and leadership cannot easily tell where starts, offers, or risks are stuck.",
      outcome:
        "A mapped operating flow with ownership, handoff rules, reconciliation points, and reporting requirements.",
      icon: GitBranch,
    },
    {
      title: "Executive Reporting Reliability Review",
      issue:
        "Reports exist, but leaders do not fully trust what they show or how the numbers were assembled.",
      impact:
        "Operational decisions depend on manual interpretation, side-channel updates, and conflicting spreadsheets.",
      outcome:
        "A cleaner reporting model defining source data, metric logic, ownership, cadence, and decision-ready views.",
      icon: BarChart3,
    },
    {
      title: "CRM & Workflow Cleanup Sprint",
      issue:
        "CRM stages, fields, activity tracking, and process rules no longer match how teams actually work.",
      impact:
        "Managers cannot reliably see who owns follow-up, stuck work, client health, or whether teams are executing consistently.",
      outcome:
        "Cleaner fields, stages, activity logic, ownership expectations, and reporting foundations.",
      icon: Settings2,
    },
    {
      title: "Growing Organization Systems Starter",
      issue:
        "A founder-led or owner-led team has grown into multiple tools, managers, and manual coordination paths.",
      impact:
        "Work depends on memory, spreadsheets, and individual follow-up instead of a scalable operating structure.",
      outcome:
        "A practical operating model for ownership, systems, metrics, and the first implementation priorities.",
      icon: FileText,
    },
    {
      title: "Leadership Reporting Architecture",
      issue:
        "Leadership needs a small set of reliable operating views, but the underlying system logic is fragmented.",
      impact:
        "Teams spend too much time producing reports and not enough time acting on what the reports reveal.",
      outcome:
        "A reporting architecture that connects metric definitions, workflow stages, ownership, and executive cadence.",
      icon: Workflow,
    },
  ];

  return (
    <section id="deliverables" className="border-t border-slate-200 bg-stone-50 py-24 md:py-32">
      <div className="mx-auto w-[min(1100px,92%)]">
        <div className="grid gap-14 lg:grid-cols-[0.9fr_1.1fr] lg:items-start">
          <MotionReveal>
            <p className="mb-3 text-[11px] font-semibold uppercase tracking-[0.24em] text-slate-500">
              Deliverables
            </p>

            <h2 className="text-4xl font-semibold tracking-normal text-slate-950 sm:text-5xl lg:text-6xl">
              Diagnostic deliverables that move from bottleneck to operating structure
            </h2>

            <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-600">
              Each engagement starts by clarifying the operational issue, the
              business consequence, and the practical resolution required to make
              execution more accountable.
            </p>
          </MotionReveal>

          <MotionReveal delay={0.08}>
            <ServicesVisual />
          </MotionReveal>
        </div>

        <div className="mt-16 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {services.map((service, index) => (
            <MotionReveal key={service.title} delay={index * 0.04}>
              <ServiceCard {...service} />
            </MotionReveal>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Services;
