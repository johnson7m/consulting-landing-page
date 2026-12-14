import { useEffect } from "react";
import { ArrowRight, CheckCircle2, ClipboardCheck } from "lucide-react";
import Footer from "../sections/Footer";
import MotionReveal from "../components/MotionReveal";
import { trackEvent } from "../utils/analytics";

function AssessmentThankYouPage() {
  useEffect(() => {
    trackEvent("assessment_thank_you_viewed", {
      page: "/assessment-thank-you",
    });
  }, []);

  return (
    <>
      <main>
        <section
          id="top"
          className="min-h-[70vh] border-b border-slate-200 bg-stone-50 py-24 md:py-32"
        >
          <div className="mx-auto grid w-[min(1100px,92%)] gap-14 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
            <MotionReveal>
              <p className="mb-5 text-[11px] font-semibold uppercase tracking-[0.28em] text-slate-500">
                Assessment Submitted
              </p>
              <h1 className="max-w-3xl text-4xl font-semibold leading-[1.04] tracking-normal text-slate-950 sm:text-5xl lg:text-7xl">
                Your operational health score is on its way for review.
              </h1>
              <p className="mt-8 max-w-2xl text-lg leading-8 text-slate-600">
                Visible Gap will review the assessment context and look for the
                most likely bottleneck patterns: reporting reliability, ownership,
                systems fragmentation, handoffs, and scaling readiness.
              </p>

              <div className="mt-10 flex flex-wrap gap-4">
                <a
                  href="/consulting/#pricing"
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-slate-950 px-6 py-3.5 text-sm font-medium text-white transition hover:bg-slate-800"
                >
                  Review Follow-Up Options
                  <ArrowRight className="h-4 w-4" />
                </a>
                <a
                  href="/"
                  className="inline-flex items-center justify-center rounded-full border border-slate-300 px-6 py-3.5 text-sm font-medium text-slate-900 transition hover:bg-white"
                >
                  Back to Visible Gap
                </a>
              </div>
            </MotionReveal>

            <MotionReveal delay={0.08}>
              <div className="rounded-[28px] bg-white p-6 shadow-[0_20px_60px_rgba(15,23,42,0.06)] ring-1 ring-slate-200">
                <div className="flex items-center gap-2 text-sky-600">
                  <ClipboardCheck className="h-5 w-5" />
                  <p className="text-sm font-semibold text-slate-950">
                    What happens next
                  </p>
                </div>

                <div className="mt-6 space-y-5">
                  {[
                    "We review the grade, weak areas, organization type, team size, and tools submitted.",
                    "We identify whether the next step is an assessment, reporting review, cleanup sprint, blueprint, or no-fit recommendation.",
                    "If there is a clear fit, we follow up with a practical path for validating and resolving the bottleneck.",
                  ].map((item) => (
                    <div key={item} className="flex gap-3 border-t border-slate-200 pt-4">
                      <CheckCircle2 className="mt-1 h-4 w-4 shrink-0 text-sky-600" />
                      <p className="text-sm leading-7 text-slate-600">{item}</p>
                    </div>
                  ))}
                </div>
              </div>
            </MotionReveal>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}

export default AssessmentThankYouPage;
