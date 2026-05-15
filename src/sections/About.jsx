import MotionReveal from "../components/MotionReveal";
import { Eye, ListChecks, Workflow } from "lucide-react";

function Principle({ icon, title, text }) {
  const PrincipleIcon = icon;

  return (
    <div className="border-t border-slate-200 pt-5">
      <div className="flex items-center gap-2 text-sky-600">
        <PrincipleIcon className="h-4 w-4" />
        <p className="text-sm font-medium text-slate-950">{title}</p>
      </div>

      <p className="mt-3 text-sm leading-7 text-slate-600">{text}</p>
    </div>
  );
}

function About() {
  const principles = [
    {
      title: "Accountability before complexity",
      text: "The right answer is usually clearer ownership, fewer manual workarounds, and a reporting cadence leaders can trust.",
      icon: Eye,
    },
    {
      title: "Built from inside operations",
      text: "Systems should reflect how teams sell, recruit, onboard, reconcile data, escalate issues, and make decisions day to day.",
      icon: Workflow,
    },
    {
      title: "Implementation-oriented",
      text: "Every engagement is designed to leave behind ownership decisions, operating priorities, and implementation artifacts.",
      icon: ListChecks,
    },
  ];

  return (
    <section id="about" className="border-t border-slate-200 bg-transparent py-24 md:py-32">
      <div className="mx-auto w-[min(1100px,92%)]">
        <div className="grid gap-16 lg:grid-cols-[0.9fr_1.1fr] lg:items-start">
          <MotionReveal>
            <p className="mb-3 text-[11px] font-semibold uppercase tracking-[0.24em] text-slate-500">
              About Visible Gap
            </p>

            <h2 className="text-4xl font-semibold tracking-normal text-slate-950 sm:text-5xl lg:text-6xl">
              An operational systems partner for leaders scaling through complexity
            </h2>
          </MotionReveal>

          <MotionReveal delay={0.08} className="space-y-8">
            <p className="max-w-2xl text-lg leading-8 text-slate-600">
              Visible Gap focuses on the bottlenecks that sit between systems,
              ownership, reporting, and execution. The work is especially useful
              for staffing and workforce teams with complex ATS/VMS handoffs, and
              for growing owner-led organizations whose tools have outpaced their
              operating structure.
            </p>

            <p className="max-w-2xl text-lg leading-8 text-slate-600">
              The goal is operational leverage: less reconciliation effort, fewer
              hidden handoffs, clearer accountability, and reporting leaders can
              use to make decisions with confidence.
            </p>

            <div className="grid gap-8 pt-4 sm:grid-cols-3">
              {principles.map((principle) => (
                <Principle key={principle.title} {...principle} />
              ))}
            </div>
          </MotionReveal>
        </div>
      </div>
    </section>
  );
}

export default About;
