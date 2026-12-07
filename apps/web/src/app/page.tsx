import type { Metadata } from "next";
import { Instrument_Sans, Instrument_Serif } from "next/font/google";

const bodyFont = Instrument_Sans({
  subsets: ["latin"],
  variable: "--font-body",
  display: "swap",
});

const displayFont = Instrument_Serif({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-display",
  display: "swap",
});

export const metadata: Metadata = {
  title: "SwarSathi — AI Calling Agent for Every Business",
  description:
    "SwarSathi is an AI calling agent for real estate, clinics, coaching, salons, shops, and services. Call leads in Hindi, English, and regional languages, qualify every conversation, and hand your team the ones ready to buy.",
};

type IconName = "phone" | "mic" | "language" | "check" | "arrow";

function Icon({
  name,
  size = 22,
  strokeWidth = 1.6,
}: {
  name: IconName;
  size?: number;
  strokeWidth?: number;
}) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {name === "phone" && (
        <path d="M20 16.9v2.4a2 2 0 0 1-2.2 2 19.7 19.7 0 0 1-8.6-3.1 19.4 19.4 0 0 1-6-6A19.7 19.7 0 0 1 .1 3.6 2 2 0 0 1 2.1 1.4h2.4a2 2 0 0 1 2 1.7c.1 1 .4 1.9.7 2.8a2 2 0 0 1-.5 2.1L5.6 9.2a16 16 0 0 0 6 6l1.2-1.1a2 2 0 0 1 2.1-.5c.9.3 1.8.6 2.8.7a2 2 0 0 1 1.7 2z" />
      )}
      {name === "mic" && (
        <>
          <rect x="9" y="2.5" width="6" height="11" rx="3" />
          <path d="M5.5 10.5a6.5 6.5 0 0 0 13 0M12 17v4M8.5 21h7" />
        </>
      )}
      {name === "language" && (
        <>
          <circle cx="12" cy="12" r="9" />
          <path d="M3 12h18M12 3c2.6 2.6 2.6 15 0 18M12 3c-2.6 2.6-2.6 15 0 18" />
        </>
      )}
      {name === "check" && <path d="m5 12.5 4.2 4.2L19 6.5" />}
      {name === "arrow" && (
        <>
          <path d="M5 12h14" />
          <path d="m13 6 6 6-6 6" />
        </>
      )}
    </svg>
  );
}

function Motif() {
  return (
    <svg width="46" height="46" viewBox="0 0 48 48" fill="none" aria-hidden="true">
      <g stroke="currentColor" strokeWidth="1.1">
        <circle cx="24" cy="24" r="13.5" opacity="0.45" />
        <circle cx="24" cy="24" r="7.5" opacity="0.85" />
        {[0, 60, 120, 180, 240, 300].map((angle) => (
          <ellipse
            key={angle}
            cx="24"
            cy="13.5"
            rx="2.6"
            ry="7.5"
            transform={`rotate(${angle} 24 24)`}
          />
        ))}
      </g>
      <circle cx="24" cy="24" r="1.9" fill="currentColor" />
    </svg>
  );
}

const businesses = [
  { label: "Real Estate", className: "font-display text-[20px] tracking-[-0.01em]" },
  { label: "Clinics", className: "text-xs font-bold uppercase tracking-[0.14em]" },
  { label: "Coaching", className: "font-display text-[20px] tracking-[-0.01em]" },
  { label: "Salons", className: "text-[11px] font-medium uppercase tracking-[0.2em]" },
  { label: "Shops", className: "text-[17px] font-bold tracking-[-0.03em]" },
  { label: "Services", className: "text-[13px] font-medium uppercase tracking-[0.06em]" },
];

const features: { icon: IconName; title: string; body: string }[] = [
  {
    icon: "phone",
    title: "Call every lead",
    body: "New enquiries get a call in minutes, not hours. No lead waits for a callback that never comes.",
  },
  {
    icon: "language",
    title: "Speak their language",
    body: "Talk naturally in Hindi, English, and regional languages, with a tone customers actually trust.",
  },
  {
    icon: "mic",
    title: "Understand intent",
    body: "Qualify budget, location, and timeline, then score each lead for your sales team.",
  },
];

