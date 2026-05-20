import MotionReveal from "../components/MotionReveal";
import logoMark from "../assets/no-backgroudn-logo.png";
import { solutionCategories } from "../data/siteContent";

function FooterGroup({ title, links }) {
  return (
    <div>
      <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-slate-500">
        {title}
      </p>
      <div className="mt-4 flex flex-col gap-3">
        {links.map((link) => (
          <a
            key={link.label}
            href={link.href}
            className="text-sm font-medium text-slate-700 transition hover:text-slate-950"
          >
            {link.label}
          </a>
        ))}
      </div>
    </div>
  );
}

function Footer() {
  const groups = [
    {
      title: "Solutions",
      links: [
        { label: "Solutions Overview", href: "/solutions" },
        ...solutionCategories.slice(0, 3).map((item) => ({
          label: item.navLabel,
          href: `/solutions/${item.slug}`,
        })),
        { label: "Pricing", href: "/pricing" },
      ],
    },
    {
      title: "Industries",
      links: [
        { label: "Staffing & Workforce", href: "/who-we-help" },
        { label: "Growing SMBs", href: "/who-we-help" },
      ],
    },
    {
      title: "Company",
      links: [
        { label: "Our Story", href: "/our-story" },
        { label: "Results", href: "/#results" },
      ],
    },
    {
      title: "Assessments",
      links: [
        { label: "Spot The Gap", href: "/assessment" },
        { label: "Talk With Us", href: "/talk-with-us" },
      ],
    },
  ];

  return (
    <footer className="border-t border-slate-200 bg-stone-50 py-12">
      <div className="mx-auto w-[min(1100px,92%)]">
        <MotionReveal className="grid gap-10 lg:grid-cols-[1.1fr_1.4fr]">
          <div>
            <p className="brand-wordmark text-[15px] font-semibold tracking-[0.08em] text-slate-950">
              Visible Gap LLC
            </p>
            <p className="mt-3 max-w-md text-sm leading-7 text-slate-600">
              Operational bottleneck assessment and systems execution for staffing,
              workforce, and growing teams that need cleaner ownership, reliable
              reporting, and scalable workflows.
            </p>
          </div>

          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {groups.map((group) => (
              <FooterGroup key={group.title} {...group} />
            ))}
          </div>
        </MotionReveal>

        <MotionReveal
          delay={0.08}
          className="mt-10 flex flex-col items-center gap-5 border-t border-slate-200 pt-8 text-center"
        >
          <img src={logoMark} alt="" className="h-10 w-10 object-contain" />
          <div className="flex flex-col gap-2 text-sm text-slate-500 sm:flex-row sm:items-center">
            <p>© 2026 Visible Gap LLC. All rights reserved.</p>
            <span className="hidden text-slate-300 sm:inline">/</span>
            <a
              href="#top"
              className="font-medium text-slate-700 transition hover:text-slate-950"
            >
              Back to top
            </a>
          </div>
        </MotionReveal>
      </div>
    </footer>
  );
}

export default Footer;
