export const problems = [
  {
    title: "Reporting leaders do not trust",
    summary:
      "Leadership is making staffing, pipeline, and account decisions from conflicting spreadsheets, stale CRM views, and manual weekly rollups.",
    details: [
      "Numbers need explanation before they can be used.",
      "Managers spend time reconciling status instead of deciding what happens next.",
      "The fix is a reporting cadence with defined source data, ownership, and decision-ready operating views.",
    ],
    iconKey: "reporting",
  },
  {
    title: "ATS/VMS work reconciled by hand",
    summary:
      "Recruiters and admins lose hours comparing records, fixing mismatched statuses, and explaining why systems disagree.",
    details: [
      "Work gets duplicated across ATS, VMS, CRM, spreadsheets, and inboxes.",
      "Delivery risk is hard to see until a start, offer, or compliance step is already delayed.",
      "The fix is mapped process logic, cleaner handoff rules, and reconciliation paths that reduce duplicate admin work.",
    ],
    iconKey: "systems",
  },
  {
    title: "Onboarding ownership breaks down",
    summary:
      "Starts, compliance steps, client updates, and escalations depend on individual memory instead of visible accountability.",
    details: [
      "Delayed work moves through side channels instead of a managed operating rhythm.",
      "Account teams do not always know who owns the next action.",
      "The fix is defined stage ownership, escalation triggers, and workflow checkpoints that reduce hidden delays.",
    ],
    iconKey: "ownership",
  },
  {
    title: "Growth creates chaos instead of leverage",
    summary:
      "Teams add tools, headcount, and spreadsheets before the operating structure is mature enough to scale cleanly.",
    details: [
      "More volume creates more admin drag instead of clearer execution control.",
      "Informal ownership works until multiple teams, managers, and systems are involved.",
      "The fix is a practical operating blueprint for ownership, systems, reporting, and implementation priorities.",
    ],
    iconKey: "scale",
  },
];

export const audiences = [
  {
    eyebrow: "Primary ICP",
    title: "Staffing & workforce organizations",
    summary:
      "Staffing firms, recruiting agencies, contingent labor vendors, payrolling firms, and VMS-heavy teams with complex delivery operations.",
    pains: [
      "ATS/VMS fragmentation and reconciliation effort",
      "Recruiter/admin duplication across disconnected tools",
      "Account managers lacking reliable operational reporting",
      "Manual escalation chains and unclear onboarding ownership",
    ],
    outcomes: [
      "Cleaner ownership across sales, recruiting, delivery, and operations",
      "More reliable account health, pipeline, starts, and stuck-work reporting",
      "Reduced administrative drag before adding more tools or headcount",
    ],
    iconKey: "staffing",
  },
  {
    eyebrow: "Secondary fit",
    title: "Growing owner-led organizations",
    summary:
      "10-150 employee organizations where founder-led coordination is being replaced by managers, tools, and workflows that need structure.",
    pains: [
      "Spreadsheet dependency for operational status",
      "Manual coordination between teams and tools",
      "Inconsistent reporting around performance and follow-up",
      "Scaling pains without a clear accountability structure",
    ],
    outcomes: [
      "A practical operating model for who owns what",
      "A clearer system-of-record recommendation for daily work",
      "Reporting priorities that support management decisions instead of more noise",
    ],
    iconKey: "smb",
  },
];

