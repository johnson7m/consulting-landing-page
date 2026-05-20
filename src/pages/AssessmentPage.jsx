import { useEffect, useMemo, useRef, useState } from "react";
import {
  AlertTriangle,
  ArrowRight,
  BarChart3,
  CheckCircle2,
  ClipboardCheck,
  GitBranch,
  Send,
} from "lucide-react";
import MotionReveal from "../components/MotionReveal";
import Footer from "../sections/Footer";
import { trackEvent } from "../utils/analytics";

const options = [
  { label: "Not true today", value: 1 },
  { label: "Inconsistent", value: 2 },
  { label: "Partially true", value: 3 },
  { label: "Mostly true", value: 4 },
  { label: "Consistently true", value: 5 },
];

const dimensions = {
  reporting: {
    label: "Reporting reliability",
    recommendation:
      "Define source-of-truth metrics, reporting ownership, and the cadence leaders use to make decisions.",
  },
  ownership: {
    label: "Workflow ownership",
    recommendation:
      "Clarify who owns each stage, what triggers escalation, and what must be true before work moves forward.",
  },
  systems: {
    label: "Systems fragmentation",
    recommendation:
      "Map where ATS, VMS, CRM, spreadsheets, and internal tools disagree or duplicate work.",
  },
  handoffs: {
    label: "Handoffs and onboarding",
    recommendation:
      "Document onboarding, delivery, and handoff checkpoints so work does not depend on individual memory.",
  },
  scale: {
    label: "Scaling readiness",
    recommendation:
      "Prioritize the process and reporting constraints most likely to break as volume, headcount, or account load increases.",
  },
};

const questions = [
  {
    id: "reporting-trust",
    dimension: "reporting",
    prompt:
      "Leadership can trust operational reporting without manual explanation, cleanup, or side-channel updates.",
  },
  {
    id: "metric-ownership",
    dimension: "reporting",
    prompt:
      "Core metrics like pipeline, account health, starts, stuck work, and follow-up have clear definitions and owners.",
  },
  {
    id: "stage-ownership",
    dimension: "ownership",
    prompt:
      "Each major workflow stage has a clear owner, expected next action, and escalation path.",
  },
  {
    id: "accountability-rhythm",
    dimension: "ownership",
    prompt:
      "Managers can quickly tell who owns a delayed item and what is needed to move it forward.",
  },
  {
    id: "system-agreement",
    dimension: "systems",
    prompt:
      "Your ATS, VMS, CRM, spreadsheets, and operating tools generally agree on status, ownership, and priority.",
  },
  {
    id: "duplicate-admin",
    dimension: "systems",
    prompt:
      "Recruiters, admins, or operators are not regularly duplicating updates across multiple tools.",
  },
  {
    id: "handoff-control",
    dimension: "handoffs",
    prompt:
      "Onboarding, delivery, compliance, and client update handoffs are documented enough that delays are visible early.",
  },
  {
    id: "scaling-control",
    dimension: "scale",
    prompt:
      "The current operating structure could handle materially more accounts, starts, clients, or team members without adding chaos.",
  },
];

function getGrade(score) {
  if (score >= 86) {
    return {
      grade: "A",
      label: "Operationally healthy",
      tone: "Strong",
      prompt:
        "Your current structure appears comparatively mature. The priority is preserving reporting reliability and ownership discipline as volume increases.",
    };
  }

  if (score >= 72) {
    return {
      grade: "B",
      label: "Controlled with constraint risk",
      tone: "Watch",
      prompt:
        "Core practices exist, but some areas may still depend on manual interpretation, individual memory, or uneven reporting discipline.",
    };
  }

  if (score >= 58) {
    return {
      grade: "C",
      label: "Operational drag is likely present",
      tone: "Review",
      prompt:
        "Your answers suggest bottlenecks are likely costing time, slowing handoffs, or weakening leadership confidence in operating data.",
    };
  }

  return {
    grade: "D",
    label: "Scaling risk",
    tone: "Urgent",
    prompt:
      "Your operating structure is likely relying too heavily on manual reconciliation, informal ownership, and reactive escalation.",
  };
}

