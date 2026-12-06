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

export default function LandingPage() {
  return (
    <div className={`${styles.landing} ${bodyFont.variable} ${displayFont.variable}`} id="top">
      <header className={styles.header}>
        <div className={`${styles.container} ${styles.headerInner}`}>
          <a href="#top" className={styles.logo} aria-label="SwarSathi home">
            SwarSathi
          </a>

          <nav className={styles.navLinks} aria-label="Primary">
            <a className={styles.navLink} href="#features">
              Products
            </a>
            <a className={styles.navLink} href="#how">
              Developers
            </a>
            <a className={styles.navLink} href="#industries">
              Resources
            </a>
            <a className={styles.navLink} href="#contact">
              Company
            </a>
          </nav>

          <div className={styles.headerActions}>
            <a href="/dashboard" className={`${styles.btn} ${styles.btnDark} ${styles.btnSmall}`}>
              Go to Dashboard
            </a>
            <a href="#contact" className={`${styles.btn} ${styles.btnOutline} ${styles.btnSmall}`}>
              Contact Us
            </a>
          </div>

          <input
            id="nav-toggle"
            type="checkbox"
            className={styles.navToggle}
            aria-label="Toggle navigation menu"
          />
          <label htmlFor="nav-toggle" className={styles.navBurger} aria-label="Toggle navigation menu">
            <span />
            <span />
            <span />
          </label>

          <div className={styles.mobileMenu}>
            <div className={styles.mobileMenuInner}>
              <a className={styles.mobileLink} href="#features">
                Products
              </a>
              <a className={styles.mobileLink} href="#how">
                Developers
              </a>
              <a className={styles.mobileLink} href="#industries">
                Resources
              </a>
              <a className={styles.mobileLink} href="#contact">
                Company
              </a>
              <div className={styles.mobileActions}>
                <a href="/dashboard" className={`${styles.btn} ${styles.btnDark}`}>
                  Go to Dashboard
                </a>
                <a href="#contact" className={`${styles.btn} ${styles.btnOutline}`}>
                  Contact Us
                </a>
              </div>
            </div>
          </div>
        </div>
      </header>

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
