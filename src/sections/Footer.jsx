import MotionReveal from "../components/MotionReveal";
import logoMark from "../assets/no-backgroudn-logo.png";

function Footer() {
  const currentPath = window.location.pathname.replace(/\/$/, "") || "/";
  const isHomePage = currentPath === "/consulting";
  const homeHref = (hash) => (isHomePage ? hash : `/consulting/${hash}`);

  const footerLinks = [
    { label: "Problems", href: homeHref("#problems") },
    { label: "Who", href: homeHref("#who") },
    { label: "Assessment", href: "/assessment" },
    { label: "Deliverables", href: homeHref("#deliverables") },
    { label: "Pricing", href: homeHref("#pricing") },
    { label: "Contact", href: homeHref("#contact") },
  ];

  return (
    <footer className="border-t border-slate-200 bg-stone-50 py-12">
      <div className="mx-auto w-[min(1100px,92%)]">
        <MotionReveal className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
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

          <div className="flex flex-col gap-3 text-sm text-slate-500 md:items-end">
            <div className="flex flex-wrap gap-x-5 gap-y-2 md:justify-end">
              {footerLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  className="font-medium text-slate-700 transition hover:text-slate-950"
                >
                  {link.label}
                </a>
              ))}
            </div>
            <p>© 2026 Visible Gap LLC. All rights reserved.</p>
            <a
              href="#top"
              className="font-medium text-slate-700 transition hover:text-slate-950"
            >
              Back to top
            </a>
          </div>
        </MotionReveal>

        <MotionReveal delay={0.08} className="mt-10 flex justify-center border-t border-slate-200 pt-8">
          <img
            src={logoMark}
            alt=""
            className="h-10 w-10 object-contain"
          />
        </MotionReveal>
      </div>
    </footer>
  );
}

export default Footer;
