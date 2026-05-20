import MotionReveal from "../components/MotionReveal";
import Footer from "../sections/Footer";
import { solutionCategories } from "../data/siteContent";
import { iconMap } from "../utils/iconMap.jsx";
import { ArrowRight, CircleCheckBig } from "lucide-react";

function SolutionDetailPage({ slug }) {
  const solution =
    solutionCategories.find((item) => item.slug === slug) || solutionCategories[0];
  const SolutionIcon = iconMap[solution.iconKey];

  return (
    <>
      <main>
        <section id="top" className="border-b border-slate-200 bg-stone-50 py-20 md:py-28">
          <div className="mx-auto grid w-[min(1100px,92%)] gap-12 lg:grid-cols-[0.95fr_1.05fr] lg:items-end">
            <MotionReveal>
              <p className="mb-5 text-[11px] font-semibold uppercase tracking-[0.28em] text-slate-500">
                Our Solutions
              </p>
              <h1 className="text-4xl font-semibold leading-[1.04] tracking-normal text-slate-950 sm:text-5xl lg:text-7xl">
                {solution.title}
              </h1>
              <p className="mt-8 max-w-3xl text-lg leading-8 text-slate-600">
                {solution.summary}
              </p>
            </MotionReveal>

            <MotionReveal delay={0.08}>
              <div className="rounded-[28px] bg-white/70 p-6 shadow-[0_20px_60px_rgba(15,23,42,0.06)] ring-1 ring-slate-200 backdrop-blur-xl">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-sky-50 text-sky-600 ring-1 ring-sky-100">
                  <SolutionIcon className="h-6 w-6" />
                </div>
                <p className="mt-6 text-sm font-semibold uppercase tracking-[0.18em] text-slate-500">
                  Practical outcome
                </p>
                <p className="mt-3 text-lg leading-8 text-slate-700">
                  {solution.outcome}
                </p>
              </div>
            </MotionReveal>
          </div>
        </section>

        <section className="py-20 md:py-28">
          <div className="mx-auto w-[min(1100px,92%)]">
            <div className="grid gap-5 lg:grid-cols-3">
              {[
                ["Operational issue", solution.issue],
                ["Business impact", solution.impact],
                ["Resolution path", solution.outcome],
              ].map(([label, text]) => (
                <MotionReveal key={label}>
                  <div className="h-full rounded-[24px] bg-white/70 p-6 shadow-[0_18px_50px_rgba(15,23,42,0.05)] ring-1 ring-slate-200 backdrop-blur-xl">
                    <p className="text-xs font-semibold uppercase tracking-[0.18em] text-slate-500">
                      {label}
                    </p>
                    <p className="mt-4 text-sm leading-7 text-slate-700">{text}</p>
                  </div>
                </MotionReveal>
              ))}
            </div>

            <MotionReveal delay={0.08} className="mt-14">
              <div className="rounded-[32px] bg-white/70 p-6 shadow-[0_22px_70px_rgba(15,23,42,0.07)] ring-1 ring-slate-200 backdrop-blur-xl md:p-8">
                <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr]">
                  <div>
                    <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-slate-500">
                      Related deliverables
                    </p>
                    <h2 className="mt-4 text-3xl font-semibold tracking-normal text-slate-950">
                      Work that can support this category.
                    </h2>
                  </div>
                  <div className="grid gap-4 sm:grid-cols-2">
                    {solution.deliverables.map((item) => (
                      <div key={item} className="flex gap-3 border-t border-slate-200 pt-4">
                        <CircleCheckBig className="mt-1 h-4 w-4 shrink-0 text-emerald-600" />
                        <p className="text-sm leading-6 text-slate-700">{item}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </MotionReveal>

            <MotionReveal delay={0.08} className="mt-12 flex flex-wrap gap-3">
              <a
                href="/pricing"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-slate-950 px-6 py-3.5 text-sm font-medium text-white transition hover:bg-slate-800"
              >
                View Pricing
                <ArrowRight className="h-4 w-4" />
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