const steps = [
  {
    n: "01",
    title: "Import your leads",
    body: "Bring in enquiries from Excel, CSV, or your website in a few clicks.",
  },
  {
    n: "02",
    title: "Approve the campaign",
    body: "SwarSathi checks consent and suppression rules before any call starts.",
  },
  {
    n: "03",
    title: "AI calls and qualifies",
    body: "The agent speaks naturally, asks the right questions, and records the outcome.",
  },
  {
    n: "04",
    title: "Your team closes",
    body: "Hot leads arrive with context, notes, and a clear next step.",
  },
];

const gradientCards: {
  tone: "purple" | "orange" | "green";
  icon: IconName;
  title: string;
  body: string;
}[] = [
  {
    tone: "purple",
    icon: "phone",
    title: "Sales teams",
    body: "Call every new enquiry before it goes cold.",
  },
  {
    tone: "orange",
    icon: "mic",
    title: "Service businesses",
    body: "Follow up on bookings, quotes, and reminders.",
  },
  {
    tone: "green",
    icon: "check",
    title: "Growing brands",
    body: "Keep every conversation on record and on track.",
  },
];

const gradientTones = {
  purple: "bg-[linear-gradient(145deg,#b79cff_0%,#ff9fc6_100%)]",
  orange: "bg-[linear-gradient(145deg,#ffb36b_0%,#ff6b2c_100%)]",
  green: "bg-[linear-gradient(145deg,#8fe0a8_0%,#3fb873_100%)]",
} as const;

const footerColumns = [
  {
    title: "Products",
    href: "#features",
    links: ["AI Calling Agent", "Lead Qualification", "Follow-ups", "Campaigns", "Analytics"],
  },
  {
    title: "Developers",
    href: "#how",
    links: ["Voice API", "Webhooks", "Integrations", "Documentation", "Status"],
  },
  {
    title: "Resources",
    href: "#industries",
    links: ["Blog", "Guides", "Help Center", "Customer Stories", "Events"],
  },
  {
    title: "Company",
    href: "#contact",
    links: ["About Us", "Careers", "Contact Us", "Partners", "Trust Center"],
  },
  {
    title: "Legal",
    href: "#footer",
    links: ["Privacy Policy", "Terms of Service", "Data Processing", "EULA"],
  },
];

const headerNav = [
  { label: "Products", href: "#features" },
  { label: "Developers", href: "#how" },
  { label: "Resources", href: "#industries" },
  { label: "Company", href: "#contact" },
];

const navLinkClass =
  "flex min-h-10 items-center rounded-full px-4 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sr-indigo-600";

const navLabelClass =
  "whitespace-nowrap font-matter text-[15px] leading-[normal] text-tx";

const primaryButtonClass =
  "inline-flex min-h-[40px] items-center justify-center whitespace-nowrap rounded-full bg-sr-slate px-5 py-2 font-matter text-[15px] font-medium text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.4),inset_0_-2px_0_rgba(0,0,0,0.2)] transition-[background-color,box-shadow,color,transform] duration-350 ease-[cubic-bezier(0.2,0,0,1)] active:scale-[0.96] active:duration-150 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sr-indigo-600";

const secondaryButtonClass =
  "inline-flex min-h-[40px] items-center justify-center whitespace-nowrap rounded-full bg-sf-secondary px-5 py-2 font-matter text-[15px] font-medium text-tx shadow-[inset_0_2px_0_rgba(200,200,200,0.1),inset_0_-1px_0_rgba(0,0,0,0.05)] transition-[background-color,box-shadow,color,transform] duration-350 ease-[cubic-bezier(0.2,0,0,1)] hover:bg-white active:scale-[0.96] active:duration-150 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sr-indigo-600";

