import { useState } from "react";
import MotionReveal from "../components/MotionReveal";
import Footer from "../sections/Footer";
import { solutionCategories } from "../data/siteContent";
import { iconMap } from "../utils/iconMap.jsx";

function EditorialSection({ label, title, text, defaultOpen = false }) {
  const [open, setOpen] = useState(defaultOpen);

  return (
    <div className="border-t border-slate-200 pt-6 first:border-t-0 first:pt-0">
      <button
        type="button"
        aria-expanded={open}
        onClick={() => setOpen((current) => !current)}
        className="flex w-full items-start justify-between gap-6 text-left"
      >
        <span>
          <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-slate-500">
            {label}
          </span>
          <span className="mt-2 block text-2xl font-semibold tracking-normal text-slate-950">
            {title}
          </span>
        </span>
        <span className="mt-1 text-2xl font-light leading-none text-sky-600">
          {open ? "−" : "+"}
        </span>
      </button>

      <div
        className={`grid transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
          open ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
        }`}
      >
        <div className="overflow-hidden">
          <p className="mt-4 max-w-3xl text-sm leading-7 text-slate-600">
            {text}
          </p>
        </div>
      </div>
    </div>
  );
}

function deliverableTarget(deliverable, fallbackSlug) {
  const value = deliverable.toLowerCase();

  if (value.includes("crm") || value.includes("field") || value.includes("stage")) {
    return "crm-process-cleanup";
  }
  if (value.includes("report") || value.includes("dashboard") || value.includes("metric")) {
    return value.includes("executive") || value.includes("account")
      ? "leadership-reporting"
      : "reporting-visibility";
  }
  if (value.includes("workflow") || value.includes("ats") || value.includes("vms") || value.includes("ownership")) {
    return "workflow-systems";
  }
  if (value.includes("growing") || value.includes("starter") || value.includes("automation")) {
    return "smb-operational-foundations";
  }
  if (value.includes("bottleneck") || value.includes("audit") || value.includes("maturity")) {
    return "operational-diagnostics";
  }

  return fallbackSlug;
}

