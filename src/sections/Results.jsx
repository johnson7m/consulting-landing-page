import MotionReveal from "../components/MotionReveal";
import ExpandableCard from "../components/ExpandableCard";
import MasonryGrid from "../components/MasonryGrid";
import { results } from "../data/siteContent";
import { iconMap } from "../utils/iconMap.jsx";
import { CircleCheckBig, FileSpreadsheet, UsersRound } from "lucide-react";

function OutcomeStat({ icon, title, text }) {
  const Icon = icon;

  return (
    <div className="border-t border-slate-200 pt-5">
      <div className="flex items-center gap-2 text-sky-600">
        <Icon className="h-4 w-4" />
        <p className="text-sm font-medium text-slate-950">{title}</p>
      </div>
      <p className="mt-3 text-sm leading-7 text-slate-600">{text}</p>
    </div>
  );
}

function Results() {
  return (
    <section id="results" className="py-20 md:py-28">
      <div className="mx-auto w-[min(1100px,92%)]">
        <div className="grid gap-12 lg:grid-cols-[0.95fr_1.05fr] lg:items-end">
          <MotionReveal className="max-w-3xl">
            <p className="mb-3 text-[11px] font-semibold uppercase tracking-[0.24em] text-slate-500">
              Results
            </p>

            <h2 className="text-3xl font-semibold tracking-normal text-slate-950 sm:text-4xl lg:text-5xl">
              Practical outcomes without inflated claims.
            </h2>

            <p className="mt-6 max-w-2xl text-base leading-8 text-slate-600">
              Bottleneck-resolution work is measured in reduced reconciliation
              effort, clearer ownership, more reliable reporting, and operating
              rhythms leaders can act on.
            </p>
          </MotionReveal>

          <MotionReveal delay={0.08}>
            <div className="grid gap-4 border-t border-slate-200 pt-5 sm:grid-cols-3 lg:grid-cols-1">
              {[
                "Confident leadership decisions",
                "Defined workflow ownership",
                "Trusted operating reports",
              ].map((item) => (
                <div key={item} className="flex items-center gap-3">
                  <CircleCheckBig className="h-4 w-4 shrink-0 text-emerald-600" />
                  <p className="text-sm font-medium leading-6 text-slate-800">
                    {item}
                  </p>
                </div>
              ))}
            </div>
          </MotionReveal>
        </div>

        <MasonryGrid className="mx-auto mt-12 max-w-[960px]" columns="lg:columns-2">
          {results.map((result, index) => (
            <MotionReveal key={result.title} delay={index * 0.05}>
              <ExpandableCard
                icon={iconMap[result.iconKey]}
                eyebrow="Sanitized project pattern"
                title={result.title}
                summary={result.summary}
              >
                <ul className="space-y-3">
                  {result.details.map((item) => (
                    <li key={item} className="text-sm leading-6 text-slate-700">
                      {item}
                    </li>
                  ))}
                </ul>
                <p className="mt-5 rounded-2xl bg-stone-50/80 px-4 py-3 text-sm font-medium text-slate-700 ring-1 ring-slate-200">
                  {result.meta}
                </p>
              </ExpandableCard>
            </MotionReveal>
          ))}
        </MasonryGrid>

        <MotionReveal delay={0.08} className="mt-12 grid gap-5 sm:grid-cols-2">
          <OutcomeStat
            icon={FileSpreadsheet}
            title="Less manual reconciliation"
            text="Reduce repeated status checks, report cleanup, and one-off explanations."
          />
          <OutcomeStat
            icon={UsersRound}
            title="Better accountability conversations"
            text="Give leaders and operators a shared view of ownership, risk, and next action."
          />
        </MotionReveal>
      </div>
    </section>
  );
}

export default Results;
