import type { Metadata } from "next";
import { Instrument_Sans, Instrument_Serif } from "next/font/google";
import { Fragment } from "react";
import type { CSSProperties, ReactNode } from "react";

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

function Motif({ className }: { className?: string }) {
  return (
    <svg
      width="46"
      height="46"
      viewBox="0 0 48 48"
      fill="none"
      role="presentation"
      className={className}
    >
      <g stroke="#1f1f1f" strokeWidth="1.1">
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
      <circle cx="24" cy="24" r="1.9" fill="#1f1f1f" />
    </svg>
  );
}

type TechIconName =
  | "next"
  | "typescript"
  | "supabase"
  | "tailwind"
  | "grok"
  | "vercel"
  | "node";

const techStack: { label: string; icon: TechIconName }[] = [
  { label: "Next.js", icon: "next" },
  { label: "TypeScript", icon: "typescript" },
  { label: "Supabase", icon: "supabase" },
  { label: "Tailwind CSS", icon: "tailwind" },
  { label: "Grok", icon: "grok" },
  { label: "Vercel", icon: "vercel" },
  { label: "Node.js", icon: "node" },
];

function TechIcon({ name }: { name: TechIconName }) {
  return (
    <svg
      width="18"
      height="18"
      viewBox="0 0 18 18"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className="shrink-0"
    >
      {name === "next" && (
        <>
          <circle cx="9" cy="9" r="7.2" />
          <path d="M6.1 12.4V5.6l6 7.4" />
          <path d="M11.7 5.7v5.2" />
        </>
      )}
      {name === "typescript" && (
        <>
          <rect x="2" y="2" width="14" height="14" rx="3" />
          <path d="M5.1 6.6h5.4M7.8 6.6v5.4" />
          <path d="M12.1 11.8c.3.4.8.6 1.3.6.7 0 1.2-.4 1.2-1 0-1.4-2.4-.8-2.4-2.1 0-.6.5-1 1.2-1 .5 0 .9.2 1.2.5" />
        </>
      )}
      {name === "supabase" && <path d="M9.5 1.6 2.6 10.1h5.1v6.3l7-8.6H9.6z" />}
      {name === "tailwind" && (
        <>
          <path d="M2.4 8.3c1.2-2 2.8-3 4.7-3 2.7 0 3.2 2.4 4.8 2.4 1 0 1.9-.6 2.7-1.8" />
          <path d="M2.4 12.3c1.2-2 2.8-3 4.7-3 2.7 0 3.2 2.4 4.8 2.4 1 0 1.9-.6 2.7-1.8" />
        </>
      )}
      {name === "grok" && (
        <>
          <circle cx="9" cy="9" r="7.2" />
          <path d="m6.2 6.2 5.6 5.6M11.8 6.2l-5.6 5.6" />
        </>
      )}
      {name === "vercel" && <path d="M9 2.6 16 15.2H2z" fill="currentColor" stroke="none" />}
      {name === "node" && (
        <>
          <path d="M9 1.9 15.6 5.5v7L9 16.1 2.4 12.5v-7z" />
          <path d="M9 6.1v5.8" />
        </>
      )}
    </svg>
  );
}

