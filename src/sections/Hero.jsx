import { useEffect, useRef, useState } from "react";
import MotionReveal from "../components/MotionReveal";
import {
  BarChart3,
  BriefcaseBusiness,
  GitBranch,
  MonitorCheck,
  ShieldCheck,
  TriangleAlert,
} from "lucide-react";

function SignalRow({ label, value, width, color }) {
  return (
    <div>
      <div className="flex items-center justify-between gap-4">
        <p className="text-sm font-medium text-slate-800">{label}</p>
        <span className="text-sm font-semibold text-slate-950">{value}</span>
      </div>
      <div className="mt-2 h-2 overflow-hidden rounded-full bg-slate-200/80">
        <div
          className={`h-full rounded-full transition-all duration-500 ${color}`}
          style={{ width }}
        />
      </div>
    </div>
  );
}

function DiagnosticCarousel() {
  const slides = [
    {
      label: "Manual reconciliation load",
      status: "High",
      title: "ATS/VMS records need too much human repair before leaders can act.",
      insight:
        "Repeated status checks and mismatched fields are early signs that delivery data is not structurally reliable.",
      action: "Map the reconciliation points and define source ownership.",
      icon: TriangleAlert,
      tone: {
        ring: "ring-rose-200",
        bg: "bg-rose-50",
        text: "text-rose-700",
        bar: "bg-rose-500",
      },
      rows: [
        ["ATS/VMS agreement", "Weak", "78%"],
        ["Admin duplicate effort", "Elevated", "64%"],
      ],
    },
    {
      label: "Ownership clarity",
      status: "Mixed",
      title: "Handoffs are happening, but accountability is not always visible.",
      insight:
        "When delayed work depends on individual memory, escalation gets reactive and managers lose clean line of sight.",
      action: "Define stage owners, triggers, and escalation thresholds.",
      icon: GitBranch,
      tone: {
        ring: "ring-amber-200",
        bg: "bg-amber-50",
        text: "text-amber-700",
        bar: "bg-amber-500",
      },
      rows: [
        ["Onboarding checkpoints", "Uneven", "58%"],
        ["Escalation paths", "Partial", "46%"],
      ],
    },
    {
      label: "Reporting reliability",
      status: "Needs structure",
      title: "Leadership reporting exists, but the numbers still require explanation.",
      insight:
        "A report is only useful when source logic, metric definitions, and ownership are trusted across the operating team.",
      action: "Define metric logic, report ownership, and review cadence.",
      icon: BarChart3,
      tone: {
        ring: "ring-sky-200",
        bg: "bg-sky-50",
        text: "text-sky-700",
        bar: "bg-sky-500",
      },
      rows: [
        ["Metric definitions", "In progress", "62%"],
        ["Decision cadence", "Unclear", "52%"],
      ],
    },
    {
      label: "Scaling readiness",
      status: "Controlled",
      title: "The right operating structure creates leverage before more tools.",
      insight:
        "Clean ownership, reliable reporting, and visible handoffs make growth easier to absorb without adding chaos.",
      action: "Sequence process fixes before automation or headcount.",
      icon: ShieldCheck,
      tone: {
        ring: "ring-emerald-200",
        bg: "bg-emerald-50",
        text: "text-emerald-700",
        bar: "bg-emerald-500",
      },
      rows: [
        ["Ownership model", "Stronger", "74%"],
        ["Operating cadence", "Visible", "70%"],
      ],
    },
  ];

  const [activeIndex, setActiveIndex] = useState(0);
  const dragStartXRef = useRef(null);
  const carouselRef = useRef(null);
  const activeSlide = slides[activeIndex];
  const SignalIcon = activeSlide.icon;

  const moveSlide = (direction) => {
    setActiveIndex((current) => {
      const nextIndex = current + direction;
      if (nextIndex < 0) return slides.length - 1;
      if (nextIndex >= slides.length) return 0;
      return nextIndex;
    });
  };

  useEffect(() => {
    const interval = window.setInterval(() => {
      setActiveIndex((current) => (current + 1) % slides.length);
    }, 5200);

    return () => window.clearInterval(interval);
  }, [slides.length]);

  return (
    <div
      ref={carouselRef}
      className="vg-glass relative min-h-[570px] cursor-grab select-none overflow-hidden rounded-[32px] p-5 [touch-action:pan-y] active:cursor-grabbing sm:min-h-[548px] sm:p-6 lg:min-h-[568px]"
      onPointerDown={(event) => {
        dragStartXRef.current = event.clientX;
      }}
      onPointerUp={(event) => {
        if (dragStartXRef.current === null) return;
        const delta = event.clientX - dragStartXRef.current;
        dragStartXRef.current = null;

        if (Math.abs(delta) < 42) {
          const rect = carouselRef.current?.getBoundingClientRect();
          if (rect && event.target instanceof HTMLElement && event.target.closest("button") === null) {
            moveSlide(event.clientX > rect.left + rect.width / 2 ? 1 : -1);
          }
          return;
        }
        moveSlide(delta < 0 ? 1 : -1);
      }}
      onPointerCancel={() => {
        dragStartXRef.current = null;
      }}
    >
      <div aria-hidden="true" className="absolute inset-0 bg-white/24" />
      <div
        aria-hidden="true"
        className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-sky-500/40 to-transparent"
      />

      <div className="relative">
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-slate-500">
              Diagnostic Signals
            </p>
            <p className="mt-2 text-sm font-medium text-slate-950">
              Lightweight snapshots of where operations may be carrying drag.
            </p>
          </div>
          <div
            className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full ${activeSlide.tone.bg} ${activeSlide.tone.text} ring-1 ${activeSlide.tone.ring}`}
          >
            <SignalIcon className="h-4 w-4" />
          </div>
        </div>

        <div className="mt-8 flex min-h-[360px] flex-col rounded-[24px] border border-slate-200/70 bg-white/52 p-5 backdrop-blur-md sm:min-h-[330px] sm:p-6 lg:min-h-[350px]">
          <div className="flex flex-wrap items-center gap-3">
            <span
              className={`rounded-full px-3 py-1 text-xs font-semibold ${activeSlide.tone.bg} ${activeSlide.tone.text} ring-1 ${activeSlide.tone.ring}`}
            >
              {activeSlide.status}
            </span>
            <span className="text-xs font-semibold uppercase tracking-[0.18em] text-slate-500">
              {activeSlide.label}
            </span>
          </div>

          <h3 className="mt-5 text-2xl font-semibold leading-8 tracking-normal text-slate-950">
            {activeSlide.title}
          </h3>
          <p className="mt-4 text-sm leading-7 text-slate-600">
            {activeSlide.insight}
          </p>

          <div className="mt-auto grid gap-4 pt-6">
            {activeSlide.rows.map(([label, value, width]) => (
              <SignalRow
                key={label}
                label={label}
                value={value}
                width={width}
                color={activeSlide.tone.bar}
              />
            ))}
          </div>
        </div>

        <div className="mt-5 flex min-h-[48px] flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-sm font-medium leading-6 text-slate-700">
            <span className="text-slate-950">Next action:</span> {activeSlide.action}
          </p>
          <div className="flex gap-2">
            {slides.map((slide, index) => (
              <button
                key={slide.label}
                type="button"
                aria-label={`Show ${slide.label}`}
                onPointerDown={(event) => event.stopPropagation()}
                onPointerUp={(event) => event.stopPropagation()}
                onClick={(event) => {
                  event.stopPropagation();
                  setActiveIndex(index);
                }}
                className={`h-2.5 rounded-full transition-all duration-300 ${
                  activeIndex === index
                    ? "w-8 bg-slate-950"
                    : "w-2.5 bg-slate-300 hover:bg-slate-400"
                }`}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

function Hero() {
  return (
    <section
      id="top"
      className="relative overflow-hidden border-b border-slate-200 bg-stone-50 pt-20 md:pt-24 lg:pt-28"
    >
      <div className="relative mx-auto w-[min(1100px,92%)] pb-24 md:pb-28 lg:pb-32">
        <div className="grid gap-16 lg:grid-cols-[1.02fr_0.98fr] lg:items-center">
          <MotionReveal>
            <p className="mb-5 text-[11px] font-semibold uppercase tracking-[0.28em] text-slate-500">
              Operational Bottleneck Assessment & Systems Execution
            </p>

            <h1 className="max-w-3xl text-4xl font-semibold leading-[1.04] tracking-normal text-slate-950 sm:text-5xl lg:text-7xl">
              Resolve the bottlenecks that make operations hard to scale.
            </h1>

            <p className="mt-8 max-w-2xl text-[17px] leading-8 text-slate-600 md:text-xl">
              Visible Gap helps staffing, workforce, and growing organizations
              identify the ownership gaps, manual handoffs, fragmented systems,
              and unreliable reporting that slow execution and weaken leadership
              decision confidence.
            </p>

            <div className="mt-10 flex flex-wrap gap-4">
              <a
                href="#assessment"
                className="rounded-full bg-slate-950 px-6 py-3.5 text-sm font-medium text-white transition hover:bg-slate-800"
              >
                Identify Operational Bottlenecks
              </a>

              <a
                href="#solutions"
                className="rounded-full border border-slate-300 px-6 py-3.5 text-sm font-medium text-slate-900 transition hover:bg-white"
              >
                Explore Solutions
              </a>
            </div>

            <div className="mt-14 grid max-w-2xl gap-8 sm:grid-cols-2">
              <MotionReveal delay={0.08} y={16} className="border-t border-slate-200 pt-5">
                <div className="flex items-center gap-2 text-sky-600">
                  <BriefcaseBusiness className="h-4 w-4" />
                  <span className="text-sm font-medium text-slate-950">
                    Staffing & workforce operators
                  </span>
                </div>

                <p className="mt-3 text-sm leading-7 text-slate-600">
                  ATS/VMS reconciliation, onboarding delays, recruiter/admin
                  duplication, account health reporting, and escalation ownership.
                </p>
              </MotionReveal>

              <MotionReveal delay={0.14} y={16} className="border-t border-slate-200 pt-5">
                <div className="flex items-center gap-2 text-sky-600">
                  <MonitorCheck className="h-4 w-4" />
                  <span className="text-sm font-medium text-slate-950">
                    Scaling owner-led teams
                  </span>
                </div>

                <p className="mt-3 text-sm leading-7 text-slate-600">
                  For 10-150 employee organizations where spreadsheet dependency,
                  tool sprawl, and informal ownership are starting to break execution.
                </p>
              </MotionReveal>
            </div>
          </MotionReveal>

          <MotionReveal delay={0.12}>
            <DiagnosticCarousel />
          </MotionReveal>
        </div>
      </div>
    </section>
  );
}

export default Hero;
