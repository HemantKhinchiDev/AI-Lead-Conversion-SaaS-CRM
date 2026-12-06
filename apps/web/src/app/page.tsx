import type { Metadata } from "next";
import { Instrument_Sans, Instrument_Serif } from "next/font/google";

import styles from "./landing.module.css";

const bodyFont = Instrument_Sans({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-body",
});

const displayFont = Instrument_Serif({
  subsets: ["latin"],
  weight: "400",
  display: "swap",
  variable: "--font-display",
});

export const metadata: Metadata = {
  title: "SwarSathi — Your AI Calling Partner for Every Lead",
  description:
    "SwarSathi is an AI voice agent for growing businesses. It calls leads in Hindi, English, and regional languages, qualifies interest, and hands hot leads to your team.",
  keywords: [
    "AI calling",
    "lead qualification",
    "voice agent",
    "business",
    "clinics",
    "coaching",
    "salons",
    "local services",
    "SwarSathi",
  ],
  openGraph: {
    title: "SwarSathi — Your AI Calling Partner for Every Lead",
    description:
      "An AI voice agent for any business. Calls leads in Hindi, English, and regional languages, then hands the interested ones to your team.",
    type: "website",
  },
};

type IconName =
  | "arrow"
  | "check"
  | "phone"
  | "globe"
  | "target"
  | "doc"
  | "shield"
  | "sync";

function Icon({ name, size = 20 }: { name: IconName; size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.7}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {name === "arrow" && (
        <>
          <path d="M5 12h14" />
          <path d="m13 6 6 6-6 6" />
        </>
      )}
      {name === "check" && <path d="m5 12 4 4L19 6" />}
      {name === "phone" && (
        <path d="M6.6 3h-.5A2.1 2.1 0 0 0 4 5.1c0 8 6 14 14 14a2.1 2.1 0 0 0 2.1-2.1v-.5a1.6 1.6 0 0 0-1.3-1.6l-2.6-.5a1.6 1.6 0 0 0-1.6.6l-.9 1.2a13 13 0 0 1-4.8-4.8l1.2-.9a1.6 1.6 0 0 0 .6-1.6l-.5-2.6A1.6 1.6 0 0 0 6.6 3Z" />
      )}
      {name === "globe" && (
        <>
          <circle cx="12" cy="12" r="9" />
          <path d="M3 12h18M12 3c2.5 2.5 2.5 15 0 18M12 3c-2.5 2.5-2.5 15 0 18" />
        </>
      )}
      {name === "target" && (
        <>
          <circle cx="12" cy="12" r="8" />
          <circle cx="12" cy="12" r="3.5" />
          <path d="M12 2v3M12 19v3M2 12h3M19 12h3" />
        </>
      )}
      {name === "doc" && (
        <>
          <path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8Z" />
          <path d="M14 3v5h5M8.5 13h7M8.5 16.5h4.5" />
        </>
      )}
      {name === "shield" && (
        <>
          <path d="M12 3 5 6v5.5c0 4.2 2.9 7.7 7 9.5 4.1-1.8 7-5.3 7-9.5V6Z" />
          <path d="m9.2 12 2 2 3.6-3.8" />
        </>
      )}
      {name === "sync" && (
        <>
          <path d="M20 7h-5.5a4.5 4.5 0 0 0-4.2 2.9M4 17h5.5a4.5 4.5 0 0 0 4.2-2.9" />
          <path d="m17 4 3 3-3 3M7 20l-3-3 3-3" />
        </>
      )}
    </svg>
  );
}

function Logo() {
  return (
    <>
      <span className={styles.logoMark} aria-hidden="true">
        <svg
          width="17"
          height="17"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
        >
          <path d="M4 10v4M8.5 7v10M13 4v16M17.5 8v8M22 10v4" />
        </svg>
      </span>
      <span className={styles.logoWord}>
        SwarSathi<span className={styles.logoTag}>AI</span>
      </span>
    </>
  );
}

const navLinks = [
  { label: "Problem", href: "#problem" },
  { label: "How It Works", href: "#how" },
  { label: "Features", href: "#features" },
  { label: "Languages", href: "#languages" },
  { label: "Pricing", href: "#pricing" },
  { label: "FAQ", href: "#faq" },
];

