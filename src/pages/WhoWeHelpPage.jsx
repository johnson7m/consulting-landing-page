import MotionReveal from "../components/MotionReveal";
import ExpandableCard from "../components/ExpandableCard";
import MasonryGrid from "../components/MasonryGrid";
import Footer from "../sections/Footer";
import { audiences } from "../data/siteContent";
import { iconMap } from "../utils/iconMap.jsx";
import { ArrowRight, CircleCheckBig, TriangleAlert } from "lucide-react";

function List({ items, tone = "neutral" }) {
  const Icon = tone === "risk" ? TriangleAlert : CircleCheckBig;

  return (
    <ul className="mt-4 space-y-3">
      {items.map((item) => (
        <li key={item} className="flex gap-3 text-sm leading-6 text-slate-700">
          <Icon
            className={`mt-1 h-4 w-4 shrink-0 ${
              tone === "risk" ? "text-amber-600" : "text-emerald-600"
            }`}
          />
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}

function WhoWeHelpPage() {
  const triggers = [
    "Leadership no longer trusts the operating report without explanation.",
    "The same work is being updated in ATS, VMS, CRM, spreadsheets, and inboxes.",
    "Onboarding, delivery, or client escalation ownership depends on individual memory.",
    "More volume is creating more admin work instead of cleaner execution control.",
  ];

  return (
    <>
      <main>
        <section id="top" className="border-b border-slate-200 bg-stone-50 py-20 md:py-28">
          <div className="mx-auto w-[min(1100px,92%)]">
            <MotionReveal className="max-w-4xl">
              <p className="mb-5 text-[11px] font-semibold uppercase tracking-[0.28em] text-slate-500">
                Who We Help
              </p>
              <h1 className="text-4xl font-semibold leading-[1.04] tracking-normal text-slate-950 sm:text-5xl lg:text-7xl">
                Operationally complex teams that need cleaner structure before the next stage of growth.
              </h1>
              <p className="mt-8 max-w-3xl text-lg leading-8 text-slate-600">
                Visible Gap is built first around staffing and workforce
                operations, then selectively applied to growing owner-led teams
                with similar operational maturity problems.
              </p>
            </MotionReveal>
          </div>
        </section>

        <section className="py-20 md:py-28">
          <div className="mx-auto w-[min(1100px,92%)]">
            <MasonryGrid columns="lg:columns-2">
              {audiences.map((audience, index) => (
                <MotionReveal key={audience.title} delay={index * 0.05}>
                  <ExpandableCard
                    icon={iconMap[audience.iconKey]}
                    eyebrow={audience.eyebrow}
                    title={audience.title}
                    summary={audience.summary}
                  >
                    <div className="grid gap-7 sm:grid-cols-2">
                      <div>
                        <p className="text-sm font-semibold text-slate-950">
                          Operational symptoms
                        </p>
                        <List items={audience.pains} tone="risk" />
                      </div>
                      <div>
                        <p className="text-sm font-semibold text-slate-950">
                          Operating outcomes
                        </p>
                        <List items={audience.outcomes} />
                      </div>
                    </div>
                  </ExpandableCard>
                </MotionReveal>
              ))}
            </MasonryGrid>

            <MotionReveal delay={0.08} className="mt-16">
              <div className="grid gap-10 rounded-[32px] bg-white/70 p-6 shadow-[0_22px_70px_rgba(15,23,42,0.07)] ring-1 ring-slate-200 backdrop-blur-xl md:p-8 lg:grid-cols-[0.85fr_1.15fr]">
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-slate-500">
                    Fit triggers
                  </p>
                  <h2 className="mt-4 text-3xl font-semibold tracking-normal text-slate-950">
                    The clearest signal is not industry. It is operational drag.
                  </h2>
                </div>
                <div className="grid gap-4">
                  {triggers.map((trigger) => (
                    <div key={trigger} className="border-t border-slate-200 pt-4">
                      <p className="text-sm leading-7 text-slate-700">{trigger}</p>
                    </div>
                  ))}
                </div>
              </div>
            </MotionReveal>

            <MotionReveal delay={0.08} className="mt-12 flex flex-wrap gap-3">
              <a
                href="/assessment"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-slate-950 px-6 py-3.5 text-sm font-medium text-white transition hover:bg-slate-800"
              >
                Spot The Gap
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

export default WhoWeHelpPage;