const outcomeProfiles = {
  "operational-diagnostics": {
    headline: "Turn unclear operational drag into a ranked remediation path.",
    outcomes: [
      "Identify the 3-5 bottlenecks most likely to affect reporting trust, handoff speed, or management visibility.",
      "Reduce scoping ambiguity before investing in cleanup, automation, dashboards, or new systems.",
      "Create a practical 30/60/90-day sequence for ownership, reporting, and workflow fixes.",
    ],
    signals: [
      ["Constraint clarity", "Prioritized", "82%"],
      ["Remediation sequence", "Defined", "74%"],
      ["Leadership confidence", "Improved", "68%"],
    ],
  },
  "workflow-systems": {
    headline: "Reduce delays caused by unclear ownership and fragmented handoffs.",
    outcomes: [
      "Reduce onboarding and delivery delays caused by unclear stage ownership or missing escalation triggers.",
      "Clarify handoff rules between recruiting, account management, operations, compliance, and client updates.",
      "Create workflow checkpoints that make stuck work visible earlier instead of after a missed deadline.",
    ],
    signals: [
      ["Handoff clarity", "Mapped", "78%"],
      ["Escalation logic", "Defined", "70%"],
      ["Duplicate follow-up", "Reduced", "58%"],
    ],
  },
  "reporting-visibility": {
    headline: "Create reporting leaders can use without manual interpretation.",
    outcomes: [
      "Reduce manual reporting reconciliation time by targeting duplicate spreadsheet and CRM/ATS/VMS rollups.",
      "Define source-of-truth logic for pipeline, account health, starts, follow-up, and stuck work.",
      "Reduce leadership dependency on conflicting spreadsheets and side-channel status explanations.",
    ],
    signals: [
      ["Metric trust", "Strengthened", "76%"],
      ["Manual rollups", "Lower", "61%"],
      ["Decision cadence", "Clearer", "72%"],
    ],
  },
  "crm-process-cleanup": {
    headline: "Make the CRM reflect actual work instead of inherited process clutter.",
    outcomes: [
      "Reduce stage, field, and activity noise that prevents managers from seeing follow-up ownership.",
      "Clarify which fields drive reporting, which fields are optional, and which fields create friction.",
      "Improve accountability around client health, stuck work, delayed follow-up, and process compliance.",
    ],
    signals: [
      ["Field relevance", "Cleaner", "74%"],
      ["Stage clarity", "Improved", "68%"],
      ["Activity signal", "More reliable", "64%"],
    ],
  },
  "leadership-reporting": {
    headline: "Give leaders a reliable operating cadence around risk and next action.",
    outcomes: [
      "Create centralized reporting structures that reduce dependency on conflicting weekly spreadsheets.",
      "Clarify account health, pipeline status, delivery risk, ownership, and escalation priorities.",
      "Improve leadership review meetings by grounding conversations in source-defined operating signals.",
    ],
    signals: [
      ["Account visibility", "Sharper", "80%"],
      ["Escalation focus", "Clearer", "72%"],
      ["Report reliability", "Stronger", "76%"],
    ],
  },
  "smb-operational-foundations": {
    headline: "Give growing teams enough structure without enterprise complexity.",
    outcomes: [
      "Reduce spreadsheet dependency by identifying a practical system of record for daily operating work.",
      "Clarify who owns recurring workflows, follow-up, reporting inputs, and management review rhythms.",
      "Create a right-sized roadmap for automation, reporting, and process improvements that fits team capacity.",
    ],
    signals: [
      ["System of record", "Recommended", "72%"],
      ["Ownership structure", "Clearer", "68%"],
      ["Automation fit", "Prioritized", "62%"],
    ],
  },
};

