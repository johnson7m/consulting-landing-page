import { useRef, useState } from "react";
import MotionReveal from "../components/MotionReveal";
import Footer from "../sections/Footer";
import { ArrowRight } from "lucide-react";
import braysonHeadshot from "../assets/BraysonHeadshot.jpeg";
import chandlerHeadshot from "../assets/ChandlerHeadshot.jpeg";
import darreanHeadshot from "../assets/DarreanHeadshot.jpg";

function TimelineItem({ year, title, text }) {
  return (
    <div className="grid gap-5 border-t border-slate-200 pt-6 md:grid-cols-[160px_1fr]">
      <p className="text-sm font-semibold text-sky-600">{year}</p>
      <div>
        <h3 className="text-2xl font-semibold tracking-normal text-slate-950">
          {title}
        </h3>
        <p className="mt-3 max-w-3xl text-sm leading-7 text-slate-600">{text}</p>
      </div>
    </div>
  );
}

function EditorialDisclosure({ label, title, text, defaultOpen = false }) {
  const [open, setOpen] = useState(defaultOpen);

  return (
    <div className="border-t border-slate-200 pt-5 first:border-t-0 first:pt-0">
      <button
        type="button"
        aria-expanded={open}
        onClick={() => setOpen((current) => !current)}
        className="flex w-full items-start justify-between gap-6 text-left"
      >
        <span>
          <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-sky-600">
            {label}
          </span>
          <span className="mt-2 block text-xl font-semibold tracking-normal text-slate-950">
            {title}
          </span>
        </span>
        <span className="mt-1 text-2xl font-light leading-none text-sky-600">
          {open ? "−" : "+"}
        </span>
      </button>

      <div
        className={`grid transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
          open ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
        }`}
      >
        <div className="overflow-hidden">
          <p className="mt-3 text-sm leading-7 text-slate-600">{text}</p>
        </div>
      </div>
    </div>
  );
}

function FounderCard({
  name,
  role,
  summary,
  detail,
  image,
  imagePosition = "center",
  open,
  onToggle,
}) {
  return (
    <div
      className={`vg-glass group relative flex min-h-[430px] flex-col overflow-hidden rounded-[28px] p-5 transition duration-300 md:min-h-[438px] ${
        open ? "ring-1 ring-sky-200/80 md:ring-0" : ""
      }`}
    >
      <div className="aspect-[4/3] overflow-hidden rounded-[22px] bg-gradient-to-br from-slate-100 via-white to-sky-50 shadow-[inset_0_1px_0_rgba(255,255,255,0.74)] ring-1 ring-slate-200">
        <img
          src={image}
          alt={`${name} headshot`}
          className="h-full w-full object-cover transition duration-500 ease-out group-hover:scale-[1.02]"
          style={{ objectPosition: imagePosition }}
        />
      </div>
      <div className="mt-5 flex flex-1 flex-col">
        <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-sky-600">
          {role}
        </p>
        <p className="mt-3 text-xl font-semibold text-slate-950">{name}</p>
        <p className="mt-3 min-h-[84px] text-sm leading-7 text-slate-600 md:min-h-[112px]">
          {summary}
        </p>
      </div>
      <div
        className={`mt-5 grid transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] md:group-hover:grid-rows-[1fr] md:group-hover:opacity-100 md:group-focus-within:grid-rows-[1fr] md:group-focus-within:opacity-100 ${
          open
            ? "grid-rows-[1fr] opacity-100 md:grid-rows-[0fr] md:opacity-0"
            : "grid-rows-[0fr] opacity-0"
        }`}
      >
        <div className="overflow-hidden">
          <p className="border-t border-slate-200 pt-4 text-sm leading-7 text-slate-600">
            {detail}
          </p>
        </div>
      </div>
      <button
        type="button"
        aria-expanded={open}
        onClick={onToggle}
        className="absolute inset-0 cursor-pointer md:pointer-events-none md:cursor-default"
        aria-label={`Reveal details for ${name}`}
      />
    </div>
  );
}

