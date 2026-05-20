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

function SolutionDetailPage({ slug }) {
  const solution =
    solutionCategories.find((item) => item.slug === slug) || solutionCategories[0];
  const SolutionIcon = iconMap[solution.iconKey];

  const sections = [
    ["Operational issue", "What is usually breaking", solution.issue],
    ["Business impact", "Why leaders start feeling drag", solution.impact],
    ["Resolution path", "What the work is meant to clarify", solution.outcome],
  ];

  return (
    <>
      <main>
        <section id="top" className="border-b border-slate-200 bg-stone-50 py-20 md:py-28">
          <div className="mx-auto grid w-[min(1100px,92%)] gap-12 lg:grid-cols-[0.95fr_0.82fr] lg:items-end">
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
              <div className="vg-glass rounded-[28px] p-6">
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