function calculateResults(answers) {
  const answered = questions.filter((question) => answers[question.id]);
  const total = answered.reduce((sum, question) => sum + answers[question.id], 0);
  const score = Math.round((total / (questions.length * 5)) * 100);

  const dimensionScores = Object.entries(dimensions).map(([id, dimension]) => {
    const dimensionQuestions = questions.filter((question) => question.dimension === id);
    const dimensionTotal = dimensionQuestions.reduce(
      (sum, question) => sum + (answers[question.id] || 0),
      0,
    );
    const percent = Math.round((dimensionTotal / (dimensionQuestions.length * 5)) * 100);

    return {
      id,
      label: dimension.label,
      recommendation: dimension.recommendation,
      score: percent,
    };
  });

  const weakAreas = [...dimensionScores]
    .sort((a, b) => a.score - b.score)
    .slice(0, 2);

  return {
    score,
    ...getGrade(score),
    dimensionScores,
    weakAreas,
  };
}

function ScoreBand({ result }) {
  return (
    <div className="h-full rounded-[28px] bg-slate-950 p-6 text-white md:p-8">
      <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-sky-300">
        Operational Health Grade
      </p>
      <div className="mt-5 flex items-end gap-4">
        <p className="text-7xl font-semibold leading-none tracking-normal">
          {result.grade}
        </p>
        <div className="pb-2">
          <p className="text-2xl font-semibold">{result.score}/100</p>
          <p className="mt-1 text-sm text-slate-300">{result.label}</p>
        </div>
      </div>
      <p className="mt-6 text-base leading-7 text-slate-300">{result.prompt}</p>
    </div>
  );
}

function DimensionBar({ item }) {
  const barTone =
    item.score < 58
      ? "bg-rose-500"
      : item.score < 76
        ? "bg-amber-500"
        : "bg-emerald-500";

  return (
    <div className="border-t border-slate-200 pt-4">
      <div className="flex items-center justify-between gap-4">
        <p className="text-sm font-semibold text-slate-950">{item.label}</p>
        <p className="text-sm font-semibold text-slate-700">{item.score}/100</p>
      </div>
      <div className="mt-3 h-2 overflow-hidden rounded-full bg-slate-200">
        <div
          className={`h-full rounded-full transition-all duration-500 ${barTone}`}
          style={{ width: `${item.score}%` }}
        />
      </div>
    </div>
  );
}