function LogoCarousel() {
  return (
    <div
      className="logo-carousel-container w-full mx-auto"
      role="region"
      aria-label="Our technology stack"
    >
      <div
        className="logo-carousel-track"
        style={{
          overflowX: "clip",
          overflowY: "visible",
          width: "100%",
          position: "relative",
          height: "45px",
          WebkitMaskImage:
            "linear-gradient(to right, transparent 0%, #000 8%, #000 92%, transparent 100%)",
          maskImage:
            "linear-gradient(to right, transparent 0%, #000 8%, #000 92%, transparent 100%)",
        }}
      >
        <div
          className="logo-carousel-inner"
          style={{
            display: "flex",
            alignItems: "center",
            width: "max-content",
            height: "45px",
          }}
        >
          {[0, 1].map((copy) => (
            <div
              key={copy}
              className="logo-carousel-group"
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-around",
                minWidth: "100vw",
                height: "45px",
                flexShrink: 0,
              }}
            >
              {techStack.map((tech) => (
                <span
                  key={tech.label}
                  className="logo-item flex items-center justify-center gap-2.5 leading-none text-[#9b9b9b] opacity-90"
                  style={{
                    margin: "0 24px",
                    flexShrink: 0,
                    width: "150px",
                    height: "40px",
                    padding: "0 12px",
                    boxSizing: "border-box",
                  }}
                >
                  <TechIcon name={tech.icon} />
                  <span className="font-matter text-[15px] font-medium tracking-[-0.01em] whitespace-nowrap">
                    {tech.label}
                  </span>
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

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
  { label: "Products", href: "#features", panelLabel: "What SwarSathi does" },
  { label: "Developers", href: "#how", panelLabel: "How it works" },
  { label: "Resources", href: "#industries", panelLabel: "Built for every business" },
  { label: "Company", href: "#contact", panelLabel: "Contact" },
];

const navLinkClass =
  "flex items-center cursor-pointer appearance-none border-0 bg-transparent px-4 min-h-10 rounded-full focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sr-indigo-600";

const navLabelClass =
  "font-matter text-[15px] leading-[normal] whitespace-nowrap transition-colors duration-200 ease-out text-tx";

const primaryButtonClass =
  "group relative inline-flex items-center justify-center cursor-pointer font-matter rounded-full max-w-full whitespace-normal sm:whitespace-nowrap touch-manipulation disabled:opacity-40 disabled:pointer-events-none active:scale-[0.96] active:duration-150 overflow-hidden shadow-[inset_0_1px_0_rgba(255,255,255,0.4),inset_0_-2px_0_rgba(0,0,0,0.2)] transition-[background-color,box-shadow,color,transform] duration-350 ease-[cubic-bezier(0.2,0,0,1)] font-medium min-h-[40px] text-white bg-sr-slate px-5 py-2 text-[15px] text-nowrap";

const secondaryButtonClass =
  "group relative inline-flex items-center justify-center cursor-pointer font-matter rounded-full max-w-full whitespace-normal sm:whitespace-nowrap touch-manipulation disabled:opacity-40 disabled:pointer-events-none active:scale-[0.96] active:duration-150 overflow-hidden bg-sf-secondary text-tx hover:bg-white shadow-[inset_0_2px_0_rgba(200,200,200,0.1),inset_0_-1px_0_rgba(0,0,0,0.05)] transition-[background-color,box-shadow,color,transform] duration-350 ease-[cubic-bezier(0.2,0,0,1)] font-medium min-h-[40px] px-5 py-2 text-[15px] text-nowrap";

const ctaButtonClass =
  "inline-flex h-[46px] items-center justify-center gap-[0.45rem] whitespace-nowrap rounded-full border border-transparent px-[1.4rem] font-matter text-sm font-medium tracking-[-0.01em] transition-[background-color,border-color,color,transform] duration-200 active:scale-[0.97]";

const ctaLightButtonClass = `${ctaButtonClass} bg-white text-[#0a0a0a] hover:bg-[#f1f1f1]`;

const ctaGhostButtonClass = `${ctaButtonClass} border-white/30 bg-transparent text-white hover:border-white/60 hover:bg-white/[0.08]`;

function Wordmark({
  className = "h-7",
  transparent = false,
}: {
  className?: string;
  transparent?: boolean;
}) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 680 140"
      className={`block w-auto shrink-0 ${className}`}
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
      {!transparent && <rect width="100%" height="100%" fill="#ffffff" />}
      <text x="50%" y="98" textAnchor="middle" className="wordmark">
        swarsathi
      </text>
    </svg>
  );
}

const tickerStarPaths = [
  "M5.44591 9.26754C4.39059 10.3229 2.67959 10.3229 1.62427 9.26754L0.202621 7.8459C-0.0675402 7.57574 -0.0675402 7.13772 0.202621 6.86756L1.62427 5.44591C2.67959 4.39059 4.39059 4.39059 5.44591 5.44591L7.35673 7.35673L5.44591 9.26754Z",
  "M5.44591 13.0892C4.39059 12.0339 4.39059 10.3229 5.44591 9.26754L7.35673 7.35673L9.26754 9.26754C10.3229 10.3229 10.3229 12.0339 9.26754 13.0892L7.35673 15L5.44591 13.0892Z",
  "M5.44591 5.44591C4.39059 4.39059 4.39059 2.67959 5.44591 1.62427L6.86756 0.202621C7.13772 -0.0675402 7.57573 -0.0675402 7.84589 0.202621L9.26754 1.62427C10.3229 2.67959 10.3229 4.39059 9.26754 5.44591L7.35673 7.35673L5.44591 5.44591Z",
  "M13.0892 9.26754C12.0339 10.3229 10.3229 10.3229 9.26754 9.26754L7.35673 7.35673L9.26754 5.44591C10.3229 4.39059 12.0339 4.39059 13.0892 5.44591L15 7.35672L13.0892 9.26754Z",
];

function TickerStar({
  opacity,
  scale,
  className = "shrink-0",
}: {
  opacity?: number;
  scale?: number;
  className?: string;
}) {
  return (
    <svg
      aria-hidden="true"
      className={className}
      width="15"
      height="15"
      viewBox="0 0 15 15"
      fill="none"
      style={{
        opacity,
        transform: scale !== undefined ? `scale(${scale})` : undefined,
      }}
    >
      {tickerStarPaths.map((d) => (
        <path key={d} d={d} fill="#4250d5" />
      ))}
    </svg>
  );
}

function TickerText({
  mobile,
  children,
}: {
  mobile?: boolean;
  children?: ReactNode;
}) {
  return (
    <a
      href="#features"
      className={
        mobile
          ? "flex items-center gap-1.5 ml-3"
          : "flex items-center gap-3 font-matter font-medium text-tx hover:text-tx-secondary text-[14px] tracking-wide transition-colors"
      }
    >
      <span
        className={
          mobile
            ? "font-matter font-medium text-[14px] tracking-wide whitespace-nowrap text-tx"
            : "whitespace-nowrap"
        }
      >
        SwarSathi — Answer Every Lead, Even When You&apos;re Busy
      </span>
      {children}
    </a>
  );
}

export default function LandingPage() {
  return (
    <div
      className={`${bodyFont.variable} ${displayFont.variable} min-h-screen w-full overflow-x-clip bg-white font-matter text-base leading-normal text-tx antialiased [&_a]:no-underline [&_svg]:block`}
      id="top"
    >
      <style>{`
        :root{color-scheme:light;background:transparent}
        :focus-visible{outline-color:#101010}
        p{margin:0}
        @font-face{font-family:"Season Mix";src:url("/fonts/season-mix.woff2") format("woff2");font-display:swap;font-weight:300 900;font-style:normal}
        .font-season{font-family:"Season Mix",Arial,sans-serif}
        @keyframes ticker-marquee{0%{transform:translate(0)}to{transform:translate(-50%)}}
        .animate-ticker-marquee{animation:20s linear infinite ticker-marquee}
        [data-header-bg]{opacity:0;background-color:rgba(255,255,255,0.9);-webkit-backdrop-filter:blur(12px);backdrop-filter:blur(12px);box-shadow:0 10px 30px rgba(17,17,17,0.08);transition:opacity 300ms cubic-bezier(0.2,0,0,1),background-color 300ms ease,box-shadow 300ms ease,backdrop-filter 300ms ease}
        [data-header-bg].is-solid{opacity:1}
        [data-nav-panel]{display:none}
        [data-nav-panel].is-open{display:block}
        [data-mobile-panel]{display:none}
        [data-mobile-panel].is-open{display:block}
        [data-btn-glow]{--gx:50%;--gy:50%}
        @keyframes logo-scroll{from{transform:translateX(0)}to{transform:translateX(-50%)}}
        [data-footer-wordmark] .wm-text{background-size:200% 100%;background-repeat:no-repeat}
        [data-footer-wordmark].is-playing .wm-text{animation:wm-gradient 8s ease-in-out infinite}
        @keyframes wm-gradient{0%{background-position:0% 50%}50%{background-position:100% 50%}100%{background-position:0% 50%}}
        @media (prefers-reduced-motion:reduce){
          .animate-ticker-marquee{animation:none}
          [data-footer-wordmark] .wm-text{animation:none}
          [data-header-bg]{transition:none}
        }
      `}</style>

      <header className="fixed left-0 right-0 top-0 z-10000 w-full">
        <div className="relative z-10">
          <div
            data-site-ticker="true"
            className="relative flex shrink-0 justify-center items-center border-st-secondary border-b h-9 overflow-hidden"
            style={{
              background: "linear-gradient(180deg, #ffffff 0%, #fafcff 100%)",
              boxShadow:
                "inset 0 1px 0 rgb(255 255 255 / 0.9), inset 0 -1px 4px rgba(129,160,233,0.45)",
            }}
          >
            <div className="relative z-10 hidden lg:flex justify-center items-center w-full h-full px-6">
              <div className="flex items-center gap-3.5 shrink-0">
                <span
                  aria-hidden="true"
                  className="flex items-center gap-3 shrink-0 pointer-events-none mr-3"
                >
                  <TickerStar opacity={0.15} scale={0.5} />
                  <TickerStar opacity={0.35} scale={0.7} />
                  <TickerStar opacity={0.6} scale={0.9} />
                </span>
                <TickerText />
                <span
                  aria-hidden="true"
                  className="flex items-center gap-3 shrink-0 pointer-events-none ml-3"
                >
                  <TickerStar opacity={0.6} scale={0.9} />
                  <TickerStar opacity={0.35} scale={0.7} />
                  <TickerStar opacity={0.15} scale={0.5} />
                </span>
              </div>
            </div>

            <div className="relative z-10 flex lg:hidden items-center w-full">
              <div className="animate-ticker-marquee flex items-center min-w-max pr-4">
                {[0, 1].map((copy) => (
                  <Fragment key={copy}>
                    <TickerStar
                      className={copy > 0 ? "shrink-0 ml-4 scale-75" : "shrink-0 scale-75"}
                    />
                    <TickerText mobile>
                      <TickerStar className="shrink-0 ml-3 scale-75" />
                    </TickerText>
                  </Fragment>
                ))}
              </div>
            </div>
          </div>

          <div className="relative z-20 hidden lg:block w-full">
            <div data-header-bg className="absolute inset-0" aria-hidden="true">
              <div className="absolute inset-x-0 bottom-0 h-px bg-st-secondary" />
            </div>
            <div className="relative flex justify-between items-center mx-auto w-10/12 2xl:max-w-width-mx py-3.5">
              <a
                href="#top"
                aria-label="SwarSathi home"
                className="flex flex-1 items-center"
              >
                <Wordmark transparent />
              </a>

              <nav aria-label="Primary" className="flex items-center gap-0 shrink-0">
                {headerNav.map((item) => (
                  <div key={item.label} className="relative">
                    <button
                      type="button"
                      aria-haspopup="true"
                      aria-expanded="false"
                      aria-label={`${item.label} menu`}
                      className={navLinkClass}
                      data-nav-trigger
                    >
                      <span className={navLabelClass}>{item.label}</span>
                    </button>
                    <div
                      data-nav-panel
                      className="absolute left-0 top-full z-50 min-w-[220px] rounded-2xl border border-st-secondary bg-white p-2 shadow-[0_24px_40px_rgba(17,17,17,0.06)]"
                    >
                      <a
                        href={item.href}
                        className="block rounded-lg px-3 py-2 font-matter text-[15px] text-tx transition-colors duration-200 hover:bg-sf-secondary"
                      >
                        {item.panelLabel}
                      </a>
                    </div>
                  </div>
                ))}
              </nav>

              <div className="flex flex-1 items-center justify-end gap-2">
                <a href="/login" className={primaryButtonClass}>
                  <span
                    aria-hidden="true"
                    data-btn-glow
                    className="pointer-events-none absolute inset-0 rounded-full opacity-0 transition-opacity duration-300 ease-[cubic-bezier(0.2,0,0,1)] group-hover:opacity-100 bg-[radial-gradient(circle_80px_at_var(--gx)_var(--gy),rgba(255,255,255,0.16)_0%,transparent_100%)]"
                  />
                  <span className="relative z-10 flex items-center gap-2">
                    Go to Dashboard
                  </span>
                </a>
                <a href="#contact" className={secondaryButtonClass}>
                  Contact Us
                </a>
              </div>
            </div>
          </div>

          <div className="lg:hidden relative z-10">
            <div className="relative z-20">
              <div data-header-bg className="absolute inset-0" aria-hidden="true">
                <div className="absolute inset-x-[6%] bottom-0 h-px bg-st-secondary" />
              </div>
              <div className="relative flex justify-between items-center mx-auto w-[88%] py-3">
                <a href="#top" aria-label="SwarSathi home" className="flex items-center">
                  <Wordmark transparent />
                </a>

                <div className="flex items-center gap-3">
                  <a href="/login" className={secondaryButtonClass}>
                    Go to Dashboard
                  </a>

                  <div className="relative">
                    <button
                      type="button"
                      aria-label="Toggle menu"
                      aria-expanded="false"
                      data-mobile-trigger
                      className="flex flex-col justify-center items-center space-y-[3px] focus:outline-none appearance-none border-0 bg-transparent min-w-10 min-h-10 w-7 h-7"
                    >
                      <span className="w-[18px] h-[1.5px] transition-[transform,opacity,background-color] duration-300 ease-out origin-center bg-tx " />
                      <span className="w-[18px] h-[1.5px] transition-[transform,opacity,background-color] duration-300 ease-out bg-tx " />
                      <span className="w-[18px] h-[1.5px] transition-[transform,opacity,background-color] duration-300 ease-out origin-center bg-tx " />
                    </button>

                    <div
                      data-mobile-panel
                      className="fixed left-0 right-0 top-[100px] w-full border-t border-solid border-st-secondary bg-white shadow-[0_24px_40px_rgba(17,17,17,0.06)]"
                    >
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
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </header>

      <main className="block w-full min-h-0 p-0 [place-items:normal]">
        <section className="relative flex flex-col gap-8 md:gap-0 pt-36 md:pt-40 md:h-fit min-h-screen 2xl:min-h-[75vh] lg:max-h-height-mx overflow-x-clip">
          <div
            className="top-0 left-0 z-10 absolute bg-gradient-to-b from-white to-transparent w-full h-28"
            aria-hidden="true"
          />
          <img
            src="/assets/pages/home/hero-gradient-1622-v1.webp"
            {...({
              srcset:
                "/assets/pages/home/hero-gradient-811-v1.webp 811w, /assets/pages/home/hero-gradient-1622-v1.webp 1622w",
              fetchpriority: "high",
            } as Record<string, string>)}
            sizes="(max-width: 767px) 811px, 1622px"
            width="3244"
            height="1744"
            decoding="async"
            alt=""
            className="top-[-150%] md:-top-[110%] left-1/2 z-0 absolute max-w-none scale-[0.6] md:scale-x-90 md:scale-y-[0.8] -translate-x-1/2 pointer-events-none"
            aria-hidden="true"
          />

          <div className="z-10 relative flex flex-col md:flex-1 justify-center items-center mx-auto pb-[14vh] w-[85%] md:w-10/12 max-w-width-mx">
            <div
              className="top-1/2 left-1/2 -z-10 absolute opacity-30 md:opacity-40 blur-[80px] md:blur-[100px] w-72 md:w-[600px] h-72 md:h-[400px] -translate-x-1/2 -translate-y-1/2 pointer-events-none"
              style={{
                background:
                  "radial-gradient(ellipse, #A5BBFC 0%, #D5E2FF 40%, transparent 70%)",
              }}
              aria-hidden="true"
            />
            <Motif className="w-auto h-6 md:h-8 object-cover" />

            <div className="flex flex-col items-center gap-1.5 md:gap-2.5 mt-5 md:mt-7 w-fit">
              <div
                className="w-full h-px"
                style={{
                  background: "radial-gradient(circle, #6a88e2 0%, transparent 100%)",
                }}
                aria-hidden="true"
              />
              <p className="px-8 font-matter text-white text-sm md:text-base text-center leading-normal tracking-wide">
                AI Calling Agent for Every Indian Business
              </p>
              <div
                className="w-full h-px"
                style={{
                  background: "radial-gradient(circle, #6a88e2 0%, transparent 100%)",
                }}
                aria-hidden="true"
              />
            </div>

            <h1 className="mt-5 md:mt-8 max-w-4xl font-season font-[425] text-[44px] text-tx md:text-[64px] text-center leading-[1.05] tracking-tight">
              AI Calling Agent for Every Business
            </h1>

            <p className="mt-2.5 md:mt-3.5 w-full font-matter text-tx-secondary md:text-[20px] text-base text-center leading-[1.75]">
              Answer every lead, follow up automatically, and grow your business
              <br className="max-md:hidden" /> with AI voice calls in Hindi, English and Regional
              Languages.
            </p>

            <div className="flex flex-wrap justify-center items-center gap-4 md:gap-5 mt-5 md:mt-8">
              <a href="/login" aria-label="Sign up for SwarSathi" className="group relative inline-flex items-center justify-center cursor-pointer font-season font-medium overflow-hidden rounded-full touch-manipulation disabled:opacity-40 disabled:pointer-events-none min-h-[44px] text-white active:scale-[0.97] active:duration-150 transition-all duration-350 ease-[cubic-bezier(0.2,0,0,1)] px-6 py-3 text-base px-6 py-3.5" style={{ background: "linear-gradient(to bottom, #3a3f5c 0%, #1e2033 100%)" }}>
                <span
                  aria-hidden="true"
                  data-btn-glow
                  className="absolute inset-0 rounded-full pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-300 ease-[cubic-bezier(0.2,0,0,1)]"
                  style={
                    {
                      "--gx": "50%",
                      "--gy": "50%",
                      background:
                        "radial-gradient(circle 80px at var(--gx) var(--gy), rgba(255,255,255,0.16) 0%, transparent 100%)",
                    } as CSSProperties
                  }
                />
                <span className="relative z-10 flex items-center gap-2">Sign up</span>
              </a>
              <a href="#contact" aria-label="Contact SwarSathi" className="group relative inline-flex items-center justify-center cursor-pointer font-season font-medium rounded-full touch-manipulation disabled:opacity-40 disabled:pointer-events-none overflow-hidden min-h-[44px] text-[#1e2033] active:scale-[0.97] active:duration-150 transition-all duration-350 ease-[cubic-bezier(0.2,0,0,1)] px-6 py-3 text-base px-6 py-3.5" style={{ background: "linear-gradient(to bottom, #ffffff 0%, #f0f1f5 100%)", boxShadow: "inset 0 0 0 1px rgba(30,32,51,0.14)" }}>
                <span className="relative z-10 flex items-center gap-2">Contact Us</span>
              </a>
            </div>
          </div>

          <div className="z-10 relative flex flex-col items-center gap-5 md:gap-8 md:pb-12 w-full shrink-0">
            <p className="font-matter font-medium text-tx-tertiary text-xs uppercase tracking-[2px]">
              SWARSATHI BUILDS WITH TECH
            </p>
            <LogoCarousel />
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
              <div className="grid w-full min-w-0 grid-cols-2 gap-4 sm:grid-cols-3 md:flex md:justify-between">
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
          data-footer-wordmark
          className="relative -mt-24 -mb-2 mx-auto w-auto overflow-hidden text-center leading-[0.7] md:-mt-0 md:-mb-5 2xl:max-w-width-mx"
        >
          <span className="wm-text inline-block translate-y-[16%] whitespace-nowrap bg-[linear-gradient(112deg,#A8C5FF_0%,#B79CFF_28%,#FF9FC6_52%,#FF6B2C_76%,#63C98A_100%)] bg-clip-text font-matter text-[clamp(4rem,18vw,16.5rem)] font-semibold leading-[0.78] tracking-[-0.065em] text-transparent [-webkit-text-fill-color:transparent]">
            swarsathi
          </span>
        </div>
      </footer>

      <script
        dangerouslySetInnerHTML={{
          __html: `(function(){
function init(){
  var bgs=document.querySelectorAll('[data-header-bg]');
  var solid=false;
  function sync(){for(var i=0;i<bgs.length;i++)bgs[i].classList.toggle('is-solid',solid);}
  function onScroll(){var s=window.scrollY>10;if(s===solid)return;solid=s;sync();}
  window.addEventListener('scroll',onScroll,{passive:true});
  onScroll();

  var triggers=document.querySelectorAll('[data-nav-trigger]');
  function closeAll(){
    for(var i=0;i<triggers.length;i++){
      triggers[i].setAttribute('aria-expanded','false');
      var p=triggers[i].nextElementSibling;
      if(p)p.classList.remove('is-open');
    }
  }
  for(var i=0;i<triggers.length;i++){
    (function(btn){
      btn.addEventListener('click',function(e){
        e.stopPropagation();
        var open=btn.getAttribute('aria-expanded')==='true';
        closeAll();
        if(!open){
          btn.setAttribute('aria-expanded','true');
          var p=btn.nextElementSibling;
          if(p)p.classList.add('is-open');
        }
      });
    })(triggers[i]);
  }
  document.addEventListener('click',closeAll);
  document.addEventListener('keydown',function(e){if(e.key==='Escape')closeAll();});

  var mBtn=document.querySelector('[data-mobile-trigger]');
  var mPanel=document.querySelector('[data-mobile-panel]');
  if(mBtn&&mPanel){
    mBtn.addEventListener('click',function(e){
      e.stopPropagation();
      var open=mBtn.getAttribute('aria-expanded')==='true';
      mBtn.setAttribute('aria-expanded',open?'false':'true');
      mPanel.classList.toggle('is-open',!open);
    });
    mPanel.addEventListener('click',function(e){e.stopPropagation();});
    document.addEventListener('click',function(){
      mBtn.setAttribute('aria-expanded','false');
      mPanel.classList.remove('is-open');
    });
  }

  var wm=document.querySelector('[data-footer-wordmark]');
  if(wm){
    if('IntersectionObserver' in window){
      new IntersectionObserver(function(es){
        for(var i=0;i<es.length;i++)wm.classList.toggle('is-playing',es[i].isIntersecting);
      },{threshold:0.2}).observe(wm);
    }else{wm.classList.add('is-playing');}
  }

  var glows=document.querySelectorAll('[data-btn-glow]');
  for(var g=0;g<glows.length;g++){
    (function(el){
      var host=el.parentElement;
      if(!host)return;
      host.addEventListener('mousemove',function(ev){
        var r=host.getBoundingClientRect();
        el.style.setProperty('--gx',((ev.clientX-r.left)/r.width*100).toFixed(1)+'%');
        el.style.setProperty('--gy',((ev.clientY-r.top)/r.height*100).toFixed(1)+'%');
      });
      host.addEventListener('mouseleave',function(){
        el.style.setProperty('--gx','50%');
        el.style.setProperty('--gy','50%');
      });
    })(glows[g]);
  }

  var tracks=document.querySelectorAll('.logo-carousel-inner');
  var reduce=window.matchMedia&&window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  for(var t=0;t<tracks.length;t++){
    if(!reduce)tracks[t].style.animation='logo-scroll 25s linear infinite';
  }
}
if(document.readyState==='loading'){document.addEventListener('DOMContentLoaded',init);}else{init();}
})();`,
        }}
      />
    </div>
  );
}
