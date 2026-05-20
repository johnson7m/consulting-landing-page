import MotionReveal from "../components/MotionReveal";
import { ArrowRight, ClipboardCheck, MessageSquareText } from "lucide-react";

function Contact() {
  return (
    <section
      id="contact"
      className="relative overflow-hidden border-t border-slate-800 bg-slate-950 py-24 text-white md:py-32"
    >
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[radial-gradient(circle_at_18%_18%,rgba(14,165,233,0.16),transparent_34%),linear-gradient(135deg,#020617_0%,#0f172a_54%,#082f49_100%)]"
      />
      <div
        aria-hidden="true"
        className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-sky-300/40 to-transparent"
      />

      <div className="relative mx-auto w-[min(1100px,92%)]">
        <MotionReveal className="grid gap-10 lg:grid-cols-[1fr_0.75fr] lg:items-end">
          <div>
            <p className="mb-4 text-[11px] font-semibold uppercase tracking-[0.24em] text-sky-300">
              Start the conversation
            </p>
            <h2 className="max-w-3xl text-3xl font-semibold tracking-normal sm:text-4xl lg:text-5xl">
              Get a focused read on the bottleneck before the next cleanup project.
            </h2>
            <p className="mt-5 max-w-2xl text-base leading-8 text-slate-300">
              Use the assessment for a quick score, or send the full diagnostic
              intake when you already know the workflow, reporting, or ownership
              problem you want reviewed.
            </p>
          </div>

          <div className="flex flex-col gap-3 sm:flex-row lg:flex-col">
            <a
              href="/assessment"
              className="inline-flex items-center justify-center gap-2 rounded-full border border-white/75 bg-[linear-gradient(135deg,#ffffff_0%,#f8fafc_54%,#e0f2fe_100%)] px-6 py-3.5 text-sm font-semibold text-slate-950 shadow-[inset_0_1px_0_rgba(255,255,255,0.92),0_16px_34px_rgba(14,165,233,0.12)] transition duration-300 hover:-translate-y-0.5 hover:shadow-[inset_0_1px_0_rgba(255,255,255,0.96),0_20px_42px_rgba(14,165,233,0.16)] active:translate-y-0"
            >
              <ClipboardCheck className="h-4 w-4" />
              Spot The Gap
            </a>
            <a
              href="/talk-with-us"
              className="inline-flex items-center justify-center gap-2 rounded-full border border-white/20 px-6 py-3.5 text-sm font-medium text-white transition hover:bg-white/10"
            >
              <MessageSquareText className="h-4 w-4" />
              Talk With Us
              <ArrowRight className="h-4 w-4" />
            </a>
          </div>
        </MotionReveal>
      </div>
    </section>
  );
}

export default Contact;