function AssessmentPage() {
  const [answers, setAnswers] = useState({});
  const [profile, setProfile] = useState({
    businessType: "",
    teamSize: "",
    currentTools: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submissionError, setSubmissionError] = useState("");
  const startedTrackedRef = useRef(false);
  const completedTrackedRef = useRef(false);
  const gradeTrackedRef = useRef(false);

  const answeredCount = Object.keys(answers).length;
  const isComplete = answeredCount === questions.length;
  const result = useMemo(
    () => (isComplete ? calculateResults(answers) : null),
    [answers, isComplete],
  );

  const answerSummary = questions
    .map((question) => {
      const value = answers[question.id] || "unanswered";
      return `${question.id}: ${value}`;
    })
    .join("; ");

  const topWeaknesses = result
    ? result.weakAreas.map((area) => `${area.label} (${area.score})`).join(", ")
    : "";

  const setAnswer = (questionId, value) => {
    if (!startedTrackedRef.current) {
      trackEvent("assessment_started", {
        page: "/assessment",
      });
      startedTrackedRef.current = true;
    }

    setAnswers((current) => ({ ...current, [questionId]: value }));
  };

  useEffect(() => {
    if (!result || completedTrackedRef.current) return;

    trackEvent("assessment_completed", {
      score: result.score,
      grade: result.grade,
      gradeLabel: result.label,
      answeredQuestions: questions.length,
    });

    completedTrackedRef.current = true;
  }, [result]);

  useEffect(() => {
    if (!result || gradeTrackedRef.current) return;

    trackEvent("assessment_grade_generated", {
      score: result.score,
      grade: result.grade,
      gradeLabel: result.label,
      topWeaknesses,
      businessType: profile.businessType,
      teamSize: profile.teamSize,
    });

    gradeTrackedRef.current = true;
  }, [profile.businessType, profile.teamSize, result, topWeaknesses]);

  const handleResultSubmit = async (event) => {
    event.preventDefault();
    if (!result) return;

    trackEvent("assessment_result_submitted", {
      score: result.score,
      grade: result.grade,
      gradeLabel: result.label,
      topWeaknesses,
      businessType: profile.businessType,
      teamSize: profile.teamSize,
      hasCurrentTools: Boolean(profile.currentTools),
    });

    const formData = new FormData(event.currentTarget);
    const isLocalDev =
      window.location.hostname === "localhost" ||
      window.location.hostname === "127.0.0.1";

    setIsSubmitting(true);
    setSubmissionError("");

    try {
      const response = await fetch("/", {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body: new URLSearchParams(formData).toString(),
      });

      if (!response.ok && !isLocalDev) {
        throw new Error("Assessment submission failed");
      }

      window.location.assign("/assessment-thank-you");
    } catch {
      if (isLocalDev) {
        window.location.assign("/assessment-thank-you");
        return;
      }

      setSubmissionError(
        "Something went wrong submitting the assessment. Please try again or use the contact form.",
      );
      setIsSubmitting(false);
    }
  };

  return (
    <>
      <main>
        <section id="top" className="border-b border-slate-200 bg-stone-50 py-20 md:py-28">
          <div className="mx-auto w-[min(1100px,92%)]">
            <MotionReveal className="max-w-4xl">
              <p className="mb-5 text-[11px] font-semibold uppercase tracking-[0.28em] text-slate-500">
                Operational Bottleneck Assessment
              </p>
              <h1 className="text-4xl font-semibold leading-[1.04] tracking-normal text-slate-950 sm:text-5xl lg:text-7xl">
                Score the operating gaps that may be slowing execution and scale.
              </h1>
              <p className="mt-8 max-w-3xl text-[17px] leading-8 text-slate-600 md:text-xl">
                This surface-level diagnostic helps identify whether reporting,
                ownership, systems, handoffs, or scaling readiness are creating
                hidden operational drag. Strong practices score well; weak areas
                get flagged for review.
              </p>
            </MotionReveal>

            <MotionReveal delay={0.08} className="mt-12 grid gap-5 md:grid-cols-3">
              <div className="border-t border-slate-200 pt-5">
                <ClipboardCheck className="h-5 w-5 text-sky-600" />
                <p className="mt-3 text-sm font-medium text-slate-950">
                  8 operating questions
                </p>
                <p className="mt-2 text-sm leading-6 text-slate-600">
                  Built around reporting, ownership, systems, handoffs, and scale.
                </p>
              </div>
              <div className="border-t border-slate-200 pt-5">
                <BarChart3 className="h-5 w-5 text-sky-600" />
                <p className="mt-3 text-sm font-medium text-slate-950">
                  Dynamic health grade
                </p>
                <p className="mt-2 text-sm leading-6 text-slate-600">
                  Receive an objective A-D grade and dimension-level scores.
                </p>
              </div>
              <div className="border-t border-slate-200 pt-5">
                <GitBranch className="h-5 w-5 text-sky-600" />
                <p className="mt-3 text-sm font-medium text-slate-950">
                  Practical gap direction
                </p>
                <p className="mt-2 text-sm leading-6 text-slate-600">
                  See which operating areas most deserve a deeper review.
                </p>
              </div>
            </MotionReveal>
          </div>
        </section>

        <section className="py-16 md:py-24">
          <div className="mx-auto w-[min(900px,92%)] space-y-8">
            <MotionReveal>
              <div className="rounded-[28px] bg-white p-6 shadow-[0_18px_50px_rgba(15,23,42,0.05)] ring-1 ring-slate-200 md:p-8">
                <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
                  <div>
                    <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-slate-500">
                      Assessment Progress
                    </p>
                    <p className="mt-4 text-3xl font-semibold text-slate-950">
                      {answeredCount}/{questions.length}
                    </p>
                  </div>
                  <p className="max-w-md text-sm leading-6 text-slate-600 md:text-right">
                    Add a little context, then answer each operating question to
                    generate a surface-level operational health grade.
                  </p>
                </div>

                <div className="mt-4 h-2 overflow-hidden rounded-full bg-slate-200">
                  <div
                    className="h-full rounded-full bg-sky-500"
                    style={{ width: `${(answeredCount / questions.length) * 100}%` }}
                  />
                </div>

                <div className="mt-8 grid gap-5 md:grid-cols-3">
                  <label className="block">
                    <span className="mb-2 block text-sm font-medium text-slate-900">
                      Organization type
                    </span>
                    <select
                      value={profile.businessType}
                      onChange={(event) =>
                        setProfile((current) => ({
                          ...current,
                          businessType: event.target.value,
                        }))
                      }
                      className="w-full rounded-2xl border border-slate-200 bg-stone-50 px-4 py-3 text-sm text-slate-900 focus:border-slate-950 focus:outline-none"
                    >
                      <option value="">Select one</option>
                      <option>Staffing / recruiting / workforce vendor</option>
                      <option>Growing owner-led organization</option>
                      <option>Professional services</option>
                      <option>Other operating team</option>
                    </select>
                  </label>

                  <label className="block">
                    <span className="mb-2 block text-sm font-medium text-slate-900">
                      Team size
                    </span>
                    <select
                      value={profile.teamSize}
                      onChange={(event) =>
                        setProfile((current) => ({
                          ...current,
                          teamSize: event.target.value,
                        }))
                      }
                      className="w-full rounded-2xl border border-slate-200 bg-stone-50 px-4 py-3 text-sm text-slate-900 focus:border-slate-950 focus:outline-none"
                    >
                      <option value="">Select one</option>
                      <option>1-9</option>
                      <option>10-25</option>
                      <option>26-75</option>
                      <option>76-150</option>
                      <option>151+</option>
                    </select>
                  </label>

                  <label className="block">
                    <span className="mb-2 block text-sm font-medium text-slate-900">
                      Current tools
                    </span>
                    <input
                      value={profile.currentTools}
                      onChange={(event) =>
                        setProfile((current) => ({
                          ...current,
                          currentTools: event.target.value,
                        }))
                      }
                      placeholder="Bullhorn, Salesforce, VMS, spreadsheets..."
                      className="w-full rounded-2xl border border-slate-200 bg-stone-50 px-4 py-3 text-sm text-slate-900 placeholder:text-slate-400 focus:border-slate-950 focus:outline-none"
                    />
                  </label>
                </div>
              </div>
            </MotionReveal>

            <div>
              <div className="space-y-6">
                {questions.map((question, index) => (
                  <div
                    key={question.id}
                    className="rounded-[24px] bg-white p-6 shadow-[0_18px_50px_rgba(15,23,42,0.05)] ring-1 ring-slate-200"
                  >
                    <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-slate-500">
                      {dimensions[question.dimension].label} · Question {index + 1}
                    </p>
                    <h2 className="mt-4 text-xl font-semibold leading-8 text-slate-950">
                      {question.prompt}
                    </h2>

                    <div className="mt-6 grid gap-3 md:grid-cols-5">
                      {options.map((option) => {
                        const selected = answers[question.id] === option.value;

                        return (
                          <button
                            key={option.value}
                            type="button"
                            onClick={() => setAnswer(question.id, option.value)}
                            className={`flex min-h-14 items-center gap-3 rounded-2xl border px-4 py-3 text-left text-sm leading-5 transition md:min-h-0 md:flex-col md:items-center md:justify-start md:rounded-none md:border-x-0 md:border-t-0 md:bg-transparent md:px-1 md:py-3 md:text-center ${
                              selected
                                ? "border-sky-500 bg-sky-50 text-slate-950 ring-1 ring-sky-100 md:bg-transparent md:ring-0"
                                : "border-slate-200 bg-stone-50 text-slate-600 hover:border-slate-300 hover:bg-white md:bg-transparent md:hover:bg-transparent"
                            }`}
                          >
                            <span
                              className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-sm font-semibold transition md:h-10 md:w-10 md:text-base ${
                                selected
                                  ? "bg-sky-500 text-white shadow-sm"
                                  : "bg-white text-slate-700 ring-1 ring-slate-200"
                              }`}
                            >
                              {option.value}
                            </span>
                            <span className="block md:max-w-[9ch] md:text-[13px] md:font-medium md:leading-5">
                              {option.label}
                            </span>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                ))}

                {!isComplete && (
                  <div className="rounded-[24px] border border-slate-200 bg-stone-50 p-6">
                    <div className="flex gap-3">
                      <AlertTriangle className="mt-1 h-5 w-5 shrink-0 text-sky-600" />
                      <p className="text-sm leading-7 text-slate-600">
                        Complete all questions to generate your operational health
                        grade and identify the strongest surface-level gap areas.
                      </p>
                    </div>
                  </div>
                )}

                {result && (
                  <div className="pt-4">
                    <div className="overflow-hidden rounded-[32px] bg-white shadow-[0_22px_70px_rgba(15,23,42,0.07)] ring-1 ring-slate-200">
                      <div className="grid gap-0 lg:grid-cols-[0.95fr_1.05fr]">
                        <div className="p-4 md:p-6">
                          <ScoreBand result={result} />
                        </div>

                        <div className="border-t border-slate-200 p-6 md:p-8 lg:border-l lg:border-t-0">
                          <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-slate-500">
                            Priority gap areas
                          </p>
                          <h2 className="mt-4 text-2xl font-semibold tracking-normal text-slate-950">
                            Where operational drag is most likely showing up.
                          </h2>
                          <p className="mt-3 text-sm leading-7 text-slate-600">
                            These are the two lowest-scoring dimensions from the
                            assessment. They are not a final diagnosis, but they
                            indicate where a deeper bottleneck review should start.
                          </p>

                          <div className="mt-7 divide-y divide-slate-200">
                            {result.weakAreas.map((area) => (
                              <div key={area.id} className="py-5 first:pt-0 last:pb-0">
                                <div className="flex items-center gap-2 text-sky-600">
                                  <CheckCircle2 className="h-4 w-4" />
                                  <p className="text-sm font-semibold text-slate-950">
                                    {area.label}
                                  </p>
                                </div>
                                <p className="mt-3 text-sm leading-7 text-slate-600">
                                  {area.recommendation}
                                </p>
                              </div>
                            ))}
                          </div>
                        </div>
                      </div>

                      <div className="border-t border-slate-200 bg-stone-50/70 p-6 md:p-8">
                        <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
                          <div>
                            <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-slate-500">
                              Dimension scores
                            </p>
                            <h2 className="mt-3 text-2xl font-semibold tracking-normal text-slate-950">
                              Operating health by category
                            </h2>
                          </div>
                          <p className="max-w-md text-sm leading-6 text-slate-600 md:text-right">
                            Scores reflect how consistently each operating practice
                            is currently supported by ownership, process, and tools.
                          </p>
                        </div>

                        <div className="mt-6 grid gap-x-8 gap-y-5 md:grid-cols-2">
                          {result.dimensionScores.map((item) => (
                            <DimensionBar key={item.id} item={item} />
                          ))}
                        </div>
                      </div>

                      <div className="border-t border-slate-200 p-6 md:p-8">
                        <div className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:items-start">
                        <div>
                          <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-slate-500">
                            Review this score
                          </p>
                          <h2 className="mt-4 text-3xl font-semibold tracking-normal text-slate-950">
                            Want a second read on what this means operationally?
                          </h2>
                          <p className="mt-4 text-sm leading-7 text-slate-600">
                            Send the result to Visible Gap and we can identify
                            whether a bottleneck assessment, reporting review,
                            cleanup sprint, or resolution blueprint makes sense.
                          </p>
                        </div>

                        <form
                          name="assessment"
                          method="POST"
                          action="/assessment-thank-you"
                          data-netlify="true"
                          onSubmit={handleResultSubmit}
                          className="space-y-5"
                        >
                          <input type="hidden" name="form-name" value="assessment" />
                          <input type="hidden" name="score" value={result.score} />
                          <input type="hidden" name="grade" value={result.grade} />
                          <input type="hidden" name="gradeLabel" value={result.label} />
                          <input type="hidden" name="topWeaknesses" value={topWeaknesses} />
                          <input type="hidden" name="answerSummary" value={answerSummary} />
                          <input
                            type="hidden"
                            name="businessType"
                            value={profile.businessType}
                          />
                          <input type="hidden" name="teamSize" value={profile.teamSize} />
                          <input
                            type="hidden"
                            name="currentTools"
                            value={profile.currentTools}
                          />

                          <div className="grid gap-5 sm:grid-cols-2">
                            <label className="block">
                              <span className="mb-2 block text-sm font-medium text-slate-900">
                                Full name
                              </span>
                              <input
                                name="name"
                                required
                                placeholder="Jane Smith"
                                className="w-full rounded-2xl border border-slate-200 bg-stone-50 px-4 py-3 text-sm text-slate-900 placeholder:text-slate-400 focus:border-slate-950 focus:outline-none"
                              />
                            </label>
                            <label className="block">
                              <span className="mb-2 block text-sm font-medium text-slate-900">
                                Work email
                              </span>
                              <input
                                name="email"
                                type="email"
                                required
                                placeholder="you@company.com"
                                className="w-full rounded-2xl border border-slate-200 bg-stone-50 px-4 py-3 text-sm text-slate-900 placeholder:text-slate-400 focus:border-slate-950 focus:outline-none"
                              />
                            </label>
                          </div>

                          <label className="block">
                            <span className="mb-2 block text-sm font-medium text-slate-900">
                              Company
                            </span>
                            <input
                              name="company"
                              placeholder="Your company"
                              className="w-full rounded-2xl border border-slate-200 bg-stone-50 px-4 py-3 text-sm text-slate-900 placeholder:text-slate-400 focus:border-slate-950 focus:outline-none"
                            />
                          </label>

                          <div className="pt-2">
                            <button
                              type="submit"
                              disabled={isSubmitting}
                              className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-slate-950 px-6 py-3.5 text-sm font-medium text-white transition hover:bg-slate-800 disabled:cursor-not-allowed disabled:bg-slate-500"
                            >
                              {isSubmitting
                                ? "Submitting..."
                                : "Send My Assessment for Review"}
                              <Send className="h-4 w-4" />
                            </button>
                          </div>

                          {submissionError && (
                            <p className="text-sm leading-6 text-red-700">
                              {submissionError}
                            </p>
                          )}
                        </form>
                        </div>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </section>

        <section className="border-t border-slate-200 bg-white py-16">
          <div className="mx-auto flex w-[min(1100px,92%)] flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="text-sm font-semibold text-slate-950">
                Prefer a direct conversation?
              </p>
              <p className="mt-2 text-sm leading-6 text-slate-600">
                Use the landing page intake if you already know the operating
                bottleneck you want to discuss.
              </p>
            </div>
            <a
              href="/talk-with-us"
              className="inline-flex items-center justify-center gap-2 rounded-full border border-slate-300 px-6 py-3.5 text-sm font-medium text-slate-900 transition hover:bg-stone-50"
            >
              Talk With Us
              <ArrowRight className="h-4 w-4" />
            </a>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}

export default AssessmentPage;
