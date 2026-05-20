import MotionReveal from "../components/MotionReveal";
import ExpandableCard from "../components/ExpandableCard";
import MasonryGrid from "../components/MasonryGrid";
import Footer from "../sections/Footer";
import { solutionCategories } from "../data/siteContent";
import { iconMap } from "../utils/iconMap.jsx";
import { ArrowRight, CircleCheckBig } from "lucide-react";

function SolutionsPage() {
  return (
    <>
      <main>
        <section id="top" className="border-b border-slate-200 bg-stone-50 py-20 md:py-28">
          <div className="mx-auto w-[min(1100px,92%)]">
            <MotionReveal className="max-w-4xl">
              <p className="mb-5 text-[11px] font-semibold uppercase tracking-[0.28em] text-slate-500">
                Our Solutions
              </p>
              <h1 className="text-4xl font-semibold leading-[1.04] tracking-normal text-slate-950 sm:text-5xl lg:text-7xl">
                Modular work for diagnosing and resolving operational bottlenecks.
              </h1>
              <p className="mt-8 max-w-3xl text-lg leading-8 text-slate-600">
                Each solution is designed to move from ambiguous operational drag
                to clearer ownership, reporting, workflow logic, and implementation
                priorities.
              </p>
            </MotionReveal>
          </div>
        </section>

        <section className="py-20 md:py-28">
          <div className="mx-auto w-[min(1100px,92%)]">
            <MasonryGrid columns="md:columns-2 lg:columns-3">
              {solutionCategories.map((solution, index) => (
                <MotionReveal key={solution.slug} delay={index * 0.04}>
                  <ExpandableCard
                    icon={iconMap[solution.iconKey]}
                    title={solution.title}
                    summary={solution.summary}
                    action={{
                      label: "View Details",
                      href: `/solutions/${solution.slug}`,
                    }}
                  >
                    <div className="space-y-5">
                      <div>
                        <p className="text-xs font-semibold uppercase tracking-[0.18em] text-slate-500">
                          Operational issue
                        </p>
                        <p className="mt-2 text-sm leading-6 text-slate-700">
                          {solution.issue}
                        </p>
                      </div>
                      <div>
                        <p className="text-xs font-semibold uppercase tracking-[0.18em] text-slate-500">
                          Deliverables
                        </p>
                        <ul className="mt-3 space-y-2">
                          {solution.deliverables.map((item) => (
                            <li key={item} className="flex gap-3 text-sm leading-6 text-slate-700">
                              <CircleCheckBig className="mt-1 h-4 w-4 shrink-0 text-emerald-600" />
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </ExpandableCard>
                </MotionReveal>
              ))}
            </MasonryGrid>

            <MotionReveal delay={0.1} className="mt-12">
              <div className="flex flex-col gap-4 border-t border-slate-200 pt-8 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <p className="text-sm font-semibold text-slate-950">
                    Need a starting point?
                  </p>
                  <p className="mt-2 text-sm leading-6 text-slate-600">
                    The assessment is the fastest way to surface which solution
                    category likely fits.
                  </p>
                </div>
                <a
                  href="/assessment"
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-slate-950 px-6 py-3.5 text-sm font-medium text-white transition hover:bg-slate-800"
                >
                  Spot The Gap
                  <ArrowRight className="h-4 w-4" />
                </a>
              </div>
            </MotionReveal>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}

export default SolutionsPage;