function OutcomeModel({ profile }) {
  return (
    <div className="grid gap-10 border-y border-slate-200 py-10 lg:grid-cols-[0.82fr_1.18fr]">
      <div>
        <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-slate-500">
          Practical outcomes
        </p>
        <h2 className="mt-4 text-3xl font-semibold tracking-normal text-slate-950">
          {profile.headline}
        </h2>
      </div>

      <div className="space-y-8">
        <div className="space-y-4">
          {profile.outcomes.map((outcome) => (
            <p key={outcome} className="border-t border-slate-200 pt-4 text-sm leading-7 text-slate-700 first:border-t-0 first:pt-0">
              {outcome}
            </p>
          ))}
        </div>

        <div className="vg-glass rounded-[24px] p-5">
          <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-slate-500">
            Operating signal model
          </p>
          <div className="mt-5 grid gap-4">
            {profile.signals.map(([label, value, width]) => (
              <div key={label}>
                <div className="flex items-center justify-between gap-4">
                  <p className="text-sm font-medium text-slate-800">{label}</p>
                  <p className="text-sm font-semibold text-slate-950">{value}</p>
                </div>
                <div className="mt-2 h-2 overflow-hidden rounded-full bg-slate-200/80">
                  <div
                    className="h-full rounded-full bg-emerald-500"
                    style={{ width }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

function SolutionDetailPage({ slug }) {
  const solution =
    solutionCategories.find((item) => item.slug === slug) || solutionCategories[0];
  const SolutionIcon = iconMap[solution.iconKey];
  const outcomeProfile = outcomeProfiles[solution.slug] || outcomeProfiles["operational-diagnostics"];

  const sections = [
    ["Operational issue", "What is usually breaking", solution.issue],
    ["Business impact", "Why leaders start feeling drag", solution.impact],
    ["Resolution path", "What the work is meant to clarify", solution.outcome],
  ];

  return (
    <>
      <main>
        <section
          id="top"
          className="relative overflow-hidden border-b border-slate-800 bg-slate-950 py-20 text-white md:py-28"
        >
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-[radial-gradient(circle_at_18%_14%,rgba(14,165,233,0.14),transparent_34%),linear-gradient(135deg,#020617_0%,#0f172a_58%,#082f49_100%)]"
          />
          <div
            aria-hidden="true"
            className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-sky-300/40 to-transparent"
          />
          <div className="relative mx-auto grid w-[min(1100px,92%)] gap-12 lg:grid-cols-[0.95fr_0.82fr] lg:items-end">
            <MotionReveal>
              <p className="mb-5 text-[11px] font-semibold uppercase tracking-[0.28em] text-sky-300">
                Our Solutions
              </p>
              <h1 className="text-4xl font-semibold leading-[1.04] tracking-normal text-white sm:text-5xl lg:text-7xl">
                {solution.title}
              </h1>
              <p className="mt-8 max-w-3xl text-lg leading-8 text-slate-300">
                {solution.summary}
              </p>
            </MotionReveal>

            <MotionReveal delay={0.08}>
              <div className="rounded-[28px] border border-white/10 bg-white/8 p-6 shadow-[0_22px_70px_rgba(0,0,0,0.18)] backdrop-blur-xl">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-white/10 text-sky-300 ring-1 ring-white/10">
                  <SolutionIcon className="h-6 w-6" />
                </div>
                <p className="mt-6 text-sm font-semibold uppercase tracking-[0.18em] text-slate-400">
                  Primary operating aim
                </p>
                <p className="mt-3 text-lg leading-8 text-slate-200">
                  {outcomeProfile.headline}
                </p>
              </div>
            </MotionReveal>
          </div>
        </section>

        <section className="py-20 md:py-28">
          <div className="mx-auto w-[min(960px,92%)]">
            <MotionReveal className="space-y-8 border-y border-slate-200 py-10">
              {sections.map(([label, title, text], index) => (
                <EditorialSection
                  key={label}
                  label={label}
                  title={title}
                  text={text}
                  defaultOpen={index === 0}
                />
              ))}
            </MotionReveal>

            <MotionReveal delay={0.08} className="mt-14">
              <OutcomeModel profile={outcomeProfile} />
            </MotionReveal>

            <MotionReveal delay={0.08} className="mt-14">
              <div className="grid gap-10 border-b border-slate-200 pb-10 lg:grid-cols-[0.82fr_1.18fr]">
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-slate-500">
                    Related deliverables
                  </p>
                  <h2 className="mt-4 text-3xl font-semibold tracking-normal text-slate-950">
                    Work that connects into the broader solution system.
                  </h2>
                </div>
                <div className="grid gap-3">
                  {solution.deliverables.map((item) => {
                    const target = deliverableTarget(item, solution.slug);

                    return (
                      <a
                        key={item}
                        href={`/solutions/${target}`}
                        className="group flex items-center justify-between gap-4 border-t border-slate-200 py-4 text-sm font-medium text-slate-800 transition hover:text-slate-950"
                      >
                        <span>{item}</span>
                        <span className="text-xs uppercase tracking-[0.18em] text-slate-400 transition group-hover:text-sky-600">
                          View
                        </span>
                      </a>
                    );
                  })}
                </div>
              </div>
            </MotionReveal>

            <MotionReveal delay={0.08} className="mt-10 flex flex-wrap gap-3">
              <a
                href="/pricing"
                className="inline-flex items-center justify-center rounded-full bg-slate-950 px-6 py-3.5 text-sm font-medium text-white transition hover:bg-slate-800"
              >
                View Pricing
              </a>
              <a
                href="/talk-with-us"
                className="inline-flex items-center justify-center rounded-full border border-slate-300 px-6 py-3.5 text-sm font-medium text-slate-900 transition hover:bg-white"
              >
                Talk With Us
              </a>
            </MotionReveal>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}

export default SolutionDetailPage;