export const solutionCategories = [
  {
    slug: "operational-diagnostics",
    title: "Operational Diagnostics",
    navLabel: "Operational Diagnostics",
    summary:
      "Surface where execution stalls, duplicates, escalates, or becomes invisible before prescribing new tools.",
    issue:
      "Leaders can feel operational drag, but the root cause is buried across people, process, systems, and reporting.",
    impact:
      "Teams keep adding meetings, spreadsheets, cleanup projects, or headcount without resolving the constraint.",
    outcome:
      "A prioritized bottleneck map showing what is breaking, why it matters, and what to resolve first.",
    deliverables: [
      "Operational Bottleneck Assessment",
      "Workflow & Systems Audit",
      "Operational Maturity Review",
    ],
    iconKey: "diagnostics",
  },
  {
    slug: "workflow-systems",
    title: "Workflow Systems",
    navLabel: "Workflow Systems",
    summary:
      "Translate messy handoffs into clearer ownership, decision points, triggers, and repeatable operating flow.",
    issue:
      "Work moves through memory, side channels, and informal follow-up instead of a visible operating model.",
    impact:
      "Managers cannot easily tell who owns delayed work, what is stuck, or what should happen next.",
    outcome:
      "Mapped workflows with stage ownership, handoff rules, escalation paths, and implementation priorities.",
    deliverables: [
      "Workflow & Systems Resolution Blueprint",
      "ATS/VMS Process Mapping",
      "Ownership and Escalation Mapping",
    ],
    iconKey: "workflow",
  },
  {
    slug: "reporting-visibility",
    title: "Reporting & Visibility",
    navLabel: "Reporting & Visibility",
    summary:
      "Build reliable reporting logic around the decisions leaders actually need to make.",
    issue:
      "Reports exist, but leaders do not fully trust what they show or how the numbers were assembled.",
    impact:
      "Operational decisions depend on manual interpretation, side-channel updates, and conflicting spreadsheets.",
    outcome:
      "Metric definitions, source-of-truth logic, reporting ownership, and practical operating views.",
    deliverables: [
      "Executive Reporting Reliability Review",
      "Leadership Reporting Architecture",
      "Dashboard / Reporting Buildout",
    ],
    iconKey: "reporting",
  },
  {
    slug: "crm-process-cleanup",
    title: "CRM & Process Cleanup",
    navLabel: "CRM & Process Cleanup",
    summary:
      "Clean up the fields, stages, ownership rules, and activity logic that decide whether the CRM reflects real work.",
    issue:
      "CRM stages, fields, activity tracking, and process rules no longer match how teams actually execute.",
    impact:
      "Managers cannot reliably see follow-up ownership, stuck work, client health, or process consistency.",
    outcome:
      "Cleaner stages, fields, reporting foundations, ownership expectations, and activity logic.",
    deliverables: [
      "CRM / Process Cleanup Sprint",
      "Field and Stage Review",
      "Reporting Foundation Fixes",
    ],
    iconKey: "cleanup",
  },
  {
    slug: "leadership-reporting",
    title: "Leadership Reporting",
    navLabel: "Leadership Reporting",
    summary:
      "Create an executive operating cadence around pipeline, account health, delivery risk, and stuck work.",
    issue:
      "Leaders receive too many updates but still lack a consistent view of account, delivery, and pipeline risk.",
    impact:
      "Priority conversations become reactive, anecdotal, and dependent on who has the latest context.",
    outcome:
      "A leadership reporting architecture that supports clearer decisions, escalation, and accountability.",
    deliverables: [
      "Operating Metrics Definition",
      "Account Health Reporting Model",
      "Executive Cadence Design",
    ],
    iconKey: "leadership",
  },
  {
    slug: "smb-operational-foundations",
    title: "SMB Operational Foundations",
    navLabel: "SMB Operational Foundations",
    summary:
      "Give growing 10-150 employee teams a practical operating model without enterprise complexity.",
    issue:
      "Founder-led coordination, spreadsheets, and disconnected tools are starting to break under growth.",
    impact:
      "Follow-up, accountability, and reporting become inconsistent as more people and workflows are added.",
    outcome:
      "A lightweight systems roadmap, management metrics plan, and system-of-record recommendation.",
    deliverables: [
      "Growing Organization Systems Starter",
      "Operational Structure Snapshot",
      "Automation Fit Notes",
    ],
    iconKey: "smb",
  },
];

