import MotionReveal from "../components/MotionReveal";
import { ArrowRight, ClipboardCheck, MessageSquareText } from "lucide-react";

function Contact() {
  return (
    <section id="contact" className="border-t border-slate-200/80 py-20 md:py-28">
      <div className="mx-auto w-[min(1100px,92%)]">
        <MotionReveal>
          <div className="rounded-[32px] bg-slate-950 p-6 text-white shadow-[0_24px_70px_rgba(15,23,42,0.16)] md:p-10">
            <div className="grid gap-10 lg:grid-cols-[1fr_0.75fr] lg:items-end">
              <div>
                <p className="mb-4 text-[11px] font-semibold uppercase tracking-[0.24em] text-sky-300">
                  Start the conversation
                </p>
                <h2 className="max-w-3xl text-3xl font-semibold tracking-normal sm:text-4xl lg:text-5xl">
                  Get a focused read on the bottleneck before the next cleanup project.
                </h2>
                <p className="mt-5 max-w-2xl text-base leading-8 text-slate-300">
                  Use the assessment for a quick score, or send the full
                  diagnostic intake when you already know the workflow, reporting,
                  or ownership problem you want reviewed.
                </p>
              </div>

              <div className="flex flex-col gap-3 sm:flex-row lg:flex-col">
                <a
                  href="/assessment"
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-white px-6 py-3.5 text-sm font-medium text-slate-950 transition hover:bg-slate-100"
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
            </div>
          </div>
        </MotionReveal>
      </div>
    </section>
  );
}

export default Contact;