function StoryPage() {
  const [expandedFounder, setExpandedFounder] = useState(null);
  const founderItemRefs = useRef([]);

  const timeline = [
    {
      year: "Origin",
      title: "Built from operational reality, not abstract strategy.",
      text:
        "Visible Gap exists because the most expensive operational problems often sit between systems, ownership, reporting, and day-to-day execution. They are visible to operators long before they are visible to leadership.",
    },
    {
      year: "Focus",
      title: "Staffing and workforce operations revealed the pattern.",
      text:
        "ATS/VMS reconciliation, onboarding handoffs, recruiter/admin duplication, and account health reporting expose what happens when growth outpaces operating structure.",
    },
    {
      year: "Expansion",
      title: "The same bottlenecks show up in growing owner-led teams.",
      text:
        "As 10-150 employee organizations add managers, tools, and workflows, informal coordination starts to break. The work becomes translating complexity into cleaner ownership, reporting, and execution control.",
    },
  ];

  const missionNotes = [
    {
      label: "Mission",
      title: "Make operational clarity more accessible.",
      text:
        "Visible Gap helps organizations understand where work is slowing down, why it is happening, and what operating structure would make improvement practical.",
    },
    {
      label: "Community orientation",
      title: "Better systems should support the people doing the work.",
      text:
        "The goal is not to make every organization look enterprise-sized. It is to help small businesses, local teams, counties, and growing operators build clearer systems that fit their real capacity.",
    },
    {
      label: "Collaboration",
      title: "The best work happens with operators, not around them.",
      text:
        "Visible Gap works with the people closest to the process so recommendations reflect what actually happens across handoffs, reporting, tools, and decisions.",
    },
  ];

  const founders = [
    {
      name: "Chandler Johnson",
      role: "Founder",
      image: chandlerHeadshot,
      imagePosition: "center",
      summary:
        "Anchors delivery standards, operational diagnosis, and the systems methodology behind Visible Gap.",
      detail:
        "Focused on translating messy operating reality into clearer ownership, reporting, workflow logic, and implementation priorities.",
    },
    {
      name: "Darrean Beller",
      role: "Co-Founder",
      image: darreanHeadshot,
      imagePosition: "center 18%",
      summary:
        "Grounds the work in team behavior, ownership patterns, and practical implementation constraints.",
      detail:
        "Focused on surfacing the bottlenecks that sit between tools, team behavior, accountability, and leadership visibility.",
    },
    {
      name: "Brayson Grider",
      role: "Co-Founder",
      image: braysonHeadshot,
      imagePosition: "center",
      summary:
        "Translates diagnostics into practical artifacts, next steps, and adoption-ready improvements.",
      detail:
        "Focused on helping translate diagnosis into pragmatic next steps leaders and operators can actually execute.",
    },
  ];

  const toggleFounder = (index) => {
    if (
      typeof window !== "undefined" &&
      window.matchMedia("(min-width: 768px)").matches
    ) {
      return;
    }

    setExpandedFounder((current) => {
      const next = current === index ? null : index;

      if (next !== null) {
        window.setTimeout(() => {
          founderItemRefs.current[next]?.scrollIntoView({
            behavior: "smooth",
            block: "nearest",
            inline: "center",
          });
        }, 0);
      }

      return next;
    });
  };

  return (
    <>
      <main>
        <section id="top" className="border-b border-slate-200 bg-stone-50 py-20 md:py-28">
          <div className="mx-auto w-[min(1100px,92%)]">
            <MotionReveal className="max-w-4xl">
              <p className="mb-5 text-[11px] font-semibold uppercase tracking-[0.28em] text-slate-500">
                Our Story
              </p>
              <h1 className="text-4xl font-semibold leading-[1.04] tracking-normal text-slate-950 sm:text-5xl lg:text-7xl">
                Visible Gap was created for the operating problems leaders can feel but cannot always see.
              </h1>
              <p className="mt-8 max-w-3xl text-lg leading-8 text-slate-600">
                The work is grounded in the space between day-to-day execution
                and leadership decision-making: where handoffs break, reporting
                loses trust, and scaling exposes weak ownership.
              </p>
            </MotionReveal>
          </div>
        </section>

        <section className="py-20 md:py-28">
          <div className="mx-auto w-[min(1100px,92%)]">
            <MotionReveal className="space-y-10">
              {timeline.map((item) => (
                <TimelineItem key={item.title} {...item} />
              ))}
            </MotionReveal>

            <MotionReveal delay={0.08} className="mt-16">
              <div className="grid gap-10 border-y border-slate-200 py-10 lg:grid-cols-[0.8fr_1.2fr]">
                <div>
                  <p className="mb-3 text-[11px] font-semibold uppercase tracking-[0.24em] text-slate-500">
                    Why it matters
                  </p>
                  <h2 className="text-3xl font-semibold tracking-normal text-slate-950 sm:text-4xl">
                    Clearer systems make organizations easier to run, support, and improve.
                  </h2>
                </div>

                <div className="space-y-8">
                  {missionNotes.map((item, index) => (
                    <EditorialDisclosure
                      key={item.title}
                      {...item}
                      defaultOpen={index === 0}
                    />
                  ))}
                </div>
              </div>
            </MotionReveal>

            <MotionReveal delay={0.1} className="mt-20">
              <div>
                <div className="max-w-3xl">
                  <p className="mb-3 text-[11px] font-semibold uppercase tracking-[0.24em] text-slate-500">
                    Founders
                  </p>
                  <h2 className="text-3xl font-semibold tracking-normal text-slate-950 sm:text-4xl">
                    Human operators behind the systems work.
                  </h2>
                  <p className="mt-5 text-sm leading-7 text-slate-600">
                    The team behind the diagnostic and systems work. Hover or
                    focus a card to reveal more context.
                  </p>
                </div>

                <div className="-mx-[4vw] mt-10 flex snap-x snap-mandatory items-start gap-5 overflow-x-auto overscroll-x-contain scroll-smooth px-[4vw] pb-3 [scrollbar-width:none] md:mx-0 md:grid md:grid-cols-3 md:items-start md:overflow-visible md:px-0 md:pb-0 [&::-webkit-scrollbar]:hidden">
                  {founders.map((founder, index) => (
                    <div
                      key={`${founder.role}-${index}`}
                      ref={(element) => {
                        founderItemRefs.current[index] = element;
                      }}
                      className="min-w-[84%] snap-center [scroll-snap-stop:always] sm:min-w-[62%] md:min-w-0 md:flex-1"
                    >
                      <FounderCard
                        {...founder}
                        open={expandedFounder === index}
                        onToggle={() => toggleFounder(index)}
                      />
                    </div>
                  ))}
                </div>
              </div>
            </MotionReveal>

            <MotionReveal delay={0.1} className="mt-12 flex flex-wrap gap-3">
              <a
                href="/assessment"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-slate-950 px-6 py-3.5 text-sm font-medium text-white transition hover:bg-slate-800"
              >
                Spot The Gap
                <ArrowRight className="h-4 w-4" />
              </a>
              <a
                href="/talk-with-us"
                className="inline-flex items-center justify-center rounded-full border border-slate-300 px-6 py-3.5 text-sm font-medium text-slate-900 transition hover:bg-white"
              >
                Talk With Us
              </a>
            </MotionReveal>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}

export default StoryPage;
