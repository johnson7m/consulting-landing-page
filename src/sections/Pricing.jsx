import MotionReveal from "../components/MotionReveal";
import ExpandableCard from "../components/ExpandableCard";
import MasonryGrid from "../components/MasonryGrid";
import { pricingDeliverables } from "../data/siteContent";
import { iconMap } from "../utils/iconMap.jsx";
import { CircleCheckBig } from "lucide-react";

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
        <p className="text-sm font-medium text-white">
          Transparent, scope-aware pricing
        </p>
      </div>
      <p className="mt-4 text-sm leading-7 text-slate-300">
        Final pricing depends on operational complexity, number of systems,
        urgency, and implementation depth. These ranges help leaders understand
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

function PricingCard({ item }) {
  return (
    <div className="pricing-shine-card relative isolate h-full overflow-hidden rounded-[28px]">
      <ExpandableCard
        icon={iconMap[item.iconKey]}
        eyebrow={item.label}
        title={item.title}
        summary={item.summary}
        className="relative z-10 h-full rounded-[28px] bg-transparent shadow-none ring-0"
      >
        <p className="text-2xl font-semibold text-slate-950">{item.price}</p>

        <div className="mt-5 grid gap-5">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-slate-500">
              You receive
            </p>
            <ul className="mt-3 space-y-2">
              {item.receives.map((receive) => (
                <li key={receive} className="flex gap-3 text-sm leading-6 text-slate-700">
                  <CircleCheckBig className="mt-1 h-4 w-4 shrink-0 text-emerald-600" />
                  <span>{receive}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
            <div className="border-t border-slate-200 pt-4">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-slate-500">
                Timeline
              </p>
              <p className="mt-2 text-sm leading-6 text-slate-700">
                {item.timeline}
              </p>
            </div>
            <div className="border-t border-slate-200 pt-4">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-slate-500">
                Best for
              </p>
              <p className="mt-2 text-sm leading-6 text-slate-700">
                {item.bestFor}
              </p>
            </div>
          </div>
        </div>
      </ExpandableCard>
    </div>
  );
}

function Pricing() {
  return (
    <section id="pricing" className="border-t border-slate-200/80 py-20 md:py-28">
      <div className="mx-auto w-[min(1100px,92%)]">
        <div className="grid gap-12 lg:grid-cols-[1fr_0.72fr] lg:items-end">
          <MotionReveal className="max-w-3xl">
            <p className="mb-3 text-[11px] font-semibold uppercase tracking-[0.24em] text-slate-500">
              Pricing
            </p>

            <h1 className="text-4xl font-semibold tracking-normal text-slate-950 sm:text-5xl lg:text-6xl">
              Project-based pricing for diagnostic and implementation work.
            </h1>

            <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-600">
              Transparent ranges without turning operational work into a
              commodity. Open each card for scope, timeline, and fit.
            </p>
          </MotionReveal>

          <MotionReveal delay={0.08}>
            <ScopeNote />
          </MotionReveal>
        </div>

        <MasonryGrid className="mt-14" columns="md:columns-2 lg:columns-3">
          {pricingDeliverables.map((item, index) => (
            <MotionReveal key={item.title} delay={index * 0.04}>
              <PricingCard item={item} />
            </MotionReveal>
          ))}
        </MasonryGrid>

        <MotionReveal delay={0.1} className="mt-12">
          <div className="flex flex-col gap-4 border-t border-slate-200 pt-8 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="text-sm font-semibold text-slate-950">
                Not sure where to start?
              </p>
              <p className="mt-2 text-sm leading-6 text-slate-600">
                Most teams begin with an Operational Bottleneck Assessment or
                Workflow & Systems Resolution Blueprint.
              </p>
            </div>
            <a
              href="/talk-with-us"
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