const ctaButtonClass =
  "inline-flex h-[46px] items-center justify-center gap-[0.45rem] whitespace-nowrap rounded-full border border-transparent px-[1.4rem] font-matter text-sm font-medium tracking-[-0.01em] transition-[background-color,border-color,color,transform] duration-200 active:scale-[0.97]";

const ctaLightButtonClass = `${ctaButtonClass} bg-white text-[#0a0a0a] hover:bg-[#f1f1f1]`;

const ctaGhostButtonClass = `${ctaButtonClass} border-white/30 bg-transparent text-white hover:border-white/60 hover:bg-white/[0.08]`;

function Wordmark() {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 680 140"
      className="block h-7 w-auto shrink-0"
      aria-hidden="true"
      focusable="false"
    >
      <defs>
        <style>{`
          .wordmark {
            font-family: 'Helvetica Neue', Helvetica, 'Inter', Arial, sans-serif;
            font-weight: 600;
            font-size: 98px;
            letter-spacing: -0.045em;
            fill: #000000;
          }
        `}</style>
      </defs>
      <rect width="100%" height="100%" fill="#ffffff" />
      <text x="50%" y="98" textAnchor="middle" className="wordmark">
        swarsathi
      </text>
    </svg>
  );
}

export default function LandingPage() {
  return (
    <div
      className={`${bodyFont.variable} ${displayFont.variable} min-h-screen w-full overflow-x-clip bg-white font-matter text-base leading-normal text-tx antialiased [&_a]:no-underline [&_svg]:block`}
      id="top"
    >
      <header className="fixed left-0 right-0 top-0 z-10000 w-full bg-white">
        <div className="relative flex h-9 items-center justify-center overflow-hidden border-b border-solid border-st-secondary bg-gradient-to-b from-white to-sr-indigo-50 shadow-[inset_0_1px_0_rgba(255,255,255,0.9),inset_0_-1px_4px_rgba(129,160,233,0.45)]">
          <div className="flex items-center gap-2 font-matter text-[14px] font-medium tracking-wide text-tx">
            <span className="hidden sm:inline">
              SwarSathi now speaks Hindi, English, and regional languages.
            </span>
            <span className="sm:hidden">SwarSathi speaks Hindi, English &amp; regional</span>
            <a
              href="#features"
              className="whitespace-nowrap text-sr-indigo-900 transition-colors duration-200 hover:text-sr-indigo-950"
            >
              Try it now
            </a>
          </div>
        </div>

        <div className="relative z-20 hidden w-full lg:block">
          <div className="mx-auto flex w-10/12 items-center justify-between py-3.5 2xl:max-w-width-mx">
            <a
              href="#top"
              aria-label="SwarSathi home"
              className="flex flex-1 items-center text-black"
            >
              <Wordmark />
            </a>

            <nav aria-label="Primary" className="flex shrink-0 items-center">
              {headerNav.map((item) => (
                <a key={item.label} href={item.href} className={navLinkClass}>
                  <span className={navLabelClass}>{item.label}</span>
                </a>
              ))}
            </nav>

            <div className="flex flex-1 items-center justify-end gap-2">
              <a href="/login" className={primaryButtonClass}>
                Log In
              </a>
              <a href="#contact" className={secondaryButtonClass}>
                Contact Us
              </a>
            </div>
          </div>
        </div>

        <div className="relative z-10 mx-auto flex w-[88%] items-center justify-between py-3 lg:hidden">
          <a href="#top" aria-label="SwarSathi home" className="flex items-center text-black">
            <Wordmark />
          </a>

          <div className="flex items-center gap-3">
            <a href="/login" className={secondaryButtonClass}>
              Log In
            </a>

            <details className="relative">
              <summary
                aria-label="Toggle navigation menu"
                className="flex h-10 w-10 cursor-pointer list-none flex-col items-center justify-center gap-[3px] rounded-full focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sr-indigo-600 [&::-webkit-details-marker]:hidden"
              >
                <span className="h-[1.5px] w-[18px] bg-tx" />
                <span className="h-[1.5px] w-[18px] bg-tx" />
                <span className="h-[1.5px] w-[18px] bg-tx" />
              </summary>

              <div className="fixed left-0 right-0 top-[100px] w-full border-t border-solid border-st-secondary bg-white shadow-[0_24px_40px_rgba(17,17,17,0.06)]">
                <div className="mx-auto flex w-[88%] flex-col py-2">
                  {headerNav.map((item) => (
                    <a
                      key={item.label}
                      href={item.href}
                      className="border-b border-solid border-st-secondary py-3 font-matter text-[15px] text-tx last:border-b-0"
                    >
                      {item.label}
                    </a>
                  ))}
                  <a href="#contact" className={`${secondaryButtonClass} mb-4 mt-4 w-full`}>
                    Contact Us
                  </a>
                </div>
              </div>
            </details>
          </div>
        </div>
      </header>

      <div aria-hidden="true" className="h-[100px] lg:h-[104px]" />

      <main className="block w-full min-h-0 p-0 [place-items:normal]">
        <section className="relative flex flex-col gap-8 overflow-x-clip pt-36 md:h-fit md:gap-0 md:pt-40 2xl:min-h-[75vh] lg:max-h-height-mx min-h-screen">
          <div
            className="absolute left-0 top-0 z-10 h-28 w-full bg-gradient-to-b from-white to-transparent"
            aria-hidden="true"
          />
          <img
            src="/assets/pages/home/hero-gradient-1622-v1.webp"
            width="3244"
            height="1744"
            fetchPriority="high"
            decoding="async"
            alt=""
            className="pointer-events-none absolute left-1/2 top-[-150%] z-0 max-w-none -translate-x-1/2 scale-[0.6] md:-top-[110%] md:scale-x-90 md:scale-y-80"
            aria-hidden="true"
          />
          <div
            className="pointer-events-none absolute left-1/2 top-1/2 z-0 h-72 w-72 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(ellipse,#A5BBFC_0%,#D5E2FF_40%,transparent_70%)] opacity-30 blur-[80px] md:h-[400px] md:w-[600px] md:opacity-40 md:blur-[100px]"
            aria-hidden="true"
          />

          <div className="relative z-10 mx-auto flex w-[85%] max-w-width-mx flex-col items-center justify-center pb-[14vh] md:w-10/12 md:flex-1">
            <span className="text-tx opacity-80 [&>svg]:h-6 [&>svg]:w-auto md:[&>svg]:h-8">
              <Motif />
            </span>

            <div className="mt-5 flex w-fit flex-col items-center gap-1.5 md:mt-7 md:gap-2.5">
              <div
                className="h-px w-full bg-[radial-gradient(circle,#6a88e2_0%,transparent_100%)]"
                aria-hidden="true"
              />
              <p className="px-8 text-center font-matter text-sm leading-normal tracking-wide text-sr-indigo-900 md:text-base">
                AI calling for every business
              </p>
              <div
                className="h-px w-full bg-[radial-gradient(circle,#6a88e2_0%,transparent_100%)]"
                aria-hidden="true"
              />
            </div>

            <h1 className="mt-5 max-w-4xl text-center font-display text-[44px] leading-[1.05] tracking-tight text-tx md:mt-8 md:text-[64px]">
              AI Calling Agent{" "}
              <br />
              for Every Business
            </h1>

            <p className="m-0 mt-2.5 w-full text-center font-matter text-base leading-[1.75] text-tx-secondary md:mt-3.5 md:text-[20px]">
              Answer every lead, follow up automatically, and grow your business
              <br className="max-md:hidden" /> with AI voice calls in Hindi, English and Regional
              Languages.
            </p>

            <div className="mt-5 flex flex-wrap items-center justify-center gap-4 md:mt-8 md:gap-5">
              <a
                href="/login"
                className="group relative inline-flex min-h-[44px] items-center justify-center overflow-hidden whitespace-nowrap rounded-full bg-[linear-gradient(to_bottom,#3a3f5c_0%,#1e2033_100%)] px-6 py-3.5 font-matter text-base font-medium text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.4),inset_0_-2px_0_rgba(0,0,0,0.2)] transition-[background-color,box-shadow,color,transform] duration-350 ease-[cubic-bezier(0.2,0,0,1)] active:scale-[0.96] active:duration-150"
              >
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 rounded-full bg-[radial-gradient(circle_80px_at_50%_50%,rgba(255,255,255,0.16)_0%,transparent_100%)] opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                />
                <span className="relative z-10 flex items-center gap-2">Sign up</span>
              </a>
              <a
                href="#contact"
                className="group relative inline-flex min-h-[44px] items-center justify-center overflow-hidden whitespace-nowrap rounded-full bg-[linear-gradient(to_bottom,#ffffff_0%,#f0f1f5_100%)] px-6 py-3.5 font-matter text-base font-medium text-[#1e2033] shadow-[inset_0_0_0_1px_rgba(30,32,51,0.14)] transition-[background-color,box-shadow,color,transform] duration-350 ease-[cubic-bezier(0.2,0,0,1)] active:scale-[0.96] active:duration-150"
              >
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 rounded-full bg-[radial-gradient(circle_80px_at_50%_50%,rgba(30,32,51,0.08)_0%,transparent_100%)] opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                />
                <span className="relative z-10 flex items-center gap-2">Contact Us</span>
              </a>
            </div>
          </div>
        </section>

        <section className="pt-4" aria-label="Businesses that use SwarSathi">
          <div className="mx-auto flex w-[90%] max-w-[1200px] flex-col items-center gap-6">
            <span className="text-[10px] font-medium uppercase tracking-[0.22em] text-[#a8a8a8]">
              India builds with SwarSathi
            </span>
            <div className="flex flex-wrap items-center justify-center gap-[clamp(1.6rem,4vw,3.6rem)] pb-4">
              {businesses.map((business) => (
                <span
                  key={business.label}
                  className={`leading-none text-[#9b9b9b] opacity-90 transition-colors duration-200 hover:text-[#6f6f6f] ${business.className}`}
                >
                  {business.label}
                </span>
              ))}
            </div>
          </div>
        </section>

        <section className="scroll-mt-24 py-[clamp(5rem,9vw,8rem)]" id="features">
          <div className="mx-auto w-[90%] max-w-[1200px]">
            <div className="mx-auto mb-[clamp(2.8rem,5vw,4rem)] max-w-[46rem] text-center">
              <span className="text-[11px] font-medium uppercase tracking-[0.2em] text-[#9a9a9a]">
                What SwarSathi does
              </span>
              <h2 className="m-0 mt-3.5 font-display text-[clamp(2.5rem,4.8vw,4rem)] font-normal leading-[1.04] tracking-[-0.03em] text-[#0a0a0a]">
                One agent.
                <br />
                Every conversation.
              </h2>
            </div>
            <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
              {features.map((feature) => (
                <article
                  key={feature.title}
                  className="rounded-[20px] border border-solid border-[#ececec] bg-white p-[2.3rem] shadow-[0_20px_50px_rgba(17,17,17,0.05)]"
                >
                  <span className="mb-5 grid h-[52px] w-[52px] place-items-center rounded-[14px] bg-[#f5f5f5] text-[#0a0a0a]">
                    <Icon name={feature.icon} size={24} />
                  </span>
                  <h3 className="m-0 text-[1.15rem] font-semibold tracking-[-0.015em]">
                    {feature.title}
                  </h3>
                  <p className="m-0 mt-2.5 text-[0.95rem] leading-[1.65] text-[#6e6e6e]">
                    {feature.body}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="scroll-mt-24 py-[clamp(5rem,9vw,8rem)]" id="how">
          <div className="mx-auto w-[90%] max-w-[1200px]">
            <div className="mx-auto mb-[clamp(2.8rem,5vw,4rem)] max-w-[46rem] text-center">
              <span className="text-[11px] font-medium uppercase tracking-[0.2em] text-[#9a9a9a]">
                How it works
              </span>
              <h2 className="m-0 mt-3.5 font-display text-[clamp(2.5rem,4.8vw,4rem)] font-normal leading-[1.04] tracking-[-0.03em] text-[#0a0a0a]">
                From first ring
                <br />
                to booked follow-up
              </h2>
            </div>
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {steps.map((step) => (
                <article
                  key={step.n}
                  className="rounded-[18px] border border-solid border-[#ececec] bg-white p-[1.9rem_1.7rem] shadow-[0_16px_40px_rgba(17,17,17,0.04)]"
                >
                  <span className="font-display text-[1.7rem] leading-none text-[#c6c6c6]">
                    {step.n}
                  </span>
                  <h3 className="m-0 mt-3 text-base font-semibold tracking-[-0.01em]">
                    {step.title}
                  </h3>
                  <p className="m-0 mt-2 text-[0.89rem] leading-[1.6] text-[#6e6e6e]">{step.body}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="scroll-mt-24 py-[clamp(5rem,9vw,8rem)]" id="industries">
          <div className="mx-auto w-[90%] max-w-[1200px]">
            <div className="mx-auto mb-[clamp(2.8rem,5vw,4rem)] max-w-[46rem] text-center">
              <span className="text-[11px] font-medium uppercase tracking-[0.2em] text-[#9a9a9a]">
                Built for every business
              </span>
              <h2 className="m-0 mt-3.5 font-display text-[clamp(2.5rem,4.8vw,4rem)] font-normal leading-[1.04] tracking-[-0.03em] text-[#0a0a0a]">
                One platform.
                <br />
                Every kind of team.
              </h2>
              <p className="m-0 mx-auto mt-4 max-w-[35rem] text-base leading-[1.65] text-[#6e6e6e]">
                From real estate to clinics, coaching, salons, shops, and local services. If you
                talk to leads, SwarSathi can call them.
              </p>
            </div>
            <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
              {gradientCards.map((card) => (
                <article
                  key={card.title}
                  className={`relative flex min-h-[330px] flex-col items-center justify-center overflow-hidden rounded-[20px] p-[2.5rem_2rem] text-center text-white shadow-[0_26px_60px_rgba(17,17,17,0.09)] before:absolute before:inset-0 before:bg-[radial-gradient(70%_55%_at_50%_0%,rgba(255,255,255,0.38)_0%,rgba(255,255,255,0)_60%)] before:content-[''] before:pointer-events-none ${gradientTones[card.tone]}`}
                >
                  <span className="relative z-[1] text-white">
                    <Icon name={card.icon} size={46} strokeWidth={1.5} />
                  </span>
                  <h3 className="relative z-[1] m-0 mt-5 text-[1.35rem] font-semibold tracking-[-0.015em]">
                    {card.title}
                  </h3>
                  <p className="relative z-[1] m-0 mt-2 max-w-[16rem] text-[0.92rem] leading-[1.6] text-white/85">
                    {card.body}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section
          className="scroll-mt-24 py-[clamp(2rem,4vw,4rem)_0_clamp(5rem,9vw,8rem)]"
          id="contact"
        >
          <div className="mx-auto w-[90%] max-w-[1200px]">
            <div className="relative overflow-hidden rounded-[28px] bg-[linear-gradient(140deg,#05070f_0%,#0a1024_100%)] px-8 py-[clamp(3.5rem,7vw,6rem)] text-center text-white">
              <span
                className="absolute inset-0 bg-[radial-gradient(60%_90%_at_50%_125%,rgba(74,124,255,0.55)_0%,rgba(74,124,255,0)_70%),radial-gradient(45%_65%_at_82%_-10%,rgba(85,106,220,0.3)_0%,rgba(85,106,220,0)_70%)]"
                aria-hidden="true"
              />
              <span
                className="pointer-events-none absolute bottom-[-50%] left-1/2 h-[110%] w-[70%] -translate-x-1/2 bg-[radial-gradient(circle,rgba(64,120,255,0.45)_0%,rgba(64,120,255,0)_68%)] blur-[30px]"
                aria-hidden="true"
              />
              <h2 className="relative z-[1] m-0 font-display text-[clamp(2.5rem,4.8vw,4rem)] font-normal leading-[1.04] tracking-[-0.03em]">
                Ready to answer
                <br />
                every lead?
              </h2>
              <p className="relative z-[1] m-0 mx-auto mt-4 max-w-[34rem] text-base leading-[1.65] text-white/70">
                Book a free demo and watch SwarSathi call, qualify, and hand over a hot lead, live.
              </p>
              <div className="relative z-[1] mt-[2.2rem] flex flex-wrap justify-center gap-3">
                <a href="/login" className={ctaLightButtonClass}>
                  Sign up
                </a>
                <a href="#contact" className={ctaGhostButtonClass}>
                  Contact Us
                </a>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer
        id="footer"
        className="relative mx-auto flex w-screen flex-col items-center justify-between gap-12 overflow-hidden border-t border-solid border-st-secondary bg-gradient-to-b from-white to-sf-secondary pt-12 md:gap-24 md:pt-20"
      >
        <div className="relative z-10 mx-auto w-10/12 2xl:max-w-width-mx">
          <div className="flex flex-col items-start justify-between gap-8 md:flex-row md:gap-8 lg:gap-24">
            <div className="relative z-10 flex w-full shrink-0 flex-col gap-8 md:w-[182px] md:gap-10">
              <div className="flex flex-col gap-5 md:gap-4">
                <a href="#top" aria-label="SwarSathi home" className="w-fit">
                  <Wordmark />
                </a>
                <p className="m-0 w-fit whitespace-nowrap font-matter text-xs font-normal leading-none text-tx-tertiary">
                  AI calling for every business
                </p>
              </div>

              <div className="w-full border border-solid border-st p-3">
                <div className="flex w-full flex-col gap-5 font-matter text-xs font-normal leading-[1.5] text-tx-tertiary">
                  <p className="m-0">© 2026 SwarSathi. All rights reserved.</p>
                  <p className="m-0">Hindi, English, and regional languages</p>
                </div>
              </div>
            </div>

            <div className="flex w-full min-w-0 flex-col gap-12 md:flex-1">
              <div className="grid w-full grid-cols-2 gap-4 sm:grid-cols-3 md:flex md:justify-between">
                {footerColumns.map((column) => (
                  <div
                    key={column.title}
                    className="flex flex-col gap-6 border border-solid border-st-secondary p-6 md:min-w-0 md:border-none md:p-0"
                  >
                    <h3 className="m-0 font-matter-semi-mono text-xs font-normal uppercase leading-[18px] text-tx">
                      {column.title}
                    </h3>
                    <ul className="m-0 flex list-none flex-col gap-[10px] p-0 font-matter font-normal">
                      {column.links.map((link) => (
                        <li key={link}>
                          <a
                            href={column.href}
                            className="block text-base leading-6 text-tx-tertiary transition-colors duration-200 hover:text-sr-indigo-800"
                          >
                            {link}
                          </a>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div
          aria-hidden="true"
          className="relative -mb-2 mx-auto w-auto overflow-hidden text-center leading-[0.7] md:-mb-5 2xl:max-w-width-mx"
        >
          <span className="inline-block translate-y-[16%] whitespace-nowrap bg-[linear-gradient(112deg,#A8C5FF_0%,#B79CFF_28%,#FF9FC6_52%,#FF6B2C_76%,#63C98A_100%)] bg-clip-text font-matter text-[clamp(4rem,18vw,16.5rem)] font-semibold leading-[0.78] tracking-[-0.065em] text-transparent [-webkit-text-fill-color:transparent]">
            swarsathi
          </span>
        </div>
      </footer>
    </div>
  );
}
