import MotionReveal from "../components/MotionReveal";
import {
  BarChart3,
  BriefcaseBusiness,
  CircleCheckBig,
  GitBranch,
  Store,
  TriangleAlert,
  UsersRound,
} from "lucide-react";

function ProblemCard({ icon, title, consequence, resolution }) {
  const ProblemIcon = icon;

  return (
    <div className="h-full rounded-[24px] bg-white p-6 shadow-[0_18px_50px_rgba(15,23,42,0.05)] ring-1 ring-slate-200">
      <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-sky-50 text-sky-600 ring-1 ring-sky-100">
        <ProblemIcon className="h-5 w-5" />
      </div>

      <h3 className="mt-6 text-xl font-semibold tracking-normal text-slate-950">
        {title}
      </h3>
      <p className="mt-4 text-sm leading-7 text-slate-600">{consequence}</p>

      <div className="mt-6 border-t border-slate-200 pt-5">
        <p className="text-xs font-semibold uppercase tracking-[0.18em] text-slate-500">
          What changes
        </p>
        <p className="mt-3 text-sm font-medium leading-6 text-slate-950">
          {resolution}
        </p>
      </div>
    </div>
  );
}

function AudienceCard({ icon, title, eyebrow, description, pains, outcomes }) {
  const AudienceIcon = icon;

  return (
    <div className="h-full rounded-[24px] bg-white p-6 shadow-[0_18px_50px_rgba(15,23,42,0.05)] ring-1 ring-slate-200">
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-sky-600">
            {eyebrow}
          </p>
          <h3 className="mt-4 text-2xl font-semibold tracking-normal text-slate-950">
            {title}
          </h3>
          <p className="mt-4 text-sm leading-7 text-slate-600">{description}</p>
        </div>
        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-sky-50 text-sky-600 ring-1 ring-sky-100">
          <AudienceIcon className="h-5 w-5" />
        </div>
      </div>

      <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
        <div>
          <p className="text-sm font-semibold text-slate-950">Operational symptoms</p>
          <ul className="mt-4 space-y-3">
            {pains.map((item) => (
              <li key={item} className="flex gap-3 text-sm leading-6 text-slate-600">
                <TriangleAlert className="mt-1 h-4 w-4 shrink-0 text-slate-400" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <p className="text-sm font-semibold text-slate-950">Operating outcome</p>
          <ul className="mt-4 space-y-3">
            {outcomes.map((item) => (
              <li key={item} className="flex gap-3 text-sm leading-6 text-slate-600">
                <CircleCheckBig className="mt-1 h-4 w-4 shrink-0 text-sky-600" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}

function Problems() {
  const problems = [
    {
      title: "Reporting leaders do not trust",
      consequence:
        "Leadership teams make staffing, pipeline, and account decisions from conflicting spreadsheets, stale CRM views, and manual weekly rollups.",
      resolution: "A reporting cadence with defined source data, ownership, and decision-ready operating views.",
      icon: BarChart3,
    },
    {
      title: "ATS/VMS work that must be reconciled by hand",
      consequence:
        "Recruiters and admins lose hours comparing records, fixing mismatched statuses, and explaining why systems disagree.",
      resolution: "Mapped process logic, cleaner handoff rules, and reconciliation paths that reduce duplicate admin work.",
      icon: GitBranch,
    },
    {
      title: "Onboarding and delivery ownership breaks down",
      consequence:
        "Starts, compliance steps, client updates, and escalations depend on individual memory instead of visible operational accountability.",
      resolution: "Defined stage ownership, escalation triggers, and workflow checkpoints that reduce hidden delays.",
      icon: UsersRound,
    },
    {
      title: "Growth creates more chaos instead of leverage",
      consequence:
        "Teams add tools, headcount, and spreadsheets before the operating structure is mature enough to scale cleanly.",
      resolution: "A practical operating blueprint for ownership, systems, reporting, and implementation priorities.",
      icon: CircleCheckBig,
    },
  ];

  const audiences = [
    {
      eyebrow: "Primary ICP",
      title: "Staffing & workforce organizations",
      description:
        "Staffing firms, recruiting agencies, contingent labor vendors, payrolling firms, and VMS-heavy organizations with operational complexity inside delivery.",
      icon: BriefcaseBusiness,
      pains: [
        "ATS/VMS fragmentation and reconciliation effort",
        "Recruiter/admin duplication across disconnected tools",
        "Account managers lacking reliable operational reporting",
        "Manual escalation chains and unclear onboarding ownership",
      ],
      outcomes: [
        "Cleaner operational ownership across sales, recruiting, delivery, and operations",
        "More reliable leadership reporting around account health, pipeline, starts, and stuck work",
        "Reduced administrative drag before adding more tools or headcount",
      ],
    },
    {
      eyebrow: "Secondary fit",
      title: "Growing owner-led organizations",
      description:
        "10-150 employee teams where founder-led execution is being replaced by managers, tools, and workflows that need more structure.",
      icon: Store,
      pains: [
        "Spreadsheet dependency for operational status",
        "Manual coordination between teams and tools",
        "Inconsistent reporting around performance and follow-up",
        "Scaling pains without a clear accountability structure",
      ],
      outcomes: [
        "A practical operating model for who owns what",
        "A system-of-record recommendation for daily work",
        "Reporting priorities that support management decisions instead of more noise",
      ],
    },
  ];

  return (
    <section id="problems" className="py-24 md:py-32">
      <div className="mx-auto w-[min(1100px,92%)]">
        <MotionReveal className="max-w-3xl">
          <p className="mb-3 text-[11px] font-semibold uppercase tracking-[0.24em] text-slate-500">
            Problems we solve
          </p>

          <h2 className="text-4xl font-semibold tracking-normal text-slate-950 sm:text-5xl lg:text-6xl">
            Operational bottlenecks show up as missed handoffs, duplicate work, and reporting nobody fully trusts
          </h2>

          <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-600">
            The issue is rarely one broken dashboard. It is usually a deeper
            operating problem: unclear ownership, fragmented system logic, manual
            reconciliation, and weak accountability between teams.
          </p>
        </MotionReveal>

        <div className="mt-16 grid gap-6 md:grid-cols-2">
          {problems.map((problem, index) => (
            <MotionReveal key={problem.title} delay={index * 0.04}>
              <ProblemCard {...problem} />
            </MotionReveal>
          ))}
        </div>

        <div id="who" className="mt-24 scroll-mt-28">
          <MotionReveal className="max-w-3xl">
            <p className="mb-3 text-[11px] font-semibold uppercase tracking-[0.24em] text-slate-500">
              Who we help
            </p>

            <h2 className="text-4xl font-semibold tracking-normal text-slate-950 sm:text-5xl lg:text-6xl">
              Built first for staffing and workforce operations, expanded carefully for scaling teams
            </h2>
          </MotionReveal>

          <div className="mt-16 grid gap-6 lg:grid-cols-2">
            {audiences.map((audience, index) => (
              <MotionReveal key={audience.title} delay={index * 0.06}>
                <AudienceCard {...audience} />
              </MotionReveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export default Problems;
