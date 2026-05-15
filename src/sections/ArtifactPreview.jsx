import MotionReveal from "../components/MotionReveal";
import { ArrowUpRight, BarChart3, ClipboardCheck, GitBranch } from "lucide-react";

function ArtifactRow({ label, current, next }) {
  return (
    <div className="grid gap-3 border-b border-slate-200 px-4 py-4 last:border-b-0 md:grid-cols-[0.8fr_1fr_1fr] md:items-start">
      <p className="text-xs font-semibold uppercase tracking-[0.18em] text-slate-500">
        {label}
      </p>
      <p className="text-sm leading-6 text-slate-700">{current}</p>
      <p className="text-sm font-medium leading-6 text-slate-950">{next}</p>
    </div>
  );
}

function ArtifactPreview() {
  const rows = [
    {
      label: "Bottleneck",
      current: "Pipeline status is updated across CRM fields, spreadsheets, and team messages.",
      next: "Define one source of truth for stage, owner, risk, and next action.",
    },
    {
      label: "Ownership",
      current: "Handoffs depend on individual follow-up instead of visible operating triggers.",
      next: "Document ownership by stage and the fields required before work moves forward.",
    },
    {
      label: "Reporting",
      current: "Leadership sees activity after manual cleanup instead of during the week.",
      next: "Build a weekly operating view for pipeline, stuck work, account health, and escalation risk.",
    },
  ];

  return (
    <section className="border-t border-slate-200 bg-white py-24 md:py-32">
      <div className="mx-auto w-[min(1100px,92%)]">
        <div className="grid gap-14 lg:grid-cols-[0.8fr_1.2fr] lg:items-center">
          <MotionReveal>
            <p className="mb-3 text-[11px] font-semibold uppercase tracking-[0.24em] text-slate-500">
              Sample output
            </p>

            <h2 className="text-4xl font-semibold tracking-normal text-slate-950 sm:text-5xl lg:text-6xl">
              A useful engagement leaves behind operational accountability artifacts
            </h2>

            <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-600">
              The work should make execution easier after the call is over. A
              bottleneck assessment or resolution blueprint can produce a practical
              accountability map, reporting reliability notes, workflow ownership,
              and an implementation backlog.
            </p>

            <div className="mt-10 grid gap-5 sm:grid-cols-3">
              <div className="border-t border-slate-200 pt-5">
                <ClipboardCheck className="h-4 w-4 text-sky-600" />
                <p className="mt-3 text-sm font-medium text-slate-950">Bottleneck map</p>
              </div>
              <div className="border-t border-slate-200 pt-5">
                <GitBranch className="h-4 w-4 text-sky-600" />
                <p className="mt-3 text-sm font-medium text-slate-950">Ownership notes</p>
              </div>
              <div className="border-t border-slate-200 pt-5">
                <BarChart3 className="h-4 w-4 text-sky-600" />
                <p className="mt-3 text-sm font-medium text-slate-950">Reporting reliability</p>
              </div>
            </div>
          </MotionReveal>

          <MotionReveal delay={0.08}>
            <div className="overflow-hidden rounded-[28px] bg-stone-50 shadow-[0_20px_60px_rgba(15,23,42,0.06)] ring-1 ring-slate-200">
              <div className="flex items-start justify-between gap-4 border-b border-slate-200 bg-white px-5 py-5">
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-slate-500">
                    Bottleneck assessment excerpt
                  </p>
                  <p className="mt-2 text-sm font-medium text-slate-950">
                    Example structure, adapted to each engagement
                  </p>
                </div>
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-sky-50 text-sky-600 ring-1 ring-sky-100">
                  <ArrowUpRight className="h-4 w-4" />
                </div>
              </div>

              <div className="grid grid-cols-1 bg-white md:grid-cols-[0.8fr_1fr_1fr]">
                <div className="hidden border-b border-slate-200 px-4 py-3 text-xs font-semibold uppercase tracking-[0.18em] text-slate-500 md:block">
                  Area
                </div>
                <div className="hidden border-b border-slate-200 px-4 py-3 text-xs font-semibold uppercase tracking-[0.18em] text-slate-500 md:block">
                  Current state
                </div>
                <div className="hidden border-b border-slate-200 px-4 py-3 text-xs font-semibold uppercase tracking-[0.18em] text-slate-500 md:block">
                  Recommended next step
                </div>
              </div>

              <div className="bg-white">
                {rows.map((row) => (
                  <ArtifactRow key={row.label} {...row} />
                ))}
              </div>
            </div>
          </MotionReveal>
        </div>
      </div>
    </section>
  );
}

export default ArtifactPreview;
