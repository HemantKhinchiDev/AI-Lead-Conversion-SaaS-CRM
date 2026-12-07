import type { Metadata } from "next";
import { Instrument_Sans, Instrument_Serif } from "next/font/google";

import styles from "./landing.module.css";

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
  { label: "Real Estate", variant: styles.brandSerif },
  { label: "Clinics", variant: styles.brandCaps },
  { label: "Coaching", variant: styles.brandSerif },
  { label: "Salons", variant: styles.brandWide },
  { label: "Shops", variant: styles.brandBold },
  { label: "Services", variant: styles.brandMono },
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

const gradientCards: { tone: string; icon: IconName; title: string; body: string }[] = [
  {
    tone: styles.gradientPurple,
    icon: "phone",
    title: "Sales teams",
    body: "Call every new enquiry before it goes cold.",
  },
  {
    tone: styles.gradientOrange,
    icon: "mic",
    title: "Service businesses",
    body: "Follow up on bookings, quotes, and reminders.",
  },
  {
    tone: styles.gradientGreen,
    icon: "check",
    title: "Growing brands",
    body: "Keep every conversation on record and on track.",
  },
];

const footerColumns = [
  {
    title: "Products",
    href: "#features",
    links: ["AI Calling Agent", "Lead Qualification", "Follow-ups", "Campaigns", "Analytics"],
  },
  {
    title: "APIs",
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

function Wordmark({ className }: { className: string }) {
  return (
    <svg
      viewBox="0 0 113 16"
      className={`${className} overflow-visible`}
      fill="currentColor"
      aria-hidden="true"
      focusable="false"
    >
      <text
        x="0"
        y="8"
        dominantBaseline="central"
        fontFamily="var(--font-body), Matter, sans-serif"
        fontSize="16"
        fontWeight="600"
        letterSpacing="-0.6"
        textLength="113"
        lengthAdjust="spacing"
      >
        swarsathi
      </text>
    </svg>
  );
}

export default function LandingPage() {
  return (
    <div className={`${styles.landing} ${bodyFont.variable} ${displayFont.variable}`} id="top">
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
              <Wordmark className="h-4 w-[113px]" />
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
            <Wordmark className="h-4 w-[101px]" />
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

      <main>
        <section className={styles.hero}>
          <div className={`${styles.container} ${styles.heroInner}`}>
            <span className={styles.motif}>
              <Motif />
            </span>
            <span className={styles.eyebrow}>AI voice agent for growing businesses</span>
            <h1 className={styles.heroTitle}>
              AI Calling Agent
              <br />
              for Every Business
            </h1>
            <p className={styles.heroLead}>
              SwarSathi calls your leads in Hindi, English, and regional languages,
              <br className={styles.breakDesktop} /> qualifies every conversation, and hands your
              team the ones ready to buy.
            </p>
            <div className={styles.heroActions}>
              <a href="/login" className={`${styles.btn} ${styles.btnDark}`}>
                Sign up
                <Icon name="arrow" size={16} />
              </a>
              <a href="#contact" className={`${styles.btn} ${styles.btnOutline}`}>
                Contact Us
              </a>
            </div>
          </div>
        </section>

        <section className={styles.logoStrip} aria-label="Businesses that use SwarSathi">
          <div className={`${styles.container} ${styles.logoStripInner}`}>
            <span className={styles.logoLabel}>India builds with SwarSathi</span>
            <div className={styles.logoRow}>
              {businesses.map((business) => (
                <span key={business.label} className={`${styles.brand} ${business.variant}`}>
                  {business.label}
                </span>
              ))}
            </div>
          </div>
        </section>

        <section className={styles.section} id="features">
          <div className={styles.container}>
            <div className={styles.sectionHead}>
              <span className={styles.kicker}>What SwarSathi does</span>
              <h2 className={styles.sectionTitle}>
                One agent.
                <br />
                Every conversation.
              </h2>
            </div>
            <div className={styles.cardGrid}>
              {features.map((feature) => (
                <article key={feature.title} className={styles.card}>
                  <span className={styles.cardIcon}>
                    <Icon name={feature.icon} size={24} />
                  </span>
                  <h3 className={styles.cardTitle}>{feature.title}</h3>
                  <p className={styles.cardBody}>{feature.body}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className={styles.section} id="how">
          <div className={styles.container}>
            <div className={styles.sectionHead}>
              <span className={styles.kicker}>How it works</span>
              <h2 className={styles.sectionTitle}>
                From first ring
                <br />
                to booked follow-up
              </h2>
            </div>
            <div className={styles.steps}>
              {steps.map((step) => (
                <article key={step.n} className={styles.step}>
                  <span className={styles.stepNum}>{step.n}</span>
                  <h3 className={styles.stepTitle}>{step.title}</h3>
                  <p className={styles.stepBody}>{step.body}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className={styles.section} id="industries">
          <div className={styles.container}>
            <div className={styles.sectionHead}>
              <span className={styles.kicker}>Built for every business</span>
              <h2 className={styles.sectionTitle}>
                One platform.
                <br />
                Every kind of team.
              </h2>
              <p className={styles.sectionLead}>
                From real estate to clinics, coaching, salons, shops, and local services. If you
                talk to leads, SwarSathi can call them.
              </p>
            </div>
            <div className={styles.gradientGrid}>
              {gradientCards.map((card) => (
                <article key={card.title} className={`${styles.gradientCard} ${card.tone}`}>
                  <span className={styles.gradientIcon}>
                    <Icon name={card.icon} size={46} strokeWidth={1.5} />
                  </span>
                  <h3 className={styles.gradientTitle}>{card.title}</h3>
                  <p className={styles.gradientBody}>{card.body}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className={styles.ctaSection} id="contact">
          <div className={styles.container}>
            <div className={styles.ctaPanel}>
              <span className={styles.ctaGlow} aria-hidden="true" />
              <h2 className={styles.ctaTitle}>
                Ready to answer
                <br />
                every lead?
              </h2>
              <p className={styles.ctaLead}>
                Book a free demo and watch SwarSathi call, qualify, and hand over a hot lead, live.
              </p>
              <div className={styles.ctaActions}>
                <a href="/login" className={`${styles.btn} ${styles.btnLight}`}>
                  Sign up
                </a>
                <a href="#contact" className={`${styles.btn} ${styles.btnGhostLight}`}>
                  Contact Us
                </a>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className={styles.footer} id="footer">
        <div className={styles.container}>
          <div className={styles.footerGrid}>
            {footerColumns.map((column) => (
              <div key={column.title}>
                <h2 className={styles.footerColHead}>{column.title}</h2>
                <ul className={styles.footerLinks}>
                  {column.links.map((link) => (
                    <li key={link}>
                      <a className={styles.footerLink} href={column.href}>
                        {link}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          <div className={styles.footerMeta}>
            <span>© 2026 SwarSathi. All rights reserved.</span>
            <span>Hindi, English, and regional languages</span>
          </div>
        </div>
        <div className={styles.footerWordmark} aria-hidden="true">
          <span>swarsathi</span>
        </div>
      </footer>
    </div>
  );
}