export const pricingDeliverables = [
  {
    title: "Operational Bottleneck Assessment",
    price: "$750-$1,500",
    label: "Typical range",
    summary:
      "A focused diagnostic for leaders who need to understand where execution is slowing down and why the current operating model is not scaling.",
    receives: [
      "Bottleneck map",
      "Operational risk inventory",
      "Prioritized remediation path",
    ],
    timeline: "About 1-2 weeks",
    bestFor:
      "Teams seeing reporting distrust, missed handoffs, duplicate admin work, or unclear accountability.",
    iconKey: "diagnostics",
  },
  {
    title: "Workflow & Systems Resolution Blueprint",
    price: "$1,500-$3,500",
    label: "Typical range",
    summary:
      "A practical roadmap documenting current-state bottlenecks, ownership gaps, system dependencies, and the future-state operating structure.",
    receives: [
      "Workflow ownership map",
      "System and data recommendations",
      "Implementation backlog",
    ],
    timeline: "About 2-4 weeks",
    bestFor:
      "Operators who need an implementation path before adding tools, automation, or headcount.",
    iconKey: "workflow",
  },
  {
    title: "Leadership Reporting Architecture",
    price: "$2,500-$7,500+",
    label: "Project-based",
    summary:
      "Design the reporting model leaders need to monitor pipeline, account health, starts, delivery risk, stuck work, and ownership.",
    receives: [
      "Metric definitions",
      "Reporting logic",
      "Decision-ready operating views",
    ],
    timeline: "About 3-8 weeks",
    bestFor:
      "Teams where leadership reporting depends on manual rollups, side-channel updates, or conflicting spreadsheets.",
    iconKey: "reporting",
  },
  {
    title: "CRM / Process Cleanup Sprint",
    price: "$2,500-$6,000+",
    label: "Project-based",
    summary:
      "Clean up the fields, stages, ownership rules, and activity logic that determine whether the CRM reflects actual execution.",
    receives: [
      "Cleanup checklist",
      "Field and stage recommendations",
      "Accountability and reporting foundation fixes",
    ],
    timeline: "About 2-6 weeks",
    bestFor:
      "Teams whose CRM obscures follow-up, stuck work, client health, or process accountability.",
    iconKey: "cleanup",
  },
  {
    title: "Growing Organization Systems Starter",
    price: "$1,500-$3,000",
    label: "Typical range",
    summary:
      "A lightweight operating model for 10-150 employee teams whose coordination, reporting, and ownership have outgrown informal systems.",
    receives: [
      "Operating structure snapshot",
      "Simple management metrics plan",
      "System-of-record recommendation",
    ],
    timeline: "About 1-3 weeks",
    bestFor:
      "Founder-led or owner-led teams with spreadsheet dependency, inconsistent reporting, and scaling pains.",
    iconKey: "smb",
  },
  {
    title: "Ongoing Advisory / Fractional Systems Support",
    price: "Starting at $1,500/mo",
    label: "Monthly",
    summary:
      "Ongoing operational systems support for teams implementing workflow changes, reporting improvements, and ownership structure.",
    receives: [
      "Monthly systems support",
      "Priority backlog guidance",
      "Reporting and workflow accountability iteration",
    ],
    timeline: "Month-to-month or scoped retainer",
    bestFor:
      "Teams that need steady operational systems guidance without hiring a full-time internal operator.",
    iconKey: "advisory",
  },
];

export const results = [
  {
    title: "Staffing reporting and ownership cleanup",
    summary:
      "A staffing operation needed a cleaner view of account health, pipeline status, and stuck work across multiple tools.",
    details: [
      "Before: leadership pieced together account health, pipeline status, and stuck work from multiple systems and informal updates.",
      "Delivered: reporting reliability review, ownership map, field logic recommendations, and implementation backlog.",
      "After: a more consistent operating view of pipeline, account status, follow-up ownership, and escalation priorities.",
    ],
    meta: "2-4 week project window",
    iconKey: "staffing",
  },
  {
    title: "Owner-led operations structure roadmap",
    summary:
      "A growing owner-led team needed clearer accountability, fewer manual checks, and a more consistent operating rhythm.",
    details: [
      "Before: the owner relied on disconnected tools, spreadsheets, and team memory to understand status and follow-up.",
      "Delivered: accountability map, system-of-record recommendation, reporting priorities, and automation fit notes.",
      "After: a practical sequence for cleaner ownership, fewer manual checks, and more reliable operating review.",
    ],
    meta: "1-3 week project window",
    iconKey: "smb",
  },
];
