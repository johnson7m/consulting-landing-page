import { useEffect, useMemo, useRef, useState } from "react";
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
    if (import.meta.env.DEV) {
      setSubmissionError("Local preview: your grade is available here, but no review request was sent.");
      return;
    }

    setIsSubmitting(true);
    setSubmissionError("");

    try {
      const response = await fetch("/", {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body: new URLSearchParams(formData).toString(),
      });

      if (!response.ok) {
        throw new Error("Assessment submission failed");
      }

      window.location.assign("/assessment-thank-you");
    } catch {
      setSubmissionError(
        "Something went wrong submitting the assessment. Please try again or use the contact form.",
      );
      setIsSubmitting(false);
    }
  };

  return (
    <>
      <details className="context-fields"><summary>Team context (optional)</summary><div className="fields">
        {Object.entries({businessType:['Staffing / recruiting / workforce vendor','Growing owner-led organization','Professional services','Other operating team'],teamSize:['1-9','10-25','26-75','76-150','151+']}).map(([key,values])=>
          <label key={key}>{key==='businessType'?'Organization type':'Team size'}<select value={profile[key]} onChange={e=>setProfile({...profile,[key]:e.target.value})}><option value="">Select one</option>{values.map(v=><option key={v}>{v}</option>)}</select></label>)}
        <label>Current tools<input value={profile.currentTools} onChange={e=>setProfile({...profile,currentTools:e.target.value})}/></label>
      </div></details>
      <div className="survey-progress"><strong>Operating practices</strong><span aria-live="polite">{answeredCount} of {questions.length} answered</span><progress aria-label="Assessment progress" max={questions.length} value={answeredCount}/></div>
      {questions.map((q,i)=><fieldset className="question" key={q.id}><legend><span className="eyebrow">{i+1} / {questions.length} · {dimensions[q.dimension].label}</span>{q.prompt}</legend>
        <div className="choices">{options.map(o=><label key={o.value}><input type="radio" name={q.id} value={o.value} checked={answers[q.id]===o.value} onChange={()=>setAnswer(q.id,o.value)}/><span>{o.label}</span></label>)}</div>
      </fieldset>)}
      {!result ? <p role="status" className="survey-end">Your score appears here after all eight questions.</p> :
      <section aria-label="Your assessment result" className="result"><p className="eyebrow">Your result</p><h2>Grade {result.grade}: {result.label}</h2><p className="lead">{result.score}/100</p><p>{result.prompt}</p>
        <h3>Where to look first</h3><div className="workflows">{result.weakAreas.map(area=><article key={area.id}><h4>{area.label}</h4><p>{area.recommendation}</p></article>)}</div>
        <details><summary>View scores by category</summary><dl className="score-list">{result.dimensionScores.map(s=><div key={s.id}><dt>{s.label}</dt><dd>{s.score}/100</dd></div>)}</dl></details>
        <h3>Request a second read</h3><p>Your result is already available. Share it with Visible Gap only if you want a review. You can also <a href="/guides/">use a branch checklist</a> on your own.</p>
        <form name="assessment" method="POST" action="/assessment-thank-you" onSubmit={handleResultSubmit}>
          {Object.entries({'form-name':'assessment',score:result.score,grade:result.grade,gradeLabel:result.label,topWeaknesses,answerSummary,...profile}).map(([k,v])=><input key={k} type="hidden" name={k} value={v}/>)}
          <div className="fields"><label>Full name<input name="name" autoComplete="name" required/></label><label>Work email<input type="email" name="email" autoComplete="email" required/></label><label>Company<input name="company" autoComplete="organization"/></label></div>
          <button className="button" disabled={isSubmitting} type="submit">{isSubmitting?'Sending…':'Send assessment for review'}</button>
          {submissionError && <p role="alert">{submissionError}</p>}
        </form>
      </section>}
    </>
  );
}

export default AssessmentPage;