const heroFacts = [
  "Consent-first calling",
  "Hindi, English, and regional languages",
  "Transcripts for every call",
];

const industries = [
  { name: "Clinics", desc: "Appointments and follow-ups" },
  { name: "Coaching", desc: "Admission enquiries" },
  { name: "Salons", desc: "Bookings and reminders" },
  { name: "Local services", desc: "Quote requests" },
];

const waveBars = [30, 55, 42, 70, 48, 82, 58, 40, 74, 52, 88, 62, 44, 68, 50, 80, 46, 64, 38, 58];
const composerBars = [40, 72, 52, 90, 60, 78, 46];

const painPoints = [
  {
    title: "The first response decides",
    body: "Interested customers rarely wait. A delayed callback often means the enquiry has already moved to another business.",
  },
  {
    title: "Too many leads, too little time",
    body: "Your team is busy serving customers. New enquiries sit untouched for hours and quietly lose momentum.",
  },
  {
    title: "Language becomes a barrier",
    body: "Leads who are comfortable only in a regional language drop off when the follow-up is English-only.",
  },
  {
    title: "Follow-ups fall through",
    body: "Without a clear record of who called whom, promising leads slip away between one day and the next.",
  },
];

const steps = [
  {
    title: "Capture leads",
    body: "Import leads from a spreadsheet or connect your forms and CRM.",
  },
  {
    title: "Verify consent",
    body: "Approved, opted-in leads only. Suppression lists are applied before every call.",
  },
  {
    title: "AI calls and qualifies",
    body: "SwarSathi calls, follows up, and scores interest in the lead's own language.",
  },
  {
    title: "Your team closes",
    body: "Hot leads land with your team alongside a transcript and a clear summary.",
  },
];

const reasons = [
  {
    title: "Ready to use",
    body: "No coding required. Unlike developer APIs, SwarSathi is ready from day one.",
  },
  {
    title: "Hindi, English, and regional languages",
    body: "Speak to every customer in the language they are most comfortable with.",
  },
  {
    title: "Calls every lead",
    body: "Every approved lead gets a call, so no follow-up slips through.",
  },
  {
    title: "Available 24x7",
    body: "Calls continue after business hours, on weekends, and during peak enquiry periods.",
  },
  {
    title: "Summary and callback tracking",
    body: "Every call ends with a summary and a clear record of who needs a callback.",
  },
  {
    title: "Built for Indian businesses",
    body: "Real estate, clinics, coaching, salons, shops, and local services, all on one platform.",
  },
];

const inclusions = [
  "AI voice agent",
  "Hindi, English, and regional languages",
  "Smart lead scoring",
  "Call transcripts and summaries",
  "Consent-first calling",
  "Sheets and CRM sync",
  "Dedicated onboarding",
  "Priority support",
];

const languages = [
  {
    name: "Hindi",
    code: "HI",
    desc: "Natural, clear conversations with customers who prefer Hindi.",
  },
  {
    name: "English",
    code: "EN",
    desc: "A polished, professional tone for English-first customers.",
  },
  {
    name: "Regional languages",
    code: "REG",
    desc: "Support for customers who prefer their local language.",
  },
];

const faqs = [
  {
    q: "Which languages can SwarSathi speak?",
    a: "SwarSathi supports Hindi, English, and regional languages today. The agent keeps the conversation natural and can switch mid-call when the lead prefers.",
  },
  {
    q: "How do you prevent calling people who did not consent?",
    a: "Calling eligibility is decided by the backend, not the AI. A lead is only called when consent evidence is present and the number is not on a suppression or opt-out list.",
  },
  {
    q: "Can I import my existing leads?",
    a: "Yes. You can import leads from Excel or CSV, or sync them from a spreadsheet, form, or CRM connection. Duplicates are checked before any call is queued.",
  },
  {
    q: "What happens after an AI call?",
    a: "Each call produces a transcript, a short summary, and a qualification score. Interested leads move to your team for a follow-up, along with the full context.",
  },
  {
    q: "What does SwarSathi cost?",
    a: "Pricing depends on call volume, the languages you use, and the integrations you need. Book a demo and we will prepare a plan around your team's workflow.",
  },
];

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map((faq) => ({
    "@type": "Question",
    name: faq.q,
    acceptedAnswer: {
      "@type": "Answer",
      text: faq.a,
    },
  })),
};

