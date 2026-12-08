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

function GreenStar({ id }: { id: string }) {
  return (
    <svg
      className="shrink-0 scale-[0.7] md:mt-1 md:scale-90"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
    >
      <defs>
        <linearGradient
          id={id}
          x1="12"
          y1="23.9999"
          x2="12"
          y2="-3.67886"
          gradientUnits="userSpaceOnUse"
        >
          <stop stopColor="#E3F1D8" />
          <stop offset="0.33" stopColor="#C8E4B0" />
          <stop offset="0.66" stopColor="#83C040" />
          <stop offset="1" stopColor="#496D21" />
        </linearGradient>
      </defs>
      <path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M12.0035 0C13.927 1.92336 14.7378 4.55104 14.4269 7.06239C15.3696 6.39209 16.5224 5.99794 17.7672 5.99791H17.9981C17.998 7.2792 17.5948 8.4699 16.9085 9.4474C19.3436 9.12122 21.8977 9.89379 23.7691 11.7651L24 11.996C22.0413 13.9546 19.3522 14.7596 16.7993 14.4011C17.5521 15.4058 17.9984 16.6535 17.9983 18.0015C16.6523 18.0015 15.4063 17.5566 14.4024 16.8059C14.7587 19.3568 13.9535 22.0429 11.9964 23.9999C10.0408 22.0444 9.23528 19.3609 9.58954 16.8117C8.58701 17.5588 7.34402 18.0014 6.00159 18.0014V17.7706C6.00162 16.5237 6.39701 15.3691 7.06934 14.4255C4.55586 14.7387 1.92515 13.9283 0 12.0032L0.230859 11.7723C2.10358 9.89968 4.65997 9.12739 7.09662 9.45536C6.407 8.47643 6.00174 7.28284 6.00176 5.99816C7.3476 5.99814 8.5935 6.44286 9.59732 7.19339C9.24126 4.64272 10.0466 1.95683 12.0035 0ZM11.9994 11.9889C11.9969 11.9927 11.9934 11.9958 11.9891 11.9977C11.9893 11.999 11.9895 12.0004 11.9895 12.0018C11.9938 12.0037 11.9974 12.0069 11.9998 12.0109H12.0004C12.0029 12.007 12.0065 12.0038 12.0108 12.0019C12.0105 12.0005 12.0105 11.9991 12.0104 11.9977C12.0061 11.9958 12.0025 11.9927 12 11.9889H11.9994Z"
        fill={`url(#${id})`}
      />
    </svg>
  );
}

const coworkGlow =
  "radial-gradient(70% 90% at 0% 100%, #e6651b 0%, rgba(239,171,197,0.85) 40%, rgba(0,0,0,0) 78%), radial-gradient(100% 65% at 60% 100%, #efabc5 0%, rgba(252,234,240,0.8) 50%, rgba(0,0,0,0) 85%), linear-gradient(to top, #fceaf0 0%, rgba(0,0,0,0) 75%)";

