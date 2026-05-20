import { useEffect, useRef, useState } from "react";
import { ArrowLeft, ArrowRight, ChevronDown } from "lucide-react";
import logoMark from "../assets/no-backgroudn-logo.png";
import { solutionCategories } from "../data/siteContent";

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [mobileView, setMobileView] = useState("main");
  const [solutionsOpen, setSolutionsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const lastScrollRef = useRef(0);
  const tickingRef = useRef(false);

  const currentPath = window.location.pathname.replace(/\/$/, "") || "/";
  const isHomePage = currentPath === "/";
  const homeHref = (hash) => (isHomePage ? hash : `/${hash}`);

  const navItems = [
    { label: "Who We Help", href: "/who-we-help" },
    { label: "Spot The Gap", href: "/assessment" },
    { label: "Our Story", href: "/our-story" },
  ];

  useEffect(() => {
    const updateScrollState = () => {
      const currentY = window.scrollY;
      const lastY = lastScrollRef.current;
      const delta = currentY - lastY;

      setScrolled(currentY > 8);

      if (!menuOpen) {
        if (currentY < 24) {
          setHidden(false);
        } else if (delta > 8 && currentY > 120) {
          setHidden(true);
        } else if (delta < -8) {
          setHidden(false);
        }
      }

      lastScrollRef.current = currentY;
      tickingRef.current = false;
    };

    const onScroll = () => {
      if (tickingRef.current) return;
      tickingRef.current = true;
      window.requestAnimationFrame(updateScrollState);
    };

    updateScrollState();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [menuOpen]);

  useEffect(() => {
    document.documentElement.classList.remove("dark");
    document.documentElement.style.colorScheme = "light";

    try {
      window.localStorage.removeItem("visible-gap-theme");
    } catch {
      // Storage can be unavailable in private or restricted browser contexts.
    }
  }, []);

  const closeMenus = () => {
    setMenuOpen(false);
    setMobileView("main");
    setSolutionsOpen(false);
  };

  return (
    <header
      className={`sticky top-0 z-50 border-b border-slate-200/80 transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
        hidden ? "-translate-y-full" : "translate-y-0"
      } ${
        scrolled || menuOpen || solutionsOpen
          ? "bg-stone-50/86 shadow-[0_18px_55px_rgba(15,23,42,0.07)] backdrop-blur-xl"
          : "bg-stone-50/58 backdrop-blur-md"
      }`}
    >
      <div className="mx-auto flex min-h-[70px] w-[min(1120px,92%)] items-center justify-between gap-5">
        <a
          href={homeHref("#top")}
          aria-label="Visible Gap home"
          onClick={closeMenus}
          className="group inline-flex items-center gap-3 text-slate-950"
        >
          <span className="flex h-8 w-8 items-center justify-center">
            <img
              src={logoMark}
              alt=""
              className="h-8 w-8 object-contain transition-transform duration-300 ease-out group-hover:-translate-y-[1px]"
            />
          </span>

          <span className="brand-wordmark text-[15px] font-semibold tracking-[0.08em] transition-transform duration-300 ease-out group-hover:translate-x-[1px]">
            Visible Gap
          </span>
        </a>

        <nav className="hidden items-center gap-7 lg:flex">
          {navItems.slice(0, 1).map((item) => (
            <a
              key={item.label}
              href={item.href}
              className="text-sm font-medium text-slate-600 transition hover:text-slate-950"
            >
              {item.label}
            </a>
          ))}

          <div
            className="relative"
            onMouseEnter={() => setSolutionsOpen(true)}
            onMouseLeave={() => setSolutionsOpen(false)}
          >
            <button
              type="button"
              aria-expanded={solutionsOpen}
              onClick={() => setSolutionsOpen((current) => !current)}
              className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-600 transition hover:text-slate-950"
            >
              Our Solutions
              <ChevronDown
                className={`h-4 w-4 transition ${solutionsOpen ? "rotate-180" : ""}`}
              />
            </button>

            {solutionsOpen && (
              <div className="absolute left-1/2 top-full z-50 w-[min(520px,92vw)] -translate-x-1/2 pt-5">
                <div className="rounded-[24px] border border-slate-200/80 bg-stone-50/86 p-3 shadow-[0_18px_55px_rgba(15,23,42,0.07)] backdrop-blur-xl">
                  <div className="grid gap-1 sm:grid-cols-2">
                    {solutionCategories.map((solution) => (
                      <a
                        key={solution.slug}
                        href={`/solutions/${solution.slug}`}
                        onClick={closeMenus}
                        className="group rounded-2xl px-4 py-3 transition hover:bg-white/62 focus:bg-white/62 focus:outline-none"
                      >
                        <span className="block text-sm font-semibold text-slate-950">
                          {solution.navLabel}
                        </span>
                        <span className="block max-h-0 overflow-hidden text-xs leading-5 text-slate-500 opacity-0 transition-all duration-300 group-hover:mt-1 group-hover:max-h-16 group-hover:opacity-100 group-focus:mt-1 group-focus:max-h-16 group-focus:opacity-100">
                          {solution.summary}
                        </span>
                      </a>
                    ))}
                  </div>
                  <div className="mt-2 flex flex-wrap gap-2 border-t border-slate-200 px-1 pt-3">
                    <a
                      href="/solutions"
                      onClick={closeMenus}
                      className="rounded-full border border-slate-300 px-4 py-2 text-sm font-medium text-slate-800 transition hover:bg-white/62"
                    >
                      Solutions Overview
                    </a>
                    <a
                      href="/pricing"
                      onClick={closeMenus}
                      className="rounded-full bg-slate-950 px-4 py-2 text-sm font-medium text-white transition hover:bg-slate-800"
                    >
                      Pricing
                    </a>
                  </div>
                </div>
              </div>
            )}
          </div>

          {navItems.slice(1).map((item) => (
            <a
              key={item.label}
              href={item.href}
              className="text-sm font-medium text-slate-600 transition hover:text-slate-950"
            >
              {item.label}
            </a>
          ))}

          <a
            href="/talk-with-us"
            className="rounded-full bg-slate-950 px-4 py-2.5 text-sm font-medium text-white transition hover:bg-slate-800"
          >
            Talk With Us
          </a>
        </nav>

        <button
          type="button"
          aria-label="Toggle menu"
          aria-expanded={menuOpen}
          onClick={() => {
            setHidden(false);
            if (menuOpen) setMobileView("main");
            setMenuOpen((prev) => !prev);
          }}
          className="inline-flex h-10 w-10 items-center justify-center text-slate-950 transition hover:text-sky-600 active:scale-95 lg:hidden"
        >
          <span className="flex w-6 flex-col gap-1.5">
            <span className="h-px w-full bg-current" />
            <span className="h-px w-full bg-current" />
            <span className="h-px w-full bg-current" />
          </span>
        </button>
      </div>

      <div
        aria-hidden={!menuOpen}
        className={`grid border-t border-slate-200/80 bg-stone-50/86 shadow-[0_18px_55px_rgba(15,23,42,0.07)] backdrop-blur-xl transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] lg:hidden ${
          menuOpen
            ? "visible grid-rows-[1fr] opacity-100"
            : "invisible grid-rows-[0fr] opacity-0"
        }`}
      >
        <div className="overflow-hidden">
          <nav className="mx-auto w-[min(1120px,92%)] py-4">
            <div
              className={`transition duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                mobileView === "main"
                  ? "translate-x-0 opacity-100"
                  : "-translate-x-4 opacity-0"
              }`}
            >
              {mobileView === "main" && (
                <div className="flex flex-col gap-1">
                  <a
                    href="/who-we-help"
                    onClick={closeMenus}
                    className="rounded-2xl px-2 py-3 text-base font-medium text-slate-800 transition hover:text-slate-950"
                  >
                    Who We Help
                  </a>
                  <button
                    type="button"
                    onClick={() => setMobileView("solutions")}
                    className="flex items-center justify-between rounded-2xl px-2 py-3 text-left text-base font-medium text-slate-800 transition hover:text-slate-950"
                  >
                    <span>Our Solutions</span>
                    <ArrowRight className="h-4 w-4 text-slate-400" />
                  </button>
                  <a
                    href="/assessment"
                    onClick={closeMenus}
                    className="rounded-2xl px-2 py-3 text-base font-medium text-slate-800 transition hover:text-slate-950"
                  >
                    Spot The Gap
                  </a>
                  <a
                    href="/our-story"
                    onClick={closeMenus}
                    className="rounded-2xl px-2 py-3 text-base font-medium text-slate-800 transition hover:text-slate-950"
                  >
                    Our Story
                  </a>
                  <a
                    href="/talk-with-us"
                    onClick={closeMenus}
                    className="mt-3 inline-flex self-start rounded-full bg-slate-950 px-5 py-3 text-sm font-medium text-white transition hover:bg-slate-800"
                  >
                    Talk With Us
                  </a>
                </div>
              )}
            </div>

            <div
              className={`transition duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                mobileView === "solutions"
                  ? "translate-x-0 opacity-100"
                  : "translate-x-4 opacity-0"
              }`}
            >
              {mobileView === "solutions" && (
                <div className="flex flex-col gap-1">
                  <button
                    type="button"
                    onClick={() => setMobileView("main")}
                    className="mb-2 inline-flex items-center gap-2 self-start rounded-full border border-slate-200 bg-white/60 px-3 py-2 text-sm font-medium text-slate-700 transition hover:bg-white hover:text-slate-950"
                  >
                    <ArrowLeft className="h-4 w-4" />
                    Back
                  </button>
                  <a
                    href="/solutions"
                    onClick={closeMenus}
                    className="rounded-2xl px-2 py-3 text-base font-semibold text-slate-950 transition hover:text-sky-700"
                  >
                    Solutions Overview
                  </a>
                  {solutionCategories.map((solution) => (
                    <a
                      key={solution.slug}
                      href={`/solutions/${solution.slug}`}
                      onClick={closeMenus}
                      className="rounded-2xl px-2 py-3 transition hover:text-slate-950"
                    >
                      <span className="block text-base font-medium text-slate-800">
                        {solution.navLabel}
                      </span>
                    </a>
                  ))}
                  <div className="mt-3 border-t border-slate-200 pt-3">
                    <a
                      href="/pricing"
                      onClick={closeMenus}
                      className="inline-flex rounded-full bg-slate-950 px-5 py-3 text-sm font-medium text-white transition hover:bg-slate-800"
                    >
                      View Pricing
                    </a>
                  </div>
                </div>
              )}
            </div>
          </nav>
        </div>
      </div>
    </header>
  );
}

export default Navbar;