export default function LandingPage() {
  return (
    <div
      id="top"
      className={`${styles.landing} ${bodyFont.variable} ${displayFont.variable}`}
    >
      <div className={styles.announce}>
        <div className={styles.announceInner}>
          AI calling for any business
          <a href="#demo" className={styles.announceLink}>
            Get Free Demo
          </a>
        </div>
      </div>

      <header className={styles.nav}>
        <div className={`${styles.container} ${styles.navInner}`}>
          <a href="#top" className={styles.logo} aria-label="SwarSathi home">
            <Logo />
          </a>
          <nav className={styles.navLinks} aria-label="Primary">
            {navLinks.map((link) => (
              <a key={link.href} href={link.href} className={styles.navLink}>
                {link.label}
              </a>
            ))}
          </nav>
          <div className={styles.navActions}>
            <a href="/login" className={styles.navLogin}>
              Log in
            </a>
            <a href="#demo" className={`${styles.btn} ${styles.btnDark} ${styles.btnSmall}`}>
              Get Free Demo
            </a>
          </div>
        </div>
      </header>

      <main className={styles.main}>
        <section className={styles.hero} aria-labelledby="hero-title">
          <div className={`${styles.container} ${styles.heroInner}`}>
            <span className={styles.eyebrow}>
              <span className={styles.eyebrowDot} />
              AI voice agent for any business
            </span>
            <h1 id="hero-title" className={styles.heroTitle}>
              Your AI Calling Partner for Every Lead
            </h1>
            <p className={styles.heroLead}>
              SwarSathi calls your leads in Hindi, English, and regional
              languages, understands what they need, and hands only the
              interested ones to your team.
            </p>
            <div className={styles.heroActions}>
              <a href="#demo" className={`${styles.btn} ${styles.btnDark}`}>
                Get Free Demo
              </a>
              <a href="#how" className={`${styles.btn} ${styles.btnOutline}`}>
                See How It Works
              </a>
            </div>
            <div className={styles.heroFacts}>
              {heroFacts.map((fact) => (
                <span key={fact} className={styles.fact}>
                  <span className={styles.factDot} />
                  {fact}
                </span>
              ))}
            </div>

            <div className={styles.demo} aria-hidden="true">
              <span className={`${styles.demoTag} ${styles.demoTagLeft}`}>
                <Icon name="phone" size={13} />
                Voice agent live
              </span>
              <span className={`${styles.demoTag} ${styles.demoTagRight}`}>
                English
              </span>
              <div className={styles.demoWindow}>
                <div className={styles.demoApp}>
                  <div className={`${styles.demoCol} ${styles.demoLead}`}>
                    <span className={styles.demoAvatar}>
                      <Icon name="phone" size={20} />
                    </span>
                    <span className={styles.demoLabel}>Incoming lead</span>
                    <div className={styles.demoLeadTitle}>New enquiry</div>
                    <div className={styles.demoLeadSub}>+91 ••••• 48210</div>
                    <div className={styles.tagRow}>
                      <span className={styles.tag}>New customer</span>
                      <span className={styles.tag}>Local area</span>
                      <span className={styles.tag}>First-time</span>
                    </div>
                    <div className={styles.tagRow}>
                      <span className={styles.tag}>Consent verified</span>
                    </div>
                  </div>

                  <div className={styles.demoChat}>
                    <div className={styles.demoChatTop}>
                      <span className={styles.live}>
                        <span className={styles.liveDot} />
                        Live call
                      </span>
                      <span className={styles.timer}>00:42</span>
                    </div>
                    <div className={styles.transcript}>
                      <p className={styles.bubbleAi}>
                        Hi! This is SwarSathi calling about your enquiry. Is now
                        a good time?
                      </p>
                      <p className={styles.bubbleLead}>
                        Yes, I would like to know more about your service.
                      </p>
                      <p className={styles.bubbleAi}>
                        Great. What budget range are you considering?
                      </p>
                      <p className={styles.bubbleLead}>
                        My budget is flexible for the right option.
                      </p>
                    </div>
                    <div className={styles.composer}>
                      <span className={styles.bars}>
                        {composerBars.map((height, index) => (
                          <span
                            key={index}
                            style={{
                              height: `${height}%`,
                              animationDelay: `${index * 0.08}s`,
                            }}
                          />
                        ))}
                      </span>
                      <span className={styles.composerText}>AI is listening</span>
                    </div>
                  </div>

                  <div className={`${styles.demoCol} ${styles.demoScore}`}>
                    <span className={styles.demoLabel}>Qualification</span>
                    <div className={styles.scoreRing}>
                      <span className={styles.scoreBig}>92</span>
                      <div>
                        <div className={styles.scoreKind}>Hot lead</div>
                        <div className={styles.scoreMeta}>Ready for a callback</div>
                      </div>
                    </div>
                    <div className={styles.scoreList}>
                      <div className={styles.scoreRow}>
                        <span>Budget</span>
                        <span>Flexible</span>
                      </div>
                      <div className={styles.scoreRow}>
                        <span>Location</span>
                        <span>Local area</span>
                      </div>
                      <div className={styles.scoreRow}>
                        <span>Timeline</span>
                        <span>This month</span>
                      </div>
                    </div>
                    <span className={styles.saved}>
                      <Icon name="check" size={14} />
                      Transcript saved
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className={styles.industries} aria-labelledby="industries-title">
          <div className={styles.container}>
            <div className={styles.industriesInner}>
              <div className={styles.industriesHead}>
                <span id="industries-title" className={styles.kicker}>
                  For any business
                </span>
                <p className={styles.industriesLead}>
                  Real estate, clinics, coaching, salons, shops, and local
                  services. If you talk to leads, SwarSathi can call them.
                </p>
              </div>
              <div className={styles.industriesList}>
                {industries.map((industry) => (
                  <div key={industry.name} className={styles.industry}>
                    <span className={styles.industryName}>{industry.name}</span>
                    <span className={styles.industryDesc}>{industry.desc}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section id="problem" className={styles.section}>
          <div className={styles.container}>
            <div className={styles.split}>
              <div>
                <div className={styles.sectionHead}>
                  <span className={styles.kicker}>The problem</span>
                  <h2 className={styles.sectionTitle}>Speed wins the customer.</h2>
                  <p className={styles.sectionLead}>
                    Your customers are ready to talk now. If no one answers in the
                    first few minutes, they call the next company on their list.
                  </p>
                </div>
                <div className={styles.problemMedia}>
                  <img
                    className={styles.problemImg}
                    src="https://images.unsplash.com/photo-1556761175-5973dc0f32e7?auto=format&fit=crop&w=1000&q=70"
                    alt="A team reviewing new leads together in a bright office"
                    width={1000}
                    height={750}
                    loading="lazy"
                  />
                  <div className={styles.problemQuote}>
                    The first response wins the conversation.
                  </div>
                </div>
              </div>
              <div className={styles.painList}>
                {painPoints.map((pain, index) => (
                  <div key={pain.title} className={styles.painItem}>
                    <span className={styles.painIndex}>
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <div>
                      <h3 className={styles.painTitle}>{pain.title}</h3>
                      <p className={styles.painBody}>{pain.body}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section id="how" className={`${styles.section} ${styles.sectionAlt}`}>
          <div className={styles.container}>
            <div className={styles.headRow}>
              <div className={styles.sectionHead}>
                <span className={styles.kicker}>How it works</span>
                <h2 className={styles.sectionTitle}>
                  From imported leads to booked conversations
                </h2>
                <p className={styles.sectionLead}>
                  SwarSathi handles the first conversation so your team can focus
                  on closing.
                </p>
              </div>
              <a href="#features" className={styles.textLink}>
                Explore the platform
                <Icon name="arrow" size={16} />
              </a>
            </div>
            <div className={styles.steps}>
              {steps.map((step, index) => (
                <div key={step.title} className={styles.step}>
                  <span className={styles.stepNum}>
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <h3 className={styles.stepTitle}>{step.title}</h3>
                  <p className={styles.stepBody}>{step.body}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="features" className={styles.section}>
          <div className={styles.container}>
            <div className={`${styles.sectionHead} ${styles.sectionHeadCenter}`}>
              <span className={styles.kicker}>Features</span>
              <h2 className={styles.sectionTitle}>
                Everything you need to convert more leads
              </h2>
              <p className={styles.sectionLead}>
                A complete AI calling layer built for growing businesses.
              </p>
            </div>
            <div className={styles.bento}>
              <article className={`${styles.card} ${styles.span4}`}>
                <span className={styles.cardIcon}>
                  <Icon name="phone" />
                </span>
                <h3 className={styles.cardTitle}>Natural AI voice</h3>
                <p className={styles.cardBody}>
                  Conversations that sound human, with the right pauses and tone
                  instead of a rigid, robotic script.
                </p>
                <div className={styles.featureVisual}>
                  <div className={styles.waveBars}>
                    {waveBars.map((height, index) => (
                      <span
                        key={index}
                        style={{
                          height: `${height}%`,
                          animationDelay: `${index * 0.07}s`,
                        }}
                      />
                    ))}
                  </div>
                  <span className={styles.featureVisualText}>
                    Sounds human, not scripted
                  </span>
                </div>
              </article>

              <article className={`${styles.card} ${styles.span2}`}>
                <span className={styles.cardIcon}>
                  <Icon name="globe" />
                </span>
                <h3 className={styles.cardTitle}>Multiple languages</h3>
                <p className={styles.cardBody}>
                  One agent speaks Hindi, English, and regional languages, and
                  adapts to what the lead prefers.
                </p>
                <div className={styles.chips}>
                  <span className={styles.chip}>Hindi</span>
                  <span className={styles.chip}>English</span>
                  <span className={styles.chip}>Regional</span>
                </div>
              </article>

              <article className={`${styles.card} ${styles.span2}`}>
                <span className={styles.cardIcon}>
                  <Icon name="target" />
                </span>
                <h3 className={styles.cardTitle}>Smart lead scoring</h3>
                <p className={styles.cardBody}>
                  Every call is scored using budget, location, and timeline
                  signals.
                </p>
                <div className={styles.scoreBadges}>
                  <span className={`${styles.badge} ${styles.badgeHot}`}>Hot</span>
                  <span className={`${styles.badge} ${styles.badgeWarm}`}>
                    Warm
                  </span>
                  <span className={`${styles.badge} ${styles.badgeCold}`}>Cold</span>
                </div>
              </article>

              <article className={`${styles.card} ${styles.span2}`}>
                <span className={styles.cardIcon}>
                  <Icon name="doc" />
                </span>
                <h3 className={styles.cardTitle}>Transcripts and summaries</h3>
                <p className={styles.cardBody}>
                  Each call comes with a full transcript and a short summary, so
                  nothing is left to memory.
                </p>
                <div className={styles.fauxDoc} aria-hidden="true">
                  <div className={styles.fauxLine} />
                  <div className={styles.fauxLine} />
                  <div className={`${styles.fauxLine} ${styles.fauxLineShort}`} />
                </div>
              </article>

              <article className={`${styles.card} ${styles.span2}`}>
                <span className={styles.cardIcon}>
                  <Icon name="shield" />
                </span>
                <h3 className={styles.cardTitle}>Consent-first calling</h3>
                <p className={styles.cardBody}>
                  Only approved leads are called, and opt-outs are enforced by
                  deterministic backend checks.
                </p>
                <div className={styles.chips}>
                  <span className={`${styles.chip} ${styles.chipAccent}`}>
                    Opt-outs respected
                  </span>
                </div>
              </article>

              <article className={`${styles.card} ${styles.span6} ${styles.syncCard}`}>
                <div className={styles.syncText}>
                  <span className={styles.cardIcon}>
                    <Icon name="sync" />
                  </span>
                  <h3 className={styles.cardTitle}>Sheets and CRM sync</h3>
                  <p className={styles.cardBody}>
                    Leads and call outcomes sync automatically, so there is no
                    manual data entry.
                  </p>
                </div>
                <div className={styles.syncChips}>
                  <span className={styles.chip}>Google Sheets</span>
                  <span className={styles.chip}>CRM</span>
                  <span className={styles.chip}>Webhooks</span>
                </div>
              </article>
            </div>
          </div>
        </section>

        <section
          id="languages"
          className={`${styles.section} ${styles.sectionAlt}`}
        >
          <div className={styles.container}>
            <div className={styles.langSplit}>
              <div>
                <span className={styles.kicker}>Languages</span>
                <h2 className={styles.sectionTitle}>
                  Speak to every lead in their language
                </h2>
                <p className={styles.sectionLead}>
                  SwarSathi keeps the conversation natural across Hindi, English,
                  and regional languages, and can switch mid-call when it helps.
                </p>
                <div className={styles.langList}>
                  {languages.map((language) => (
                    <div key={language.name} className={styles.langRow}>
                      <div>
                        <div className={styles.langName}>{language.name}</div>
                        <div className={styles.langDesc}>{language.desc}</div>
                      </div>
                      <span className={styles.langCode}>{language.code}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className={styles.langPreview} aria-hidden="true">
                <div className={styles.langPreviewHead}>
                  <span className={styles.live}>
                    <span className={styles.liveDot} />
                    Live conversation
                  </span>
                  <span className={styles.timer}>00:18</span>
                </div>
                <div className={styles.transcript}>
                  <p className={styles.bubbleAi}>
                    Hi, is this a good time to talk about your enquiry?
                  </p>
                  <p className={styles.bubbleLead}>
                    Yes, but I would prefer to continue in my local language.
                  </p>
                </div>
                <span className={styles.switchBadge}>
                  <Icon name="globe" size={13} />
                  SwarSathi switched to a regional language
                </span>
                <div className={styles.transcript}>
                  <p className={styles.bubbleAi}>
                    Of course. Let us continue in your preferred language.
                  </p>
                </div>
                <div className={styles.composer}>
                  <span className={styles.bars}>
                    {composerBars.map((height, index) => (
                      <span
                        key={index}
                        style={{
                          height: `${height}%`,
                          animationDelay: `${index * 0.08}s`,
                        }}
                      />
                    ))}
                  </span>
                  <span className={styles.composerText}>AI is speaking</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section id="why" className={styles.why}>
          <img
            className={styles.whyBg}
            src="https://images.unsplash.com/photo-1600880292203-757bb62b4baf?auto=format&fit=crop&w=1400&q=70"
            alt=""
            aria-hidden="true"
            width={1400}
            height={900}
            loading="lazy"
          />
          <div className={styles.whyShade} />
          <div className={`${styles.container} ${styles.whyInner}`}>
            <span className={styles.kicker}>Why SwarSathi</span>
            <h2 className={styles.whyTitle}>
              AI Calling Agent for Every Business — No Code, No Setup, Just
              Results
            </h2>
            <p className={styles.whyLead}>
              SwarSathi is built for business owners, not developers. Start
              calling your leads without code, without a long setup, and without
              missing a follow-up.
            </p>
            <div className={styles.pillars}>
              {reasons.map((reason, index) => (
                <div key={reason.title} className={styles.pillar}>
                  <span className={styles.pillarNum}>
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <h3 className={styles.pillarTitle}>{reason.title}</h3>
                  <p className={styles.pillarBody}>{reason.body}</p>
                </div>
              ))}
            </div>
            <div className={styles.whyCta}>
              <a href="#demo" className={`${styles.btn} ${styles.btnLight}`}>
                Get Free Demo
              </a>
            </div>
          </div>
        </section>

        <section id="pricing" className={styles.section}>
          <div className={styles.container}>
            <div className={styles.pricingPanel}>
              <div className={styles.pricingLeft}>
                <span className={styles.kicker}>Pricing</span>
                <h2 className={styles.sectionTitle}>
                  Custom pricing for every team.
                </h2>
                <p className={styles.sectionLead}>
                  Pricing depends on call volume, languages, and integrations.
                  Book a demo and we will shape a plan around your team.
                </p>
                <div className={styles.pricingActions}>
                  <a href="#demo" className={`${styles.btn} ${styles.btnDark}`}>
                    Book a Demo
                  </a>
                  <a href="#features" className={`${styles.btn} ${styles.btnSoft}`}>
                    See Features
                  </a>
                </div>
                <p className={styles.pricingNote}>
                  Every quote is tailored after a short demo. No numbers are shown
                  until we understand your workflow.
                </p>
              </div>
              <div className={styles.inclusions}>
                <div className={styles.inclusionsTitle}>
                  Included in every engagement
                </div>
                <ul className={styles.inclusionGrid}>
                  {inclusions.map((item) => (
                    <li key={item} className={styles.inclusion}>
                      <span className={styles.inclusionIcon}>
                        <Icon name="check" size={12} />
                      </span>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>

        <section id="faq" className={`${styles.section} ${styles.sectionAlt}`}>
          <div className={styles.container}>
            <div className={styles.faqSplit}>
              <div className={styles.sectionHead}>
                <span className={styles.kicker}>FAQ</span>
                <h2 className={styles.sectionTitle}>Questions, answered.</h2>
                <p className={styles.sectionLead}>
                  Everything you need to know before your first call.
                </p>
                <div className={styles.faqSideCta}>
                  <a
                    href="#demo"
                    className={`${styles.btn} ${styles.btnDark} ${styles.btnSmall}`}
                  >
                    Get Free Demo
                  </a>
                </div>
              </div>
              <div className={styles.faqList}>
                {faqs.map((faq) => (
                  <details key={faq.q} className={styles.faqItem}>
                    <summary>{faq.q}</summary>
                    <p className={styles.faqAnswer}>{faq.a}</p>
                  </details>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section id="demo" className={styles.cta}>
          <div className={styles.container}>
            <div className={styles.ctaPanel}>
              <div className={styles.ctaInner}>
                <span className={styles.eyebrow}>
                  <span className={styles.eyebrowDot} />
                  Ready when you are
                </span>
                <h2 className={styles.ctaTitle}>
                  Turn every enquiry into a real conversation.
                </h2>
                <p className={styles.ctaLead}>
                  Book a free demo and watch SwarSathi call, qualify, and hand
                  over a hot lead, live.
                </p>
                <div className={styles.ctaActions}>
                  <a
                    href="#top"
                    className={`${styles.btn} ${styles.btnLight}`}
                  >
                    Get Free Demo
                  </a>
                  <a
                    href="#pricing"
                    className={`${styles.btn} ${styles.btnGhostDark}`}
                  >
                    See Pricing
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className={styles.footer}>
        <div className={styles.container}>
          <div className={styles.footerGrid}>
            <div className={styles.footerBrand}>
              <a href="#top" className={styles.logo} aria-label="SwarSathi home">
                <Logo />
              </a>
              <p className={styles.footerTag}>
                Your AI calling partner for every lead. SwarSathi helps
                businesses respond faster, in the languages their customers
                speak.
              </p>
            </div>
            <div className={styles.footerCol}>
              <h4>Product</h4>
              <ul className={styles.footerLinks}>
                <li>
                  <a href="#features">Features</a>
                </li>
                <li>
                  <a href="#languages">Languages</a>
                </li>
                <li>
                  <a href="#pricing">Pricing</a>
                </li>
                <li>
                  <a href="#faq">FAQ</a>
                </li>
              </ul>
            </div>
            <div className={styles.footerCol}>
              <h4>Explore</h4>
              <ul className={styles.footerLinks}>
                <li>
                  <a href="#problem">The Problem</a>
                </li>
                <li>
                  <a href="#how">How It Works</a>
                </li>
                <li>
                  <a href="#why">Why SwarSathi</a>
                </li>
              </ul>
            </div>
            <div className={styles.footerCol}>
              <h4>Get started</h4>
              <ul className={styles.footerLinks}>
                <li>
                  <a href="#demo">Get Free Demo</a>
                </li>
                <li>
                  <a href="#pricing">See Pricing</a>
                </li>
                <li>
                  <a href="/login">Log in</a>
                </li>
              </ul>
            </div>
          </div>
          <div className={styles.footerBottom}>
            <span>© 2026 SwarSathi. All rights reserved.</span>
            <span className={styles.footerNote}>
              <span className={styles.footerNoteDot} />
              Built for modern businesses
            </span>
          </div>
        </div>
      </footer>

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />
    </div>
  );
}