function CoworkCard({
  n,
  title,
  text,
  active = false,
  children,
}: {
  n: string;
  title: string;
  text: string;
  active?: boolean;
  children: ReactNode;
}) {
  return (
    <article
      data-cw-col
      data-active={active ? "true" : undefined}
      tabIndex={0}
      aria-expanded={active}
      aria-label={`${n} ${title}`}
    >
      <div className="cw-rail absolute inset-x-0 inset-y-6 flex-col items-center justify-between">
        <span className="m-0 font-matter text-xs font-[425] text-tx-tertiary">{n}</span>
        <div className="flex flex-col items-center gap-3">
          <span className="cw-rail-label font-matter text-base font-[425] text-tx">
            {title}
          </span>
          <svg
            width="18"
            height="18"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinecap="round"
            className="text-tx-tertiary"
            aria-hidden="true"
          >
            <path d="M12 5v14M5 12h14" />
          </svg>
        </div>
      </div>
      <div className="cw-body relative flex-col gap-2 p-6 md:min-h-[492px] md:p-7">
        <div
          className="pointer-events-none absolute inset-0"
          style={{ background: coworkGlow }}
          aria-hidden="true"
        />
        <div className="relative z-10 flex h-full flex-col">
          <p className="m-0 font-matter text-xs font-[425] text-tx-tertiary">{n}</p>
          <h3 className="m-0 mt-1 font-matter text-[24px] font-[425] leading-tight text-tx md:text-[26px]">
            {title}
          </h3>
          <p className="m-0 mt-2 max-w-[26rem] font-matter text-base font-[425] leading-relaxed text-tx-tertiary md:text-[18px]">
            {text}
          </p>
          <div className="mt-auto pt-6">{children}</div>
        </div>
      </div>
    </article>
  );
}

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
        [data-demo-panel]{display:none}
        [data-demo-panel].is-active{display:block}
        [data-demo-mobile-menu]{display:none}
        [data-demo-mobile-menu].is-open{display:block}
        @keyframes demo-orb{0%,100%{transform:scale(1)}50%{transform:scale(1.035)}}
        .demo-orb{animation:demo-orb 4s ease-in-out infinite}
        .demo-scrollbar::-webkit-scrollbar{display:none}
        .demo-scrollbar{-ms-overflow-style:none;scrollbar-width:none}
        [data-stack] .stack-row{border:0 !important;border-bottom:1px solid #e6e6e6 !important;transition:color 200ms cubic-bezier(0.2,0,0,1),border-color 200ms cubic-bezier(0.2,0,0,1)}
        [data-stack] .stack-row:last-child{border-bottom:0 !important}
        [data-stack] .stack-row:hover{color:#1f1f1f;border-bottom-color:rgba(102,102,102,0.5) !important}
        [data-stack] .stack-row:hover .stack-row-icon{color:#1f1f1f}
        .stack-row-icon{transition:color 200ms cubic-bezier(0.2,0,0,1)}
        [data-cw-row]{display:flex;width:100%;align-items:stretch;overflow:hidden}
        [data-cw-col]{position:relative;flex:1 1 0%;min-width:0;border:1px solid #e6e6e6;border-radius:16px;background:#fff;overflow:hidden;cursor:pointer;transition:flex-grow 500ms cubic-bezier(0.2,0,0,1)}
        [data-cw-col][data-active]{flex-grow:10;cursor:default}
        [data-cw-col]:has(~[data-cw-col][data-active]){border-radius:16px 0 0 16px;border-right:0}
        [data-cw-col][data-active]~[data-cw-col]{border-radius:0 16px 16px 0;border-left:0}
        [data-cw-col] .cw-rail{display:flex}
        [data-cw-col] .cw-body{display:none}
        [data-cw-col][data-active] .cw-rail{display:none}
        [data-cw-col][data-active] .cw-body{display:flex}
        .cw-rail-label{writing-mode:vertical-rl}
        @media (max-width:767px){
          [data-cw-row]{overflow-x:auto;overflow-y:hidden;gap:12px;scroll-snap-type:x mandatory}
          [data-cw-col],[data-cw-col][data-active]{flex:0 0 82vw}
          [data-cw-col],[data-cw-col]:has(~[data-cw-col][data-active]),[data-cw-col][data-active]~[data-cw-col]{border-radius:16px;border:1px solid #e6e6e6;scroll-snap-align:start}
          [data-cw-col] .cw-rail{display:none}
          [data-cw-col] .cw-body{display:flex}
        }
        @media (prefers-reduced-motion:reduce){
          [data-cw-col]{transition:none}
        }
        [data-footer-wordmark] .wm-text{background-size:200% 100%;background-repeat:no-repeat}
        [data-footer-wordmark].is-playing .wm-text{animation:wm-gradient 8s ease-in-out infinite}
        @keyframes wm-gradient{0%{background-position:0% 50%}50%{background-position:100% 50%}100%{background-position:0% 50%}}
        @media (prefers-reduced-motion:reduce){
          .animate-ticker-marquee{animation:none}
          [data-footer-wordmark] .wm-text{animation:none}
          [data-header-bg]{transition:none}
          .demo-orb{animation:none}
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

        <section
          className="relative scroll-mt-24 overflow-x-clip py-[clamp(3.5rem,7vw,6rem)]"
          id="demo"
        >
          <div
            className="pointer-events-none absolute -left-[10vw] -right-[10vw] bottom-[40%] z-0 hidden h-1/5 blur-[80px] md:bottom-[28%] md:block md:h-2/5"
            style={{
              background:
                "linear-gradient(#c7d2fe 0%, #a5b4fc 30%, #818cf8 50%, #a5b4fc 70%, #c7d2fe 100%)",
              transform: "scaleY(1.2)",
            }}
            aria-hidden="true"
          />
          <div className="relative z-10 mx-auto flex w-[92%] max-w-[1200px] flex-col items-center gap-8 md:gap-10">
            <h2 className="m-0 max-w-[22ch] text-center font-season font-[425] text-[28px] leading-[1.2] tracking-[-0.02em] text-[#0a0a0a] md:text-[36px]">
              Businesses Grow With SwarSathi
            </h2>

            <div
              className="relative w-full rounded-2xl border border-solid border-white/20 bg-gradient-to-b from-black/15 to-black/5 p-1.5 backdrop-blur-xl md:rounded-3xl"
              style={{ outline: "1px solid rgba(255,255,255,0.1)" }}
            >
                <div className="relative z-30 mb-0.5 overflow-hidden rounded-t-xl rounded-b-sm md:hidden">
                  <button
                    type="button"
                    data-demo-mobile-toggle
                    aria-haspopup="listbox"
                    aria-expanded="false"
                    aria-label="Product demos"
                    className="flex w-full appearance-none items-center gap-2.5 border-0 bg-white px-5 py-3 text-left font-matter text-[16px] font-medium text-[#1f1f1f]"
                  >
                    <span data-demo-mobile-label className="flex-1 truncate">
                      Voice Agents
                    </span>
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="text-[#666]">
                      <path d="M6 9l6 6 6-6" />
                    </svg>
                  </button>
                  <div
                    data-demo-mobile-menu
                    className="absolute left-0 right-0 top-full z-20 rounded-b-2xl border border-solid border-t-0 border-[#ececf1] bg-white p-2 shadow-[0_20px_40px_rgba(17,17,17,0.10)]"
                  >
                    {[
                      { key: "voice", label: "Voice Agents" },
                      { key: "autocall", label: "AutoCall" },
                      { key: "voices", label: "Voices" },
                      { key: "transcripts", label: "Transcripts" },
                      { key: "crm", label: "Lead CRM" },
                    ].map((opt) => (
                      <button
                        key={opt.key}
                        type="button"
                        data-demo-mobile-option={opt.key}
                        className="block w-full appearance-none rounded-lg border-0 bg-transparent px-3 py-2.5 text-left font-matter text-[14px] text-[#3d3d3d] transition-colors duration-150 hover:bg-[#f5f5f7]"
                      >
                        {opt.label}
                      </button>
                    ))}
                  </div>
                </div>
                <div
                  role="tablist"
                  aria-label="SwarSathi product demos"
                  className="relative z-[2] hidden items-center gap-0 mb-0.5 overflow-hidden rounded-t-xl rounded-b-[4px] md:flex md:rounded-t-2xl"
                >
                  <button
                    type="button"
                    role="tab"
                    data-demo-tab="voice"
                    aria-selected="true"
                    className="flex flex-1 cursor-pointer items-center justify-center gap-2 whitespace-nowrap rounded-none border-x border-solid border-transparent bg-[#f0f0f0] px-6 py-3 font-matter text-[16px] font-[525] leading-[1.35] text-[#666] transition-colors duration-150 ease-out hover:text-[#3d3d3d] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[#81a0e9] aria-selected:border-[#e6e6e6] aria-selected:bg-white aria-selected:text-[#3333cc] aria-selected:shadow-[inset_0_0_6px_rgba(0,0,0,0.08)] aria-selected:ring-1 aria-selected:ring-[#e6e6e6]"
                  >
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <rect x="9" y="2.5" width="6" height="11" rx="3" />
                      <path d="M5.5 10.5a6.5 6.5 0 0 0 13 0M12 17v4M8.5 21h7" />
                    </svg>
                    Voice Agents
                  </button>
                  <button
                    type="button"
                    role="tab"
                    data-demo-tab="autocall"
                    aria-selected="false"
                    className="flex flex-1 cursor-pointer items-center justify-center gap-2 whitespace-nowrap rounded-none border-x border-solid border-transparent bg-[#f0f0f0] px-6 py-3 font-matter text-[16px] font-[525] leading-[1.35] text-[#666] transition-colors duration-150 ease-out hover:text-[#3d3d3d] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[#81a0e9] aria-selected:border-[#e6e6e6] aria-selected:bg-white aria-selected:text-[#3333cc] aria-selected:shadow-[inset_0_0_6px_rgba(0,0,0,0.08)] aria-selected:ring-1 aria-selected:ring-[#e6e6e6]"
                  >
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <path d="M20 16.9v2.4a2 2 0 0 1-2.2 2 19.7 19.7 0 0 1-8.6-3.1 19.4 19.4 0 0 1-6-6A19.7 19.7 0 0 1 .1 3.6 2 2 0 0 1 2.1 1.4h2.4a2 2 0 0 1 2 1.7c.1 1 .4 1.9.7 2.8a2 2 0 0 1-.5 2.1L5.6 9.2a16 16 0 0 0 6 6l1.2-1.1a2 2 0 0 1 2.1-.5c.9.3 1.8.6 2.8.7a2 2 0 0 1 1.7 2z" />
                    </svg>
                    AutoCall
                  </button>
                  <button
                    type="button"
                    role="tab"
                    data-demo-tab="voices"
                    aria-selected="false"
                    className="flex flex-1 cursor-pointer items-center justify-center gap-2 whitespace-nowrap rounded-none border-x border-solid border-transparent bg-[#f0f0f0] px-6 py-3 font-matter text-[16px] font-[525] leading-[1.35] text-[#666] transition-colors duration-150 ease-out hover:text-[#3d3d3d] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[#81a0e9] aria-selected:border-[#e6e6e6] aria-selected:bg-white aria-selected:text-[#3333cc] aria-selected:shadow-[inset_0_0_6px_rgba(0,0,0,0.08)] aria-selected:ring-1 aria-selected:ring-[#e6e6e6]"
                  >
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <path d="M2 10v4M6 7v10M10 4v16M14 7v10M18 9v6M22 10v4" />
                    </svg>
                    Voices
                  </button>
                  <button
                    type="button"
                    role="tab"
                    data-demo-tab="transcripts"
                    aria-selected="false"
                    className="flex flex-1 cursor-pointer items-center justify-center gap-2 whitespace-nowrap rounded-none border-x border-solid border-transparent bg-[#f0f0f0] px-6 py-3 font-matter text-[16px] font-[525] leading-[1.35] text-[#666] transition-colors duration-150 ease-out hover:text-[#3d3d3d] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[#81a0e9] aria-selected:border-[#e6e6e6] aria-selected:bg-white aria-selected:text-[#3333cc] aria-selected:shadow-[inset_0_0_6px_rgba(0,0,0,0.08)] aria-selected:ring-1 aria-selected:ring-[#e6e6e6]"
                  >
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <path d="M6 2.5h8l4 4V21a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1V3.5a1 1 0 0 1 1-1z" />
                      <path d="M14 2.5v4h4M8.5 12h7M8.5 16h7M8.5 8h4" />
                    </svg>
                    Transcripts
                  </button>
                  <button
                    type="button"
                    role="tab"
                    data-demo-tab="crm"
                    aria-selected="false"
                    className="flex flex-1 cursor-pointer items-center justify-center gap-2 whitespace-nowrap rounded-none border-x border-solid border-transparent bg-[#f0f0f0] px-6 py-3 font-matter text-[16px] font-[525] leading-[1.35] text-[#666] transition-colors duration-150 ease-out hover:text-[#3d3d3d] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[#81a0e9] aria-selected:border-[#e6e6e6] aria-selected:bg-white aria-selected:text-[#3333cc] aria-selected:shadow-[inset_0_0_6px_rgba(0,0,0,0.08)] aria-selected:ring-1 aria-selected:ring-[#e6e6e6]"
                  >
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <circle cx="9" cy="8" r="3.2" />
                      <path d="M3.5 20a5.5 5.5 0 0 1 11 0M16.5 5.2a3 3 0 0 1 0 5.6M18 20a5.2 5.2 0 0 0-2.2-4.2" />
                    </svg>
                    Lead CRM
                  </button>
                </div>

                <div className="relative w-full overflow-hidden rounded-t-[4px] rounded-b-xl bg-[#fcfcfc] md:rounded-b-[20px]">
                  <div className="relative">
                    <div data-demo-panel="voice" className="is-active">
                    <div className="grid grid-cols-1 lg:grid-cols-[280px_1fr_440px]">
                      <div className="border-b border-[#ececf1] p-6 lg:border-b-0 lg:border-r">
                        <p className="font-matter text-[15px] font-medium text-[#1f1f1f]">Choose an agent</p>
                        <div className="my-4 h-px bg-[#ececf1]" />
                        <div className="flex flex-col gap-1.5">
                          <span className="flex items-center gap-3 rounded-xl bg-[#f3f8ef] px-3 py-2.5 text-[14px] font-medium text-[#3f8f4a]">
                            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M20 16.9v2.4a2 2 0 0 1-2.2 2 19.7 19.7 0 0 1-8.6-3.1 19.4 19.4 0 0 1-6-6A19.7 19.7 0 0 1 .1 3.6 2 2 0 0 1 2.1 1.4h2.4a2 2 0 0 1 2 1.7c.1 1 .4 1.9.7 2.8a2 2 0 0 1-.5 2.1L5.6 9.2a16 16 0 0 0 6 6l1.2-1.1a2 2 0 0 1 2.1-.5c.9.3 1.8.6 2.8.7a2 2 0 0 1 1.7 2z" /></svg>
                            Lead Follow-up
                          </span>
                          <span className="flex items-center gap-3 rounded-xl px-3 py-2.5 text-[14px] font-medium text-[#555]">
                            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><rect x="3" y="4.5" width="18" height="16" rx="2" /><path d="M3 9h18M8 2.5v4M16 2.5v4" /></svg>
                            Appointment Booking
                          </span>
                          <span className="flex items-center gap-3 rounded-xl px-3 py-2.5 text-[14px] font-medium text-[#555]">
                            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><rect x="2.5" y="5" width="19" height="14" rx="2.5" /><path d="M2.5 9.5h19" /></svg>
                            Payment Reminder
                          </span>
                        </div>
                      </div>

                      <div
                        className="relative flex min-h-[420px] flex-col items-center justify-center gap-6 border-b border-[#ececf1] p-8 lg:border-b-0 lg:border-r"
                        style={{
                          backgroundImage: "radial-gradient(#dcdce6 1px, transparent 1px)",
                          backgroundSize: "16px 16px",
                        }}
                      >
                        <p className="font-matter text-[17px] font-medium text-[#1f1f1f]">Lead Follow-up</p>
                        <div
                          className="demo-orb grid h-[200px] w-[200px] place-items-center rounded-full"
                          style={{
                            background:
                              "radial-gradient(circle at 35% 30%, #e6f7d7 0%, #a6dc7f 55%, #69b046 100%)",
                            boxShadow:
                              "inset 0 6px 30px rgba(255,255,255,0.55), 0 24px 60px rgba(105,176,70,0.35)",
                          }}
                        >
                          <button
                            type="button"
                            className="rounded-full bg-white px-5 py-2.5 text-[14px] font-medium text-[#1f1f1f] shadow-[0_6px_18px_rgba(0,0,0,0.12)] transition-transform duration-200 active:scale-95"
                          >
                            Start Speaking
                          </button>
                        </div>
                        <p className="text-center text-[13px] text-[#666]">
                          Press Start Speaking to call Ragini.
                        </p>
                      </div>

                      <div className="flex min-h-[420px] flex-col p-6">
                        <div className="flex items-center justify-between">
                          <p className="font-matter text-[15px] font-medium text-[#1f1f1f]">
                            Illustrative transcript
                          </p>
                          <span className="flex items-center gap-1.5 text-[12px] text-[#666]">
                            <span className="grid h-5 w-5 place-items-center rounded-full bg-[#e8eefc] text-[10px] font-semibold text-[#3f5fb0]">
                              R
                            </span>
                            Ragini
                          </span>
                        </div>
                        <div className="mt-5 flex flex-col gap-3">
                          <div className="max-w-[88%] self-start rounded-2xl rounded-tl-md bg-[#e8eefc] px-3.5 py-2.5 text-[13px] leading-[1.5] text-[#26314a]">
                            Hi, is this about the 3BHK in Whitefield you enquired about?
                          </div>
                          <div className="max-w-[80%] self-end rounded-2xl rounded-br-md bg-[#fbe0d0] px-3.5 py-2.5 text-[13px] leading-[1.5] text-[#4a2a1a]">
                            Yes, but my budget is around 80 lakhs.
                          </div>
                          <div className="max-w-[88%] self-start rounded-2xl rounded-tl-md bg-[#e8eefc] px-3.5 py-2.5 text-[13px] leading-[1.5] text-[#26314a]">
                            That works. Would you like to visit this Saturday at 11 AM?
                          </div>
                        </div>
                        <div className="mt-auto pt-6">
                          <button
                            type="button"
                            className="w-full rounded-full bg-[#2a2c33] px-5 py-3 text-[14px] font-medium text-white transition-colors duration-200 hover:bg-[#1f2028]"
                          >
                            Create your agent
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div data-demo-panel="autocall">
                    <div className="grid grid-cols-1 lg:grid-cols-[280px_1fr_440px]">
                      <div className="border-b border-[#ececf1] p-6 lg:border-b-0 lg:border-r">
                        <p className="font-matter text-[15px] font-medium text-[#1f1f1f]">Choose a list</p>
                        <div className="my-4 h-px bg-[#ececf1]" />
                        <div className="flex flex-col gap-1.5">
                          <span className="flex items-center gap-3 rounded-xl bg-[#f3f8ef] px-3 py-2.5 text-[14px] font-medium text-[#3f8f4a]">
                            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M8 3.5h8M9 2v3M15 2v3M5 7.5h14a1.5 1.5 0 0 1 1.5 1.5v11A1.5 1.5 0 0 1 19 21.5H5A1.5 1.5 0 0 1 3.5 20V9A1.5 1.5 0 0 1 5 7.5z" /><path d="M12 12.5v4M10 14.5h4" /></svg>
                            Clinic Leads
                          </span>
                          <span className="flex items-center gap-3 rounded-xl px-3 py-2.5 text-[14px] font-medium text-[#555]">
                            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M3 6.5A2.5 2.5 0 0 1 5.5 4h13A2.5 2.5 0 0 1 21 6.5v11A2.5 2.5 0 0 1 18.5 20h-13A2.5 2.5 0 0 1 3 17.5z" /><path d="M7 9h10M7 13h6" /></svg>
                            Coaching Leads
                          </span>
                          <span className="flex items-center gap-3 rounded-xl px-3 py-2.5 text-[14px] font-medium text-[#555]">
                            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M3 6.5A2.5 2.5 0 0 1 5.5 4h13A2.5 2.5 0 0 1 21 6.5v11A2.5 2.5 0 0 1 18.5 20h-13A2.5 2.5 0 0 1 3 17.5z" /><path d="M7 9h10M7 13h6" /></svg>
                            Salon Leads
                          </span>
                        </div>
                      </div>

                      <div
                        className="relative flex min-h-[420px] flex-col items-center justify-center gap-6 border-b border-[#ececf1] p-8 lg:border-b-0 lg:border-r"
                        style={{
                          backgroundImage: "radial-gradient(#dcdce6 1px, transparent 1px)",
                          backgroundSize: "16px 16px",
                        }}
                      >
                        <p className="font-matter text-[17px] font-medium text-[#1f1f1f]">Clinic Leads</p>
                        <div
                          className="demo-orb grid h-[200px] w-[200px] place-items-center rounded-full"
                          style={{
                            background:
                              "radial-gradient(circle at 35% 30%, #dbe8ff 0%, #9db6f0 55%, #5b78c9 100%)",
                            boxShadow:
                              "inset 0 6px 30px rgba(255,255,255,0.55), 0 24px 60px rgba(91,120,201,0.35)",
                          }}
                        >
                          <div className="text-center text-white">
                            <p className="font-season text-[34px] leading-none">18/40</p>
                            <p className="mt-1.5 text-[11px] uppercase tracking-[0.14em] text-white/80">
                              calls done
                            </p>
                          </div>
                        </div>
                        <button
                          type="button"
                          className="rounded-full bg-white px-5 py-2.5 text-[14px] font-medium text-[#1f1f1f] shadow-[0_6px_18px_rgba(0,0,0,0.12)] transition-transform duration-200 active:scale-95"
                        >
                          Start AutoCall
                        </button>
                        <p className="text-center text-[13px] text-[#666]">
                          Auto-calling clinic leads from your list.
                        </p>
                      </div>

                      <div className="flex min-h-[420px] flex-col p-6">
                        <div className="flex items-center justify-between">
                          <p className="font-matter text-[15px] font-medium text-[#1f1f1f]">Live call log</p>
                          <span className="text-[11px] text-[#8a8a8a]">Updated just now</span>
                        </div>
                        <div className="mt-4 flex flex-col gap-2.5">
                          <div className="flex items-center justify-between gap-3 rounded-xl border border-[#ececf1] px-3 py-2.5">
                            <div className="min-w-0">
                              <p className="truncate text-[13px] font-medium text-[#1f1f1f]">Rahul Mehta</p>
                              <p className="text-[11px] text-[#8a8a8a]">+91 98765 43210</p>
                            </div>
                            <span className="shrink-0 rounded-full bg-[#e7f6e7] px-2.5 py-1 text-[11px] font-medium text-[#2f7d32]">
                              Interested
                            </span>
                          </div>
                          <div className="flex items-center justify-between gap-3 rounded-xl border border-[#ececf1] px-3 py-2.5">
                            <div className="min-w-0">
                              <p className="truncate text-[13px] font-medium text-[#1f1f1f]">Priya Nair</p>
                              <p className="text-[11px] text-[#8a8a8a]">+91 91234 56780</p>
                            </div>
                            <span className="shrink-0 rounded-full bg-[#fdf1dc] px-2.5 py-1 text-[11px] font-medium text-[#9a6a12]">
                              Callback
                            </span>
                          </div>
                          <div className="flex items-center justify-between gap-3 rounded-xl border border-[#ececf1] px-3 py-2.5">
                            <div className="min-w-0">
                              <p className="truncate text-[13px] font-medium text-[#1f1f1f]">Amit Shah</p>
                              <p className="text-[11px] text-[#8a8a8a]">+91 99887 76650</p>
                            </div>
                            <span className="shrink-0 rounded-full bg-[#f0f0f2] px-2.5 py-1 text-[11px] font-medium text-[#666]">
                              Not interested
                            </span>
                          </div>
                        </div>
                        <div className="mt-auto pt-6">
                          <button
                            type="button"
                            className="w-full rounded-full bg-[#2a2c33] px-5 py-3 text-[14px] font-medium text-white transition-colors duration-200 hover:bg-[#1f2028]"
                          >
                            Create your list
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div data-demo-panel="voices">
                    <div className="grid grid-cols-1 lg:grid-cols-[1.15fr_1fr]">
                      <div className="flex flex-col border-b border-[#ececf1] p-6 lg:border-b-0 lg:border-r">
                        <div className="flex flex-wrap items-center justify-between gap-3">
                          <div className="flex items-center gap-2">
                            <span className="rounded-full bg-[#0a0a0a] px-4 py-2 text-[13px] font-medium text-white">
                              Ragini - Female
                            </span>
                            <span className="rounded-full border border-[#e0e0e6] bg-white px-4 py-2 text-[13px] font-medium text-[#555]">
                              Arjun - Male
                            </span>
                          </div>
                          <span className="text-[12px] text-[#8a8a8a]">179/2,000</span>
                        </div>
                        <div className="mt-7 space-y-2 text-[19px] leading-[1.6] text-[#3d3d3d] md:text-[21px]">
                          <p>नमस्ते! SwarSathi में आपका स्वागत है। बताइए, मैं आपकी क्या मदद कर सकती हूँ?</p>
                          <p>નમસ્તે! SwarSathi માં આપનું સ્વાગત છે. કહો, હું આપની શું મદદ કરી શકું?</p>
                          <p>Hello! Welcome to SwarSathi. How can I help you today?</p>
                        </div>
                        <div className="mt-auto flex items-end justify-between gap-4 pt-8">
                          <div>
                            <p className="text-[12px] text-[#666]">
                              Recorded sample. Edit the text to generate it live.
                            </p>
                            <p className="mt-1 text-[11px] text-[#9a9a9a]">
                              Ragini · Hindi · 24 kHz · SwarSathi Voice V1
                            </p>
                          </div>
                          <button
                            type="button"
                            aria-label="Play sample"
                            className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-[#1f1f1f] text-white transition-transform duration-200 hover:scale-105"
                          >
                            <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M8 5.5v13l11-6.5z" /></svg>
                          </button>
                        </div>
                      </div>

                      <div className="flex flex-col p-6">
                        <div className="flex items-center justify-between">
                          <p className="font-matter text-[16px] font-medium text-[#1f1f1f]">Scenes</p>
                          <a href="#demo" className="text-[12px] text-[#666] hover:text-[#1f1f1f]">
                            Explore all voices
                          </a>
                        </div>
                        <div className="mt-4 flex flex-col gap-2">
                          <div className="flex items-center gap-3 rounded-xl border border-[#ececf1] px-3 py-2.5">
                            <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full text-white" style={{ background: "linear-gradient(145deg,#8fe0a8 0%,#3fb873 100%)" }}>
                              <svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M8 5.5v13l11-6.5z" /></svg>
                            </span>
                            <div className="min-w-0">
                              <p className="truncate text-[13px] font-medium text-[#1f1f1f]">Clinic</p>
                              <p className="text-[11px] text-[#8a8a8a]">Ragini · Hindi · 24 kHz</p>
                            </div>
                          </div>
                          <div className="flex items-center gap-3 rounded-xl border border-[#ececf1] px-3 py-2.5">
                            <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full text-white" style={{ background: "linear-gradient(145deg,#8f9bff 0%,#3a46c4 100%)" }}>
                              <svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M8 5.5v13l11-6.5z" /></svg>
                            </span>
                            <div className="min-w-0">
                              <p className="truncate text-[13px] font-medium text-[#1f1f1f]">Coaching</p>
                              <p className="text-[11px] text-[#8a8a8a]">Arjun · English · 24 kHz</p>
                            </div>
                          </div>
                          <div className="flex items-center gap-3 rounded-xl border border-[#ececf1] px-3 py-2.5">
                            <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full text-white" style={{ background: "linear-gradient(145deg,#f2a2c4 0%,#b12060 100%)" }}>
                              <svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M8 5.5v13l11-6.5z" /></svg>
                            </span>
                            <div className="min-w-0">
                              <p className="truncate text-[13px] font-medium text-[#1f1f1f]">Salon</p>
                              <p className="text-[11px] text-[#8a8a8a]">Ragini · Hindi · 8 kHz</p>
                            </div>
                          </div>
                          <div className="flex items-center gap-3 rounded-xl border border-[#ececf1] px-3 py-2.5">
                            <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full text-white" style={{ background: "linear-gradient(145deg,#b79cff 0%,#6a4bd6 100%)" }}>
                              <svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M8 5.5v13l11-6.5z" /></svg>
                            </span>
                            <div className="min-w-0">
                              <p className="truncate text-[13px] font-medium text-[#1f1f1f]">Real Estate</p>
                              <p className="text-[11px] text-[#8a8a8a]">Arjun · Hindi · 24 kHz</p>
                            </div>
                          </div>
                          <div className="flex items-center gap-3 rounded-xl border border-[#ececf1] px-3 py-2.5">
                            <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full text-white" style={{ background: "linear-gradient(145deg,#ffb36b 0%,#e6651b 100%)" }}>
                              <svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M8 5.5v13l11-6.5z" /></svg>
                            </span>
                            <div className="min-w-0">
                              <p className="truncate text-[13px] font-medium text-[#1f1f1f]">Local Services</p>
                              <p className="text-[11px] text-[#8a8a8a]">Meera · Gujarati · 48 kHz</p>
                            </div>
                          </div>
                        </div>
                        <div className="mt-auto flex justify-end pt-5">
                          <button
                            type="button"
                            className="rounded-full bg-[#2a2c33] px-5 py-2.5 text-[13px] font-medium text-white transition-colors duration-200 hover:bg-[#1f2028]"
                          >
                            Try Voices
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div data-demo-panel="transcripts">
                    <div className="grid grid-cols-1 lg:grid-cols-[1.15fr_1fr]">
                      <div className="flex flex-col border-b border-[#ececf1] p-6 lg:border-b-0 lg:border-r">
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <p className="font-matter text-[16px] font-medium text-[#1f1f1f]">Call transcript</p>
                          <span className="text-[12px] text-[#8a8a8a]">Ragini · +91 98••• 12234</span>
                        </div>
                        <div className="mt-5 flex flex-col gap-3.5">
                          <div>
                            <p className="text-[11px] font-semibold uppercase tracking-[0.08em] text-[#8a8a8a]">Agent</p>
                            <p className="mt-1 text-[15px] leading-[1.6] text-[#3d3d3d]">नमस्ते, मैं Ragini बोल रही हूँ SwarSathi से।</p>
                          </div>
                          <div>
                            <p className="text-[11px] font-semibold uppercase tracking-[0.08em] text-[#8a8a8a]">Customer</p>
                            <p className="mt-1 text-[15px] leading-[1.6] text-[#3d3d3d]">हाँ, property के बारे में बात करनी है।</p>
                          </div>
                          <div>
                            <p className="text-[11px] font-semibold uppercase tracking-[0.08em] text-[#8a8a8a]">Agent</p>
                            <p className="mt-1 text-[15px] leading-[1.6] text-[#3d3d3d]">Sure, आपका budget कितना है?</p>
                          </div>
                          <div>
                            <p className="text-[11px] font-semibold uppercase tracking-[0.08em] text-[#8a8a8a]">Customer</p>
                            <p className="mt-1 text-[15px] leading-[1.6] text-[#3d3d3d]">लगभग 80 लाख, Whitefield में।</p>
                          </div>
                        </div>
                        <div className="mt-auto flex flex-wrap items-center gap-2 pt-8 text-[12px]">
                          <span className="rounded-full bg-[#f0f0f2] px-3 py-1 text-[#666]">Duration 03:42</span>
                          <span className="rounded-full bg-[#e7f6e7] px-3 py-1 text-[#2f7d32]">
                            Outcome: Interested
                          </span>
                        </div>
                      </div>

                      <div className="flex flex-col p-6">
                        <p className="font-matter text-[16px] font-medium text-[#1f1f1f]">Call Summary</p>
                        <p className="mt-3 text-[13px] leading-[1.65] text-[#555]">
                          Customer is looking for a 3BHK in Whitefield with a budget of around 80
                          lakhs. Requested a site visit over the weekend and is open to a follow-up
                          call.
                        </p>
                        <p className="mt-6 font-matter text-[13px] font-medium text-[#1f1f1f]">
                          Lead Status
                        </p>
                        <div className="mt-3 flex flex-wrap gap-2">
                          <span className="rounded-full bg-[#e7f6e7] px-3 py-1.5 text-[12px] font-medium text-[#2f7d32]">
                            Interested
                          </span>
                          <span className="rounded-full bg-[#f0f0f2] px-3 py-1.5 text-[12px] font-medium text-[#666]">
                            Callback
                          </span>
                          <span className="rounded-full bg-[#f0f0f2] px-3 py-1.5 text-[12px] font-medium text-[#666]">
                            Not Interested
                          </span>
                        </div>
                        <div className="mt-auto flex justify-end pt-6">
                          <button
                            type="button"
                            className="rounded-full bg-[#2a2c33] px-5 py-2.5 text-[13px] font-medium text-white transition-colors duration-200 hover:bg-[#1f2028]"
                          >
                            View All Calls
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div data-demo-panel="crm">
                    <div className="grid grid-cols-1 lg:grid-cols-[1fr_320px]">
                      <div className="border-b border-[#ececf1] p-4 lg:border-b-0 lg:border-r md:p-6">
                        <div className="flex h-full flex-col overflow-hidden rounded-xl border border-[#ececf1] bg-white">
                          <div className="flex items-center justify-between px-4 py-3">
                            <span className="rounded-full border border-[#e0e0e6] bg-white px-3 py-1 text-[11px] font-medium text-[#555]">
                              Lead Sheet
                            </span>
                            <span className="rounded-full border border-[#e0e0e6] bg-white px-3 py-1 text-[11px] font-medium text-[#555]">
                              OCR Result
                            </span>
                          </div>
                          <div className="relative grid flex-1 grid-cols-2 border-t border-[#ececf1]">
                            <div className="space-y-2.5 border-r border-[#ececf1] bg-[#fafafc] p-4">
                              <div className="grid grid-cols-2 gap-2 text-[10px] font-semibold uppercase tracking-wide text-[#9a9a9a]">
                                <span>Name</span>
                                <span>Phone</span>
                              </div>
                              <div className="grid grid-cols-2 gap-2 text-[11px] text-[#555]">
                                <span className="truncate">Aarav S.</span>
                                <span className="truncate">98•••12234</span>
                              </div>
                              <div className="grid grid-cols-2 gap-2 text-[11px] text-[#555]">
                                <span className="truncate">Isha R.</span>
                                <span className="truncate">91•••55671</span>
                              </div>
                              <div className="grid grid-cols-2 gap-2 text-[11px] text-[#555]">
                                <span className="truncate">Kabir M.</span>
                                <span className="truncate">99•••33012</span>
                              </div>
                              <div className="grid grid-cols-2 gap-2 text-[11px] text-[#555]">
                                <span className="truncate">Meera P.</span>
                                <span className="truncate">97•••88901</span>
                              </div>
                            </div>
                            <div className="space-y-1.5 p-4 text-[12px] leading-[1.6] text-[#555]">
                              <p>
                                <span className="font-medium text-[#1f1f1f]">Name:</span> Aarav
                                Sharma
                              </p>
                              <p>
                                <span className="font-medium text-[#1f1f1f]">Phone:</span> +91 98•••
                                12234
                              </p>
                              <p>
                                <span className="font-medium text-[#1f1f1f]">Interest:</span> 3BHK,
                                Whitefield
                              </p>
                              <p>
                                <span className="font-medium text-[#1f1f1f]">Budget:</span> ₹80 lakh
                              </p>
                              <p>
                                <span className="font-medium text-[#1f1f1f]">Source:</span> Website
                                enquiry
                              </p>
                            </div>
                            <span className="absolute left-1/2 top-1/2 grid h-10 w-5 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full border border-[#e0e0e6] bg-white shadow-md">
                              <span className="h-4 w-1 rounded-full bg-[#c9c9d2]" />
                            </span>
                          </div>
                        </div>
                      </div>

                      <div className="flex flex-col p-4 md:p-6">
                        <div className="flex items-center gap-3 rounded-xl border border-[#ececf1] px-3 py-3">
                          <span className="grid h-10 w-10 shrink-0 place-items-center rounded-lg bg-[#f3f3f7] text-[#666]">
                            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M12 16V4M7.5 8.5 12 4l4.5 4.5" /><path d="M4 15v4a1 1 0 0 0 1 1h14a1 1 0 0 0 1-1v-4" /></svg>
                          </span>
                          <div className="min-w-0">
                            <p className="text-[13px] font-medium text-[#1f1f1f]">Upload your own</p>
                            <p className="text-[11px] text-[#8a8a8a]">CSV, Google Sheet</p>
                          </div>
                        </div>
                        <p className="mt-5 text-[11px] font-semibold uppercase tracking-[0.08em] text-[#9a9a9a]">
                          Examples
                        </p>
                        <div className="mt-3 flex flex-col gap-2">
                          <div className="flex items-center gap-3 rounded-xl border border-[#ececf1] px-3 py-2.5">
                            <span className="grid h-8 w-8 shrink-0 place-items-center rounded-md bg-[#eef6ef] text-[#3f8f4a]">
                              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><rect x="4" y="3" width="16" height="18" rx="2" /><path d="M8 8h8M8 12h8M8 16h5" /></svg>
                            </span>
                            <div className="min-w-0">
                              <p className="truncate text-[13px] font-medium text-[#1f1f1f]">Clinic Leads</p>
                              <p className="text-[11px] text-[#8a8a8a]">CSV · 240 rows</p>
                            </div>
                          </div>
                          <div className="flex items-center gap-3 rounded-xl border border-[#ececf1] px-3 py-2.5">
                            <span className="grid h-8 w-8 shrink-0 place-items-center rounded-md bg-[#eef0fb] text-[#3a46c4]">
                              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><rect x="4" y="3" width="16" height="18" rx="2" /><path d="M8 8h8M8 12h8M8 16h5" /></svg>
                            </span>
                            <div className="min-w-0">
                              <p className="truncate text-[13px] font-medium text-[#1f1f1f]">Coaching Leads</p>
                              <p className="text-[11px] text-[#8a8a8a]">Google Sheet · 180 rows</p>
                            </div>
                          </div>
                          <div className="flex items-center gap-3 rounded-xl border border-[#ececf1] px-3 py-2.5">
                            <span className="grid h-8 w-8 shrink-0 place-items-center rounded-md bg-[#fdeef4] text-[#b12060]">
                              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><rect x="4" y="3" width="16" height="18" rx="2" /><path d="M8 8h8M8 12h8M8 16h5" /></svg>
                            </span>
                            <div className="min-w-0">
                              <p className="truncate text-[13px] font-medium text-[#1f1f1f]">Salon Leads</p>
                              <p className="text-[11px] text-[#8a8a8a]">CSV · 320 rows</p>
                            </div>
                          </div>
                          <div className="flex items-center gap-3 rounded-xl border border-[#ececf1] px-3 py-2.5">
                            <span className="grid h-8 w-8 shrink-0 place-items-center rounded-md bg-[#f3eefb] text-[#6a4bd6]">
                              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><rect x="4" y="3" width="16" height="18" rx="2" /><path d="M8 8h8M8 12h8M8 16h5" /></svg>
                            </span>
                            <div className="min-w-0">
                              <p className="truncate text-[13px] font-medium text-[#1f1f1f]">Real Estate Leads</p>
                              <p className="text-[11px] text-[#8a8a8a]">Google Sheet · 410 rows</p>
                            </div>
                          </div>
                        </div>
                        <div className="mt-auto flex justify-end pt-6">
                          <button
                            type="button"
                            className="rounded-full bg-[#2a2c33] px-5 py-2.5 text-[13px] font-medium text-white transition-colors duration-200 hover:bg-[#1f2028]"
                          >
                            Try Lead CRM
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

                <section className="scroll-mt-24 py-[clamp(5rem,9vw,8rem)]" id="features">
          <div className="mx-auto w-[85%] md:w-10/12 max-w-width-mx">
            <header className="mb-10 flex flex-col gap-6 md:mb-14 md:flex-row md:items-end md:justify-between md:gap-12">
              <div className="flex max-w-2xl flex-col gap-4">
                <p className="m-0 font-matter text-xs font-[525] uppercase tracking-[2px] text-tx-tertiary">
                  WHAT SWARSATHI DOES
                </p>
                <h2 className="m-0 font-season text-3xl font-[425] leading-tight tracking-tight text-balance text-tx md:text-[36px]">
                  One agent. Every conversation.
                </h2>
                <p className="m-0 font-matter text-base font-[425] leading-relaxed text-pretty text-tx-secondary md:text-lg">
                  SwarSathi calls every lead, understands what they want, and books the follow-up,
                  so no enquiry ever goes cold.
                </p>
              </div>
              <a
                href="#demo"
                className="group relative inline-flex min-h-[40px] max-w-full shrink-0 cursor-pointer touch-manipulation items-center justify-center overflow-hidden whitespace-normal rounded-full bg-sf-secondary px-5 py-2.5 font-matter text-base font-[525] text-tx shadow-[inset_0_2px_0_rgba(200,200,200,0.1),inset_0_-1px_0_rgba(0,0,0,0.05)] transition-[background-color,box-shadow,color,transform] duration-350 ease-[cubic-bezier(0.2,0,0,1)] hover:bg-white active:scale-[0.96] active:duration-150 sm:whitespace-nowrap"
              >
                Explore SwarSathi
              </a>
            </header>

            <div data-cw-row className="font-matter">
              <CoworkCard
                n="01"
                title="Call Every Lead"
                text="New enquiries get a call in minutes, not hours. No lead waits for a callback that never comes."
                active
              >
                <div className="w-full max-w-[34rem] rounded-xl border border-solid border-[#e6e6e6] bg-white/95 p-3.5 shadow-[0_20px_45px_rgba(17,17,17,0.12)]">
                  <p className="m-0 font-matter text-[11px] font-[525] uppercase tracking-[0.08em] text-tx-tertiary">
                    Call Log
                  </p>
                  <div className="mt-2.5 flex flex-col gap-2">
                    <div className="flex items-center justify-between gap-2 rounded-lg bg-[#f8f8fb] px-3 py-2">
                      <span className="flex min-w-0 items-center gap-2">
                        <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#3fb873]" />
                        <span className="truncate font-matter text-[12px] text-tx">Rahul Mehta</span>
                      </span>
                      <span className="shrink-0 rounded-full bg-[#e7f6e7] px-2 py-0.5 text-[10px] font-[525] text-[#2f7d32]">
                        Connected
                      </span>
                    </div>
                    <div className="flex items-center justify-between gap-2 rounded-lg bg-[#f8f8fb] px-3 py-2">
                      <span className="flex min-w-0 items-center gap-2">
                        <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#3fb873]" />
                        <span className="truncate font-matter text-[12px] text-tx">Priya Nair</span>
                      </span>
                      <span className="shrink-0 rounded-full bg-[#e7f6e7] px-2 py-0.5 text-[10px] font-[525] text-[#2f7d32]">
                        Interested
                      </span>
                    </div>
                    <div className="flex items-center justify-between gap-2 rounded-lg bg-[#f8f8fb] px-3 py-2">
                      <span className="flex min-w-0 items-center gap-2">
                        <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#e6a23c]" />
                        <span className="truncate font-matter text-[12px] text-tx">Amit Shah</span>
                      </span>
                      <span className="shrink-0 rounded-full bg-[#fdf1dc] px-2 py-0.5 text-[10px] font-[525] text-[#9a6a12]">
                        Callback
                      </span>
                    </div>
                  </div>
                </div>
              </CoworkCard>

              <CoworkCard
                n="02"
                title="Speak Their Language"
                text="Talk naturally in Hindi, English, and Regional language, with a tone customers actually trust."
              >
                <div className="w-full max-w-[34rem] rounded-xl border border-solid border-[#e6e6e6] bg-white/95 p-3.5 shadow-[0_20px_45px_rgba(17,17,17,0.12)]">
                  <p className="m-0 font-matter text-[11px] font-[525] uppercase tracking-[0.08em] text-tx-tertiary">
                    Language
                  </p>
                  <div className="mt-2.5 flex flex-wrap gap-1.5">
                    <span className="rounded-full bg-[#0a0a0a] px-2.5 py-1 text-[11px] font-[525] text-white">
                      Hindi
                    </span>
                    <span className="rounded-full border border-solid border-[#e0e0e6] px-2.5 py-1 text-[11px] text-[#555]">
                      English
                    </span>
                    <span className="rounded-full border border-solid border-[#e0e0e6] px-2.5 py-1 text-[11px] text-[#555]">
                      Regional
                    </span>
                  </div>
                  <p className="m-0 mt-3 font-matter text-[13px] leading-relaxed text-[#555]">
                    नमस्ते! SwarSathi में आपका स्वागत है। How can I help you today?
                  </p>
                </div>
              </CoworkCard>

              <CoworkCard
                n="03"
                title="Understand Intent"
                text="Qualify budget, location, and timeline, then score each lead for your sales team."
              >
                <div className="w-full max-w-[34rem] rounded-xl border border-solid border-[#e6e6e6] bg-white/95 p-3.5 shadow-[0_20px_45px_rgba(17,17,17,0.12)]">
                  <div className="flex items-center justify-between">
                    <p className="m-0 font-matter text-[11px] font-[525] uppercase tracking-[0.08em] text-tx-tertiary">
                      Lead Score
                    </p>
                    <span className="rounded-full bg-[#fdf1dc] px-2 py-0.5 text-[10px] font-[525] text-[#9a6a12]">
                      Hot
                    </span>
                  </div>
                  <div className="mt-1.5 flex items-end gap-1">
                    <span className="font-season text-[32px] leading-none text-tx">87</span>
                    <span className="mb-1 text-[11px] text-tx-tertiary">/100</span>
                  </div>
                  <div className="mt-2 h-2 w-full overflow-hidden rounded-full bg-[#ececf1]">
                    <div
                      className="h-full rounded-full"
                      style={{ width: "87%", background: "linear-gradient(90deg,#8fe0a8,#3fb873)" }}
                    />
                  </div>
                  <div className="mt-3 flex flex-wrap gap-1.5">
                    <span className="rounded-full bg-[#f2f8eb] px-2 py-0.5 text-[10px] font-[525] text-[#3f8f4a]">
                      Budget ✓
                    </span>
                    <span className="rounded-full bg-[#f2f8eb] px-2 py-0.5 text-[10px] font-[525] text-[#3f8f4a]">
                      Location ✓
                    </span>
                    <span className="rounded-full bg-[#f2f8eb] px-2 py-0.5 text-[10px] font-[525] text-[#3f8f4a]">
                      Timeline ✓
                    </span>
                  </div>
                </div>
              </CoworkCard>

              <CoworkCard
                n="04"
                title="Book & Follow Up"
                text="Books appointments, sends reminders, and follows up automatically, like your best receptionist."
              >
                <div className="w-full max-w-[34rem] rounded-xl border border-solid border-[#e6e6e6] bg-white/95 p-3.5 shadow-[0_20px_45px_rgba(17,17,17,0.12)]">
                  <p className="m-0 font-matter text-[11px] font-[525] uppercase tracking-[0.08em] text-tx-tertiary">
                    Calendar
                  </p>
                  <div className="mt-2.5 grid grid-cols-7 gap-1 text-center">
                    {["M", "T", "W", "T", "F", "S", "S"].map((d, i) => (
                      <span
                        key={`${d}-${i}`}
                        className={`rounded-md py-1 text-[10px] ${
                          i === 5 ? "bg-[#0a0a0a] text-white" : "bg-[#f5f5f7] text-tx-tertiary"
                        }`}
                      >
                        {d}
                      </span>
                    ))}
                  </div>
                  <div className="mt-2 flex items-center justify-between rounded-lg bg-[#f8f8fb] px-3 py-2">
                    <span className="font-matter text-[12px] text-tx">Sat · 11:00 AM</span>
                    <span className="rounded-full bg-[#e7f6e7] px-2 py-0.5 text-[10px] font-[525] text-[#2f7d32]">
                      Site visit
                    </span>
                  </div>
                </div>
              </CoworkCard>

              <CoworkCard
                n="05"
                title="Track Everything"
                text="Every call, transcript, and outcome shows live on your dashboard. You decide what happens next."
              >
                <div className="w-full max-w-[34rem] rounded-xl border border-solid border-[#e6e6e6] bg-white/95 p-3.5 shadow-[0_20px_45px_rgba(17,17,17,0.12)]">
                  <p className="m-0 font-matter text-[11px] font-[525] uppercase tracking-[0.08em] text-tx-tertiary">
                    Dashboard
                  </p>
                  <div className="mt-2.5 grid grid-cols-3 gap-2">
                    <div className="rounded-lg bg-[#f8f8fb] px-2 py-1.5">
                      <p className="m-0 font-season text-[16px] leading-none text-tx">42</p>
                      <p className="m-0 mt-0.5 text-[9px] uppercase tracking-wide text-tx-tertiary">
                        Calls
                      </p>
                    </div>
                    <div className="rounded-lg bg-[#f8f8fb] px-2 py-1.5">
                      <p className="m-0 font-season text-[16px] leading-none text-tx">11</p>
                      <p className="m-0 mt-0.5 text-[9px] uppercase tracking-wide text-tx-tertiary">
                        Interested
                      </p>
                    </div>
                    <div className="rounded-lg bg-[#f8f8fb] px-2 py-1.5">
                      <p className="m-0 font-season text-[16px] leading-none text-tx">6</p>
                      <p className="m-0 mt-0.5 text-[9px] uppercase tracking-wide text-tx-tertiary">
                        Bookings
                      </p>
                    </div>
                  </div>
                  <div className="mt-3 flex h-12 items-end gap-1.5">
                    {[40, 65, 50, 80, 58, 72, 90].map((h, i) => (
                      <div
                        key={i}
                        className="flex-1 rounded-t bg-[#c9d4ff]"
                        style={{ height: `${h}%` }}
                      />
                    ))}
                  </div>
                </div>
              </CoworkCard>
            </div>
          </div>
        </section>

                        <section className="scroll-mt-24 py-[clamp(5rem,9vw,8rem)]" id="how">
          <div className="relative mx-auto w-[88%] md:w-10/12 2xl:max-w-width-mx">
            <div className="flex flex-col gap-12 md:gap-16 lg:gap-20">
              <div className="flex flex-col items-center gap-6 text-center">
                <h2 className="m-0 w-full whitespace-pre-line text-center font-season font-[525] leading-[1.2] tracking-[-0.02em] text-tx text-[28px] md:text-[36px]">
                  What SwarSathi Does
                  <br />
                  One agent. Every conversation.
                </h2>
              </div>
              <div className="flex flex-col items-start gap-6 md:flex-row md:items-stretch md:justify-between md:gap-4">
                <div
                  className="relative h-auto min-h-[220px] w-full overflow-hidden rounded-xl border border-solid border-st md:min-h-0 md:w-[45%] md:flex-none"
                  style={{
                    background:
                      "radial-gradient(120% 90% at 50% 8%, #f5f7ff 0%, rgba(245,247,255,0) 55%), linear-gradient(180deg, #eef2ff 0%, #d9e1fd 45%, #bcc8f6 100%)",
                  }}
                >
                  <svg
                    viewBox="0 0 600 420"
                    preserveAspectRatio="xMidYMid slice"
                    className="absolute inset-0 h-full w-full"
                    aria-hidden="true"
                  >
                    <g transform="translate(300 145)" fill="none" stroke="#ffffff" strokeOpacity="0.9">
                      {Array.from({ length: 16 }).map((_, i) => (
                        <ellipse
                          key={`po-${i}`}
                          cx="0"
                          cy="-33"
                          rx="10"
                          ry="30"
                          strokeWidth="1.2"
                          transform={`rotate(${i * 22.5})`}
                        />
                      ))}
                      {Array.from({ length: 8 }).map((_, i) => (
                        <ellipse
                          key={`pi-${i}`}
                          cx="0"
                          cy="-17"
                          rx="6"
                          ry="16"
                          strokeWidth="1.1"
                          transform={`rotate(${i * 45 + 22.5})`}
                        />
                      ))}
                      <circle r="13" strokeWidth="1.2" />
                      <circle r="2.2" fill="#ffffff" stroke="none" />
                    </g>
                    <g fill="#8ea2ec">
                      <rect x="0" y="300" width="600" height="120" />
                      <circle cx="70" cy="322" r="72" />
                      <circle cx="190" cy="306" r="84" />
                      <circle cx="300" cy="300" r="80" />
                      <circle cx="410" cy="306" r="84" />
                      <circle cx="530" cy="322" r="72" />
                      <path d="M262 306C262 252 284 234 300 198C316 234 338 252 338 306Z" />
                      <path d="M300 198L300 182" stroke="#8ea2ec" strokeWidth="5" strokeLinecap="round" />
                      <circle cx="300" cy="178" r="4" />
                    </g>
                    <g fill="#a7b7f2">
                      <rect x="0" y="360" width="600" height="60" />
                      <circle cx="150" cy="378" r="56" />
                      <circle cx="300" cy="368" r="70" />
                      <circle cx="450" cy="378" r="56" />
                      <path d="M282 378C282 344 292 334 300 314C308 334 318 344 318 378Z" />
                    </g>
                  </svg>
                </div>

                <div className="flex min-w-0 w-full flex-col justify-between gap-8 pt-4 px-5 md:w-[55%] md:gap-14 md:px-10 lg:px-12">
                  <div className="flex flex-col gap-7">
                    <div className="flex min-w-0 items-start gap-2 md:gap-5">
                      <GreenStar id="how-star-1" />
                      <div className="flex min-w-0 flex-1 flex-col gap-1 md:gap-1">
                        <h3 className="m-0 font-matter text-lg font-[525] leading-snug text-tx text-balance sm:text-xl md:text-[21px] md:leading-normal">
                          Answers Every Lead Instantly
                        </h3>
                        <p className="font-matter text-[15px] font-[425] leading-[155%] text-tx-tertiary sm:text-base sm:leading-[165%]">
                          SwarSathi picks up every call in seconds, in Hindi, English, and Regional
                          language, so no lead ever goes to voicemail.
                        </p>
                      </div>
                    </div>
                    <div className="flex min-w-0 items-start gap-2 md:gap-5">
                      <GreenStar id="how-star-2" />
                      <div className="flex min-w-0 flex-1 flex-col gap-1 md:gap-1">
                        <h3 className="m-0 font-matter text-lg font-[525] leading-snug text-tx text-balance sm:text-xl md:text-[21px] md:leading-normal">
                          Qualifies And Books Automatically
                        </h3>
                        <p className="font-matter text-[15px] font-[425] leading-[155%] text-tx-tertiary sm:text-base sm:leading-[165%]">
                          It asks the right questions, checks interest, books appointments, and sends
                          follow-ups, like your best receptionist.
                        </p>
                      </div>
                    </div>
                    <div className="flex min-w-0 items-start gap-2 md:gap-5">
                      <GreenStar id="how-star-3" />
                      <div className="flex min-w-0 flex-1 flex-col gap-1 md:gap-1">
                        <h3 className="m-0 font-matter text-lg font-[525] leading-snug text-tx text-balance sm:text-xl md:text-[21px] md:leading-normal">
                          You Stay In Control
                        </h3>
                        <p className="font-matter text-[15px] font-[425] leading-[155%] text-tx-tertiary sm:text-base sm:leading-[165%]">
                          Every call, transcript, and outcome shows live on your dashboard. You decide
                          what happens next.
                        </p>
                      </div>
                    </div>
                  </div>
                  <div className="w-full">
                    <a
                      href="/login"
                      className="group relative inline-flex min-h-[40px] w-full max-w-full cursor-pointer touch-manipulation items-center justify-center overflow-hidden whitespace-normal rounded-full bg-sr-slate px-5 py-2.5 font-matter text-base font-[525] text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.4),inset_0_-2px_0_rgba(0,0,0,0.2)] transition-[background-color,box-shadow,color,transform] duration-350 ease-[cubic-bezier(0.2,0,0,1)] active:scale-[0.96] active:duration-150 sm:whitespace-nowrap"
                    >
                      <span
                        aria-hidden="true"
                        data-btn-glow
                        className="pointer-events-none absolute inset-0 rounded-full opacity-0 transition-opacity duration-300 ease-[cubic-bezier(0.2,0,0,1)] group-hover:opacity-100 bg-[radial-gradient(circle_80px_at_var(--gx)_var(--gy),rgba(255,255,255,0.16)_0%,transparent_100%)]"
                      />
                      <span className="relative z-10 flex items-center gap-2">Get Started</span>
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

                        <section className="scroll-mt-24 py-[clamp(5rem,9vw,8rem)]" id="industries">
          <div className="relative mx-auto w-[88%] md:w-10/12 2xl:max-w-width-mx">
            <div className="flex flex-col gap-10 md:gap-14">
              <div className="flex flex-col items-center text-center">
                <h2 className="m-0 w-full whitespace-pre-line text-center font-season text-[28px] font-[525] leading-[1.2] tracking-[-0.02em] text-tx md:text-[36px]">
                  One Platform For Every Business Call
                </h2>
              </div>

              <div className="grid grid-cols-1 gap-x-0 gap-y-10 md:grid-cols-3 md:gap-x-12 md:gap-y-16">
                <div className="flex flex-col gap-6">
                  <div
                    className="relative flex aspect-[368/169] w-full items-center justify-center overflow-hidden rounded-xl"
                    style={{ background: "linear-gradient(120deg,#e3cdf5 0%,#c3bcf1 50%,#a9c0f2 100%)" }}
                  >
                    <div
                      className="pointer-events-none absolute inset-0 opacity-30 mix-blend-overlay"
                      aria-hidden="true"
                      style={{
                        backgroundImage: `url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='160' height='160'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='2' stitchTiles='stitch'/><feColorMatrix type='saturate' values='0'/></filter><rect width='160' height='160' filter='url(%23n)' opacity='0.6'/></svg>")`,
                      }}
                    />
                    <svg
                      className="relative z-10"
                      width="92"
                      height="92"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="#ffffff"
                      strokeWidth="1.6"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                      style={{ filter: "drop-shadow(0 2px 7px rgba(90,70,140,0.25))" }}
                    >
                      <circle cx="12" cy="12" r="9.2" />
                      <ellipse cx="12" cy="12" rx="4.1" ry="9.2" />
                      <path d="M2.8 12h18.4" />
                      <path d="M12 9.4v5.2M9.4 12h5.2" />
                    </svg>
                  </div>
                  <div className="flex flex-col gap-3.5">
                    <h3 className="m-0 font-matter text-[20px] font-[525] leading-[1.3] tracking-[-0.3px] text-tx text-balance">
                      Calls That Convert
                    </h3>
                    <p className="m-0 font-matter text-[16px] font-[425] leading-[1.6] text-tx-tertiary text-pretty">
                      SwarSathi calls every lead in seconds, in Hindi, English, and Regional language.
                      Talk to leads before they go cold.
                    </p>
                  </div>
                  <div data-stack className="flex flex-col md:mt-0">
                    <div className="stack-row flex items-center justify-between gap-3 py-3 text-[16px] font-matter font-[425] leading-[1.55] tracking-[-0.14px] text-tx-secondary">
                      <span className="flex items-center gap-3">
                        <svg className="stack-row-icon shrink-0 text-tx-tertiary" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                          <path d="M20 16.9v2.4a2 2 0 0 1-2.2 2 19.7 19.7 0 0 1-8.6-3.1 19.4 19.4 0 0 1-6-6A19.7 19.7 0 0 1 .1 3.6 2 2 0 0 1 2.1 1.4h2.4a2 2 0 0 1 2 1.7c.1 1 .4 1.9.7 2.8a2 2 0 0 1-.5 2.1L5.6 9.2a16 16 0 0 0 6 6l1.2-1.1a2 2 0 0 1 2.1-.5c.9.3 1.8.6 2.8.7a2 2 0 0 1 1.7 2z" />
                        </svg>
                        <span>AutoCall</span>
                      </span>
                      <svg className="shrink-0 text-[#e6e6e6]" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <path d="M18.5 12H5M13 18c0 0 6-4.4 6-6s-6-6-6-6" />
                      </svg>
                    </div>
                    <div className="stack-row flex items-center justify-between gap-3 py-3 text-[16px] font-matter font-[425] leading-[1.55] tracking-[-0.14px] text-tx-secondary">
                      <span className="flex items-center gap-3">
                        <svg className="stack-row-icon shrink-0 text-tx-tertiary" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                          <rect x="9" y="2.5" width="6" height="11" rx="3" />
                          <path d="M5.5 10.5a6.5 6.5 0 0 0 13 0M12 17v4M8.5 21h7" />
                        </svg>
                        <span>Voice Agents</span>
                      </span>
                      <svg className="shrink-0 text-[#e6e6e6]" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <path d="M18.5 12H5M13 18c0 0 6-4.4 6-6s-6-6-6-6" />
                      </svg>
                    </div>
                    <div className="stack-row flex items-center justify-between gap-3 py-3 text-[16px] font-matter font-[425] leading-[1.55] tracking-[-0.14px] text-tx-secondary">
                      <span className="flex items-center gap-3">
                        <svg className="stack-row-icon shrink-0 text-tx-tertiary" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                          <path d="M4 9a8 8 0 0 1 14-3l2 2M20 4v4h-4" />
                          <path d="M20 15a8 8 0 0 1-14 3l-2-2M4 20v-4h4" />
                        </svg>
                        <span>Follow-up Calls</span>
                      </span>
                      <svg className="shrink-0 text-[#e6e6e6]" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <path d="M18.5 12H5M13 18c0 0 6-4.4 6-6s-6-6-6-6" />
                      </svg>
                    </div>
                    <div className="stack-row flex items-center justify-between gap-3 py-3 text-[16px] font-matter font-[425] leading-[1.55] tracking-[-0.14px] text-tx-secondary">
                      <span className="flex items-center gap-3">
                        <svg className="stack-row-icon shrink-0 text-tx-tertiary" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                          <path d="M18 9a6 6 0 1 0-12 0c0 6-2 7-2 7h16s-2-1-2-7" />
                          <path d="M10.5 20a2 2 0 0 0 3 0" />
                        </svg>
                        <span>Reminder Calls</span>
                      </span>
                      <svg className="shrink-0 text-[#e6e6e6]" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <path d="M18.5 12H5M13 18c0 0 6-4.4 6-6s-6-6-6-6" />
                      </svg>
                    </div>
                  </div>
                </div>

                <div className="flex flex-col gap-6">
                  <div
                    className="relative flex aspect-[368/169] w-full items-center justify-center overflow-hidden rounded-xl"
                    style={{ background: "linear-gradient(120deg,#f8d3ab 0%,#ef9a55 55%,#dd6f2e 100%)" }}
                  >
                    <div
                      className="pointer-events-none absolute inset-0 opacity-30 mix-blend-overlay"
                      aria-hidden="true"
                      style={{
                        backgroundImage: `url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='160' height='160'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='2' stitchTiles='stitch'/><feColorMatrix type='saturate' values='0'/></filter><rect width='160' height='160' filter='url(%23n)' opacity='0.6'/></svg>")`,
                      }}
                    />
                    <svg
                      className="relative z-10"
                      width="92"
                      height="92"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="#ffffff"
                      strokeWidth="1.6"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                      style={{ filter: "drop-shadow(0 2px 7px rgba(150,70,20,0.25))" }}
                    >
                      <rect x="9" y="2.5" width="6" height="11" rx="3" />
                      <path d="M5.5 10.5a6.5 6.5 0 0 0 13 0M12 17v4M8.5 21h7" />
                    </svg>
                  </div>
                  <div className="flex flex-col gap-3.5">
                    <h3 className="m-0 font-matter text-[20px] font-[525] leading-[1.3] tracking-[-0.3px] text-tx text-balance">
                      Voices That Sound Human
                    </h3>
                    <p className="m-0 font-matter text-[16px] font-[425] leading-[1.6] text-tx-tertiary text-pretty">
                      Natural voices trained for Indian businesses, delivering clear conversations in
                      every language your customers speak.
                    </p>
                  </div>
                  <div data-stack className="flex flex-col md:mt-0">
                    <div className="stack-row flex items-center justify-between gap-3 py-3 text-[16px] font-matter font-[425] leading-[1.55] tracking-[-0.14px] text-tx-secondary">
                      <span className="flex items-center gap-3">
                        <svg className="stack-row-icon shrink-0 text-tx-tertiary" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                          <path d="M3 10v4M7 7v10M11 4v16M15 7v10M19 9v6M21 10v4" />
                        </svg>
                        <span>Natural Voices</span>
                      </span>
                      <svg className="shrink-0 text-[#e6e6e6]" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <path d="M18.5 12H5M13 18c0 0 6-4.4 6-6s-6-6-6-6" />
                      </svg>
                    </div>
                    <div className="stack-row flex items-center justify-between gap-3 py-3 text-[16px] font-matter font-[425] leading-[1.55] tracking-[-0.14px] text-tx-secondary">
                      <span className="flex items-center gap-3">
                        <svg className="stack-row-icon shrink-0 text-tx-tertiary" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                          <path d="M6 2.5h8l4 4V20a1.5 1.5 0 0 1-1.5 1.5H6A1.5 1.5 0 0 1 4.5 20V4A1.5 1.5 0 0 1 6 2.5z" />
                          <path d="M14 2.5v4h4M8 11h7M8 15h7" />
                        </svg>
                        <span>Accurate Transcripts</span>
                      </span>
                      <svg className="shrink-0 text-[#e6e6e6]" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <path d="M18.5 12H5M13 18c0 0 6-4.4 6-6s-6-6-6-6" />
                      </svg>
                    </div>
                    <div className="stack-row flex items-center justify-between gap-3 py-3 text-[16px] font-matter font-[425] leading-[1.55] tracking-[-0.14px] text-tx-secondary">
                      <span className="flex items-center gap-3">
                        <svg className="stack-row-icon shrink-0 text-tx-tertiary" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                          <circle cx="12" cy="12" r="9" />
                          <path d="M3 12h18M12 3c2.6 2.6 2.6 15 0 18M12 3c-2.6 2.6-2.6 15 0 18" />
                        </svg>
                        <span>Regional Language Support</span>
                      </span>
                      <svg className="shrink-0 text-[#e6e6e6]" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <path d="M18.5 12H5M13 18c0 0 6-4.4 6-6s-6-6-6-6" />
                      </svg>
                    </div>
                    <div className="stack-row flex items-center justify-between gap-3 py-3 text-[16px] font-matter font-[425] leading-[1.55] tracking-[-0.14px] text-tx-secondary">
                      <span className="flex items-center gap-3">
                        <svg className="stack-row-icon shrink-0 text-tx-tertiary" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                          <path d="M8 6h12M8 12h12M8 18h12" />
                          <circle cx="4" cy="6" r="1" />
                          <circle cx="4" cy="12" r="1" />
                          <circle cx="4" cy="18" r="1" />
                        </svg>
                        <span>Call Summaries</span>
                      </span>
                      <svg className="shrink-0 text-[#e6e6e6]" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <path d="M18.5 12H5M13 18c0 0 6-4.4 6-6s-6-6-6-6" />
                      </svg>
                    </div>
                  </div>
                </div>

                <div className="flex flex-col gap-6">
                  <div
                    className="relative flex aspect-[368/169] w-full items-center justify-center overflow-hidden rounded-xl"
                    style={{ background: "linear-gradient(120deg,#dcefc6 0%,#b4dd92 55%,#82c46a 100%)" }}
                  >
                    <div
                      className="pointer-events-none absolute inset-0 opacity-30 mix-blend-overlay"
                      aria-hidden="true"
                      style={{
                        backgroundImage: `url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='160' height='160'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='2' stitchTiles='stitch'/><feColorMatrix type='saturate' values='0'/></filter><rect width='160' height='160' filter='url(%23n)' opacity='0.6'/></svg>")`,
                      }}
                    />
                    <svg
                      className="relative z-10"
                      width="92"
                      height="92"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="#ffffff"
                      strokeWidth="1.6"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                      style={{ filter: "drop-shadow(0 2px 7px rgba(50,110,50,0.25))" }}
                    >
                      <path d="M12 3l7 2.5v5c0 4.6-3 8.1-7 10.5-4-2.4-7-5.9-7-10.5v-5z" />
                      <path d="m8.6 12 2.4 2.4 4.4-4.4" />
                    </svg>
                  </div>
                  <div className="flex flex-col gap-3.5">
                    <h3 className="m-0 font-matter text-[20px] font-[525] leading-[1.3] tracking-[-0.3px] text-tx text-balance">
                      Built To Handle Every Call
                    </h3>
                    <p className="m-0 font-matter text-[16px] font-[425] leading-[1.6] text-tx-tertiary text-pretty">
                      A calling platform built to handle every lead, so your team can focus on closing,
                      not chasing.
                    </p>
                  </div>
                  <div data-stack className="flex flex-col md:mt-0">
                    <div className="stack-row flex items-baseline justify-between py-3">
                      <span className="font-matter text-[16px] font-[425] leading-[1.55] text-tx-tertiary">
                        answer time
                      </span>
                      <span className="font-matter text-[20px] font-[525] leading-[1.3] tracking-[-0.5px] text-tx [font-variant-numeric:tabular-nums]">
                        &lt;2 sec
                      </span>
                    </div>
                    <div className="stack-row flex items-baseline justify-between py-3">
                      <span className="font-matter text-[16px] font-[425] leading-[1.55] text-tx-tertiary">
                        languages
                      </span>
                      <span className="font-matter text-[20px] font-[525] leading-[1.3] tracking-[-0.5px] text-tx [font-variant-numeric:tabular-nums]">
                        3+
                      </span>
                    </div>
                    <div className="stack-row flex items-baseline justify-between py-3">
                      <span className="font-matter text-[16px] font-[425] leading-[1.55] text-tx-tertiary">
                        available
                      </span>
                      <span className="font-matter text-[20px] font-[525] leading-[1.3] tracking-[-0.5px] text-tx [font-variant-numeric:tabular-nums]">
                        24x7
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              <div className="flex justify-center">
                <a
                  href="/login"
                  className="group relative inline-flex min-h-[40px] w-auto max-w-full cursor-pointer touch-manipulation items-center justify-center overflow-hidden whitespace-normal rounded-full bg-sr-slate px-5 py-2.5 font-matter text-base font-[525] text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.4),inset_0_-2px_0_rgba(0,0,0,0.2)] transition-[background-color,box-shadow,color,transform] duration-350 ease-[cubic-bezier(0.2,0,0,1)] active:scale-[0.96] active:duration-150 sm:whitespace-nowrap"
                >
                  <span
                    aria-hidden="true"
                    data-btn-glow
                    className="pointer-events-none absolute inset-0 rounded-full opacity-0 transition-opacity duration-300 ease-[cubic-bezier(0.2,0,0,1)] group-hover:opacity-100 bg-[radial-gradient(circle_80px_at_var(--gx)_var(--gy),rgba(255,255,255,0.16)_0%,transparent_100%)]"
                  />
                  <span className="relative z-10 flex items-center gap-2">Start With SwarSathi</span>
                </a>
              </div>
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

  var demoTabs=document.querySelectorAll('[data-demo-tab]');
  var demoPanels=document.querySelectorAll('[data-demo-panel]');
  var demoMobileLabel=document.querySelector('[data-demo-mobile-label]');
  function selectDemoTab(key){
    var label='';
    for(var a=0;a<demoTabs.length;a++){
      var match=demoTabs[a].getAttribute('data-demo-tab')===key;
      demoTabs[a].setAttribute('aria-selected',match?'true':'false');
      if(match)label=demoTabs[a].textContent.replace(/\s+/g,' ').trim();
    }
    for(var b=0;b<demoPanels.length;b++){demoPanels[b].classList.toggle('is-active',demoPanels[b].getAttribute('data-demo-panel')===key);}
    if(demoMobileLabel&&label)demoMobileLabel.textContent=label;
  }
  for(var d=0;d<demoTabs.length;d++){
    (function(btn){
      btn.addEventListener('click',function(){selectDemoTab(btn.getAttribute('data-demo-tab'));});
      btn.addEventListener('keydown',function(e){
        if(e.key==='ArrowRight'||e.key==='ArrowLeft'){
          e.preventDefault();
          var idx=Array.prototype.indexOf.call(demoTabs,btn);
          var next=e.key==='ArrowRight'?(idx+1)%demoTabs.length:(idx-1+demoTabs.length)%demoTabs.length;
          demoTabs[next].focus();
          selectDemoTab(demoTabs[next].getAttribute('data-demo-tab'));
        }
      });
    })(demoTabs[d]);
  }

  var demoMobileToggle=document.querySelector('[data-demo-mobile-toggle]');
  var demoMobileMenu=document.querySelector('[data-demo-mobile-menu]');
  var demoMobileOpts=document.querySelectorAll('[data-demo-mobile-option]');
  function closeDemoMenu(){if(demoMobileMenu)demoMobileMenu.classList.remove('is-open');if(demoMobileToggle)demoMobileToggle.setAttribute('aria-expanded','false');}
  if(demoMobileToggle&&demoMobileMenu){
    demoMobileToggle.addEventListener('click',function(e){
      e.stopPropagation();
      var open=demoMobileMenu.classList.contains('is-open');
      if(open){closeDemoMenu();}else{demoMobileMenu.classList.add('is-open');demoMobileToggle.setAttribute('aria-expanded','true');}
    });
    for(var mo=0;mo<demoMobileOpts.length;mo++){
      (function(o){
        o.addEventListener('click',function(e){e.stopPropagation();selectDemoTab(o.getAttribute('data-demo-mobile-option'));closeDemoMenu();});
      })(demoMobileOpts[mo]);
    }
    document.addEventListener('click',closeDemoMenu);
  }

  var cwRow=document.querySelector('[data-cw-row]');
  if(cwRow){
    var cwCols=Array.prototype.slice.call(cwRow.querySelectorAll('[data-cw-col]'));
    function cwActivate(target){
      for(var ca=0;ca<cwCols.length;ca++){
        var on=cwCols[ca]===target;
        if(on){cwCols[ca].setAttribute('data-active','true');}else{cwCols[ca].removeAttribute('data-active');}
        cwCols[ca].setAttribute('aria-expanded',on?'true':'false');
      }
    }
    for(var cc=0;cc<cwCols.length;cc++){
      (function(col,idx){
        col.addEventListener('click',function(){ if(!col.hasAttribute('data-active'))cwActivate(col); });
        col.addEventListener('keydown',function(e){
          if(e.key==='Enter'||e.key===' '){e.preventDefault();cwActivate(col);}
          else if(e.key==='ArrowRight'){e.preventDefault();var nx=cwCols[Math.min(idx+1,cwCols.length-1)];nx.focus();cwActivate(nx);}
          else if(e.key==='ArrowLeft'){e.preventDefault();var pv=cwCols[Math.max(idx-1,0)];pv.focus();cwActivate(pv);}
        });
      })(cwCols[cc],cc);
    }
  }
}
if(document.readyState==='loading'){document.addEventListener('DOMContentLoaded',init);}else{init();}
})();`,
        }}
      />
    </div>
  );
}
