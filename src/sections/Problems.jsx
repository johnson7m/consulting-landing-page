import MotionReveal from "../components/MotionReveal";
import ExpandableCard from "../components/ExpandableCard";
import MasonryGrid from "../components/MasonryGrid";
import { audiences, problems } from "../data/siteContent";
import { iconMap } from "../utils/iconMap.jsx";

function DetailList({ items }) {
  return (
    <ul className="space-y-3">
      {items.map((item) => (
        <li key={item} className="flex gap-3 text-sm leading-6 text-slate-700">
          <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-sky-500" />
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}

function Problems() {
  return (
    <section id="problems" className="py-20 md:py-28">
      <div className="mx-auto w-[min(1100px,92%)]">
        <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-end">
          <MotionReveal>
            <p className="mb-3 text-[11px] font-semibold uppercase tracking-[0.24em] text-slate-500">
              Problems we solve
            </p>

            <h2 className="text-3xl font-semibold tracking-normal text-slate-950 sm:text-4xl lg:text-5xl">
              Operational bottlenecks usually hide inside ordinary work.
            </h2>
          </MotionReveal>

          <MotionReveal delay={0.08}>
            <p className="max-w-2xl text-base leading-8 text-slate-600 lg:ml-auto">
              The issue is rarely one broken dashboard. It is usually unclear
              ownership, fragmented system logic, manual reconciliation, and weak
              accountability between teams. Open a card to see the consequence
              and resolution path.
            </p>
          </MotionReveal>
        </div>

        <MasonryGrid className="mt-12" columns="md:columns-2">
          {problems.map((problem, index) => (
            <MotionReveal key={problem.title} delay={index * 0.04}>
              <ExpandableCard
                icon={iconMap[problem.iconKey]}
                title={problem.title}
                summary={problem.summary}
              >
                <DetailList items={problem.details} />
              </ExpandableCard>
            </MotionReveal>
          ))}
        </MasonryGrid>

        <div id="who" className="mt-20 scroll-mt-28">
          <div className="grid gap-10 lg:grid-cols-[0.78fr_1.22fr] lg:items-start">
            <MotionReveal>
              <p className="mb-3 text-[11px] font-semibold uppercase tracking-[0.24em] text-slate-500">
                Who we help
              </p>

              <h2 className="text-3xl font-semibold tracking-normal text-slate-950 sm:text-4xl lg:text-5xl">
                Built first for staffing operations, expanded carefully for growing teams.
              </h2>

              <a
                href="/who-we-help"
                className="mt-8 inline-flex items-center justify-center rounded-full border border-slate-300 px-5 py-3 text-sm font-medium text-slate-900 transition hover:bg-white"
              >
                Explore Fit
              </a>
            </MotionReveal>

            <div className="grid gap-5">
              {audiences.map((audience, index) => (
                <MotionReveal key={audience.title} delay={index * 0.05}>
                  <ExpandableCard
                    icon={iconMap[audience.iconKey]}
                    eyebrow={audience.eyebrow}
                    title={audience.title}
                    summary={audience.summary}
                    action={{ label: "View Audience Details", href: "/who-we-help" }}
                  >
                    <div className="grid gap-6 sm:grid-cols-2">
                      <div>
                        <p className="text-sm font-semibold text-slate-950">
                          Operational symptoms
                        </p>
                        <DetailList items={audience.pains} />
                      </div>
                      <div>
                        <p className="text-sm font-semibold text-slate-950">
                          Operating outcomes
                        </p>
                        <DetailList items={audience.outcomes} />
                      </div>
                    </div>
                  </ExpandableCard>
                </MotionReveal>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Problems;
