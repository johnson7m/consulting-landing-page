import { useEffect, useId, useRef, useState } from "react";
import { ChevronDown } from "lucide-react";

const CARD_OPEN_EVENT = "visible-gap-card-opened";

function ExpandableCard({
  icon,
  eyebrow,
  title,
  summary,
  children,
  className = "",
  defaultOpen = false,
  action,
}) {
  const [open, setOpen] = useState(defaultOpen);
  const contentId = useId();
  const cardId = useId();
  const cardRef = useRef(null);
  const openScrollYRef = useRef(0);
  const CardIcon = icon;

  const toggleOpen = () => {
    if (open) {
      setOpen(false);
      return;
    }

    window.dispatchEvent(
      new CustomEvent(CARD_OPEN_EVENT, {
        detail: { id: cardId },
      }),
    );
    openScrollYRef.current = window.scrollY;
    setOpen(true);
  };

  useEffect(() => {
    const onCardOpened = (event) => {
      if (event.detail?.id !== cardId) {
        setOpen(false);
      }
    };

    const onRouteContextChange = () => setOpen(false);

    window.addEventListener(CARD_OPEN_EVENT, onCardOpened);
    window.addEventListener("popstate", onRouteContextChange);
    window.addEventListener("hashchange", onRouteContextChange);

    return () => {
      window.removeEventListener(CARD_OPEN_EVENT, onCardOpened);
      window.removeEventListener("popstate", onRouteContextChange);
      window.removeEventListener("hashchange", onRouteContextChange);
    };
  }, [cardId]);

  useEffect(() => {
    if (!open) return undefined;

    let ticking = false;

    const onScroll = () => {
      if (ticking) return;
      ticking = true;

      window.requestAnimationFrame(() => {
        const scrollDistance = Math.abs(window.scrollY - openScrollYRef.current);
        if (scrollDistance > 420) {
          setOpen(false);
        }
        ticking = false;
      });
    };

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting || entry.intersectionRatio < 0.12) {
          setOpen(false);
        }
      },
      { threshold: [0, 0.12] },
    );

    if (cardRef.current) observer.observe(cardRef.current);
    window.addEventListener("scroll", onScroll, { passive: true });

    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", onScroll);
    };
  }, [open]);

  return (
    <article
      ref={cardRef}
      className={`vg-card-geometry vg-glass group self-start overflow-hidden rounded-[24px] p-5 transition duration-300 hover:-translate-y-0.5 hover:bg-white/72 hover:shadow-[0_20px_56px_rgba(15,23,42,0.07)] ${
        open ? "h-auto" : "h-[var(--vg-card-collapsed-height)]"
      } ${className}`}
    >
      <button
        type="button"
        aria-expanded={open}
        aria-controls={contentId}
        onClick={toggleOpen}
        className="flex w-full items-start gap-4 text-left"
      >
        {CardIcon && (
          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-sky-50 text-sky-600 ring-1 ring-sky-100">
            <CardIcon className="h-5 w-5" />
          </span>
        )}

        <span className="min-w-0 flex-1">
          {eyebrow && (
            <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-slate-500">
              {eyebrow}
            </span>
          )}
          <span className="vg-card-title mt-2 block text-xl font-semibold leading-7 tracking-normal text-slate-950">
            {title}
          </span>
          <span className="vg-card-summary mt-2 block text-sm leading-6 text-slate-600">
            {summary}
          </span>
        </span>

        <span
          className={`mt-1 flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-slate-500 transition duration-300 group-hover:bg-white/70 group-hover:text-slate-950 ${
            open ? "rotate-180 bg-white/70 text-slate-950" : ""
          }`}
        >
          <ChevronDown className="h-4 w-4" />
        </span>
      </button>

      <div
        id={contentId}
        className={`grid transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
          open ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
        }`}
      >
        <div className="overflow-hidden">
          <div className="mt-5 border-t border-slate-200 pt-4">{children}</div>
          {action && (
            <a
              href={action.href}
              className="mt-5 inline-flex items-center justify-center rounded-full border border-slate-300 px-4 py-2.5 text-sm font-medium text-slate-900 transition hover:bg-white"
            >
              {action.label}
            </a>
          )}
        </div>
      </div>
    </article>
  );
}

export default ExpandableCard;
