import MotionReveal from "../components/MotionReveal";
import ExpandableCard from "../components/ExpandableCard";
import MasonryGrid from "../components/MasonryGrid";
import { solutionCategories } from "../data/siteContent";
import { iconMap } from "../utils/iconMap.jsx";
import { ArrowUpRight, BarChart3, ClipboardCheck, GitBranch } from "lucide-react";

function ServicesVisual() {
  const steps = [
    ["Evidence", "Reports, fields, handoffs, escalations, and workarounds"],
    ["Diagnosis", "Where work stalls, duplicates, or lacks ownership"],
    ["Resolution", "Workflow, reporting, and system changes in sequence"],
  ];

  return (
    <div className="rounded-[28px] bg-white/70 p-5 shadow-[0_20px_60px_rgba(15,23,42,0.06)] ring-1 ring-slate-200 backdrop-blur-xl sm:p-6">
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-slate-500">
            Resolution model
          </p>
          <p className="mt-2 text-sm font-medium text-slate-950">
            Diagnose constraints before prescribing tools.
          </p>
        </div>
        <ClipboardCheck className="h-5 w-5 text-sky-600" />
      </div>

      <div className="mt-6 grid gap-3">
        {steps.map(([label, detail], index) => (
          <div
            key={label}
            className="grid grid-cols-[auto_1fr] gap-4 rounded-2xl bg-white/60 p-4 ring-1 ring-slate-200"
          >
            <div className="flex h-8 w-8 items-center justify-center rounded-full bg-slate-950 text-sm font-semibold text-white">
              {index + 1}
            </div>
            <div>
              <p className="text-sm font-semibold text-slate-950">{label}</p>
              <p className="mt-1 text-sm leading-6 text-slate-600">{detail}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function Services() {
  return (
    <section id="solutions" className="border-t border-slate-200/80 py-20 md:py-28">
      <div className="mx-auto w-[min(1100px,92%)]">
        <div className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:items-start">
          <MotionReveal>
            <p className="mb-3 text-[11px] font-semibold uppercase tracking-[0.24em] text-slate-500">
              Our solutions
            </p>

            <h2 className="text-3xl font-semibold tracking-normal text-slate-950 sm:text-4xl lg:text-5xl">
              Diagnostic work that moves from bottleneck to operating structure.
            </h2>

            <p className="mt-6 max-w-2xl text-base leading-8 text-slate-600">
              Each solution clarifies the operational issue, business impact, and
              practical resolution. The homepage keeps the layer concise; the
              dedicated solution pages go deeper.
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href="/solutions"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-slate-950 px-5 py-3 text-sm font-medium text-white transition hover:bg-slate-800"
              >
                View All Solutions
                <ArrowUpRight className="h-4 w-4" />
              </a>
              <a
                href="/pricing"
                className="inline-flex items-center justify-center rounded-full border border-slate-300 px-5 py-3 text-sm font-medium text-slate-900 transition hover:bg-white"
              >
                See Pricing
              </a>
            </div>
          </MotionReveal>

          <MotionReveal delay={0.08}>
            <ServicesVisual />
          </MotionReveal>
        </div>

        <MasonryGrid className="mt-12" columns="md:columns-2 lg:columns-3">
          {solutionCategories.slice(0, 6).map((solution, index) => (
            <MotionReveal key={solution.slug} delay={index * 0.04}>
              <ExpandableCard
                icon={iconMap[solution.iconKey]}
                title={solution.title}
                summary={solution.summary}
                action={{
                  label: "Open Solution",
                  href: `/solutions/${solution.slug}`,
                }}
              >
                <div className="space-y-5">
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-[0.18em] text-slate-500">
                      Business impact
                    </p>
                    <p className="mt-2 text-sm leading-6 text-slate-700">
                      {solution.impact}
                    </p>
                  </div>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-[0.18em] text-slate-500">
                      Practical outcome
                    </p>
                    <p className="mt-2 text-sm font-medium leading-6 text-slate-950">
                      {solution.outcome}
                    </p>
                  </div>
                </div>
              </ExpandableCard>
            </MotionReveal>
          ))}
        </MasonryGrid>

        <MotionReveal delay={0.08} className="mt-12">
          <div className="grid gap-5 border-t border-slate-200 pt-8 md:grid-cols-3">
            <div className="flex items-center gap-3 text-slate-700">
              <BarChart3 className="h-4 w-4 text-sky-600" />
              <p className="text-sm font-medium text-slate-950">
                Less reporting guesswork
              </p>
            </div>
            <div className="flex items-center gap-3 text-slate-700">
              <GitBranch className="h-4 w-4 text-sky-600" />
              <p className="text-sm font-medium text-slate-950">
                Clearer ownership
              </p>
            </div>
            <div className="flex items-center gap-3 text-slate-700">
              <ClipboardCheck className="h-4 w-4 text-sky-600" />
              <p className="text-sm font-medium text-slate-950">
                More reliable execution control
              </p>
            </div>
          </div>
        </MotionReveal>
      </div>
    </section>
  );
}

export default Services;
