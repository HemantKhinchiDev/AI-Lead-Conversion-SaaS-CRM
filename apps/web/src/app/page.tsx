import type { Metadata } from "next";

import styles from "./landing.module.css";

export const metadata: Metadata = {
  title: "SwarSathi — Your AI Calling Partner for Every Lead",
  description:
    "SwarSathi is an AI voice agent for real-estate teams. It calls leads in Hindi, Gujarati, and English, qualifies interest, and hands hot leads to your sales team.",
  keywords: [
    "AI calling",
    "AI voice agent",
    "lead conversion",
    "real estate leads",
    "SwarSathi",
  ],
};

const navLinks = [
  { label: "Problem", href: "#problem" },
  { label: "How It Works", href: "#how" },
  { label: "Features", href: "#features" },
  { label: "Languages", href: "#languages" },
  { label: "Pricing", href: "#pricing" },
  { label: "FAQ", href: "#faq" },
];

const waveBars = [
  34, 58, 40, 72, 52, 88, 64, 46, 78, 56, 90, 68, 42, 60, 36, 74, 50, 82, 44,
  62,
];

const trustedBy = [
  "Skyline Realty",
  "Urban Nest",
  "Prime Estates",
  "Harbor Homes",
  "Northgate Realty",
  "Crestline Properties",
];

const stats = [
  { value: "5 min", label: "The window when a new lead is most likely to answer" },
  { value: "24/7", label: "When your buyers expect a response" },
  { value: "3", label: "Languages your leads actually speak" },
  { value: "100%", label: "Calls logged with a transcript and summary" },
];

const problems = [
  {
    title: "The first response decides",
    body: "Interested buyers rarely wait. A delayed callback often means the deal has already moved to another team.",
  },
  {
    title: "Too many leads, too little time",
    body: "Your sales team is busy closing. New enquiries sit untouched for hours and quietly lose momentum.",
  },
  {
    title: "Language becomes a barrier",
    body: "Leads who are comfortable only in Hindi or Gujarati drop off when the follow-up is English-only.",
  },
  {
    title: "Follow-ups fall through",
    body: "Without a clear record of who called whom, promising leads slip away between one day and the next.",
  },
];

const steps = [
  {
    title: "Import your leads",
    body: "Bring leads in from Excel or CSV. Duplicates and consent status are flagged automatically.",
  },
  {
    title: "The AI agent calls",
    body: "SwarSathi calls approved leads in Hindi, Gujarati, or English, day or night.",
  },
  {
    title: "Interest is qualified",
    body: "Budget, location, and timeline are captured and scored as hot, warm, or cold.",
  },
  {
    title: "Your team gets the hot ones",
    body: "Interested leads reach your sales team with a clear summary and the next step.",
  },
];

type IconName =
  | "phone"
  | "globe"
  | "target"
  | "doc"
  | "sync"
  | "shield"
  | "check"
  | "spark";

function Icon({ name, small = false }: { name: IconName; small?: boolean }) {
  return (
    <svg
      className={small ? styles.iconCheck : styles.icon}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.7}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {name === "phone" && (
        <path d="M5 4h3l2 5-2.5 1.5a12 12 0 0 0 6 6L15 14l5 2v3a2 2 0 0 1-2.2 2A17 17 0 0 1 3 6.2 2 2 0 0 1 5 4Z" />
      )}
      {name === "globe" && (
        <>
          <circle cx="12" cy="12" r="9" />
          <path d="M3 12h18" />
          <path d="M12 3c2.5 2.6 2.5 15.4 0 18" />
          <path d="M12 3c-2.5 2.6-2.5 15.4 0 18" />
        </>
      )}
      {name === "target" && (
        <>
          <circle cx="12" cy="12" r="8" />
          <circle cx="12" cy="12" r="4" />
          <circle cx="12" cy="12" r="1" fill="currentColor" stroke="none" />
        </>
      )}
      {name === "doc" && (
        <>
          <path d="M7 3h7l4 4v14H7z" />
          <path d="M14 3v4h4" />
          <path d="M10 13h5M10 17h5" />
        </>
      )}
      {name === "sync" && (
        <>
          <path d="M20 11a8 8 0 0 0-14-4L4 9" />
          <path d="M4 5v4h4" />
          <path d="M4 13a8 8 0 0 0 14 4l2-2" />
          <path d="M20 19v-4h-4" />
        </>
      )}
      {name === "shield" && (
        <>
          <path d="M12 3 5 6v5c0 4.5 3 7.5 7 9 4-1.5 7-4.5 7-9V6l-7-3Z" />
          <path d="m9 12 2 2 4-4" />
        </>
      )}
      {name === "check" && <path d="m5 12 4 4L19 6" />}
      {name === "spark" && (
        <path d="M12 3v3.5M12 17.5V21M3 12h3.5M17.5 12H21M6.2 6.2l2.5 2.5M15.3 15.3l2.5 2.5M17.8 6.2l-2.5 2.5M8.7 15.3l-2.5 2.5" />
      )}
    </svg>
  );
}

const features: { icon: IconName; title: string; body: string }[] = [
  {
    icon: "phone",
    title: "Natural AI voice",
    body: "Conversations that sound human, with the right pauses and tone instead of a rigid, robotic script.",
  },
  {
    icon: "globe",
    title: "Three languages",
    body: "One agent speaks Hindi, Gujarati, and English, and switches based on what the lead is comfortable with.",
  },
  {
    icon: "target",
    title: "Smart lead scoring",
    body: "Every call is scored as hot, warm, or cold using budget, location, and timeline signals.",
  },
  {
    icon: "doc",
    title: "Transcripts and summaries",
    body: "Each call comes with a full transcript and a short summary, so nothing is left to memory.",
  },
  {
    icon: "sync",
    title: "Sheets and CRM sync",
    body: "Leads and call outcomes sync straight to your sheet or CRM, with no manual data entry.",
  },
  {
    icon: "shield",
    title: "Consent-first calling",
    body: "Only approved leads are called, and opt-outs are enforced by deterministic backend checks, never by the AI.",
  },
];

const languages = [
  {
    name: "Hindi",
    label: "HI",
    body: "Speaks clearly and naturally with buyers who prefer Hindi, including local phrasing and context.",
  },
  {
    name: "Gujarati",
    label: "GU",
    body: "Handles regional phrasing with ease, so Gujarati-speaking leads stay comfortable and engaged.",
  },
  {
    name: "English",
    label: "EN",
    body: "A polished, professional tone for English-first buyers and premium enquiries.",
  },
];

const reasons = [
  {
    title: "Faster first response",
    body: "Every approved lead gets a call in minutes, not hours.",
  },
  {
    title: "Your team stays focused",
    body: "Sales spends time on interested buyers instead of cold dials.",
  },
  {
    title: "Clear records every time",
    body: "Transcripts, summaries, and outcomes are stored automatically.",
  },
  {
    title: "Safe by design",
    body: "Consent and opt-outs are enforced before a call is ever placed.",
  },
];

const plans = [
  {
    name: "Starter",
    price: "₹4,999",
    per: "/month",
    desc: "A first AI calling setup for a small sales team.",
    features: [
      "500 AI call minutes",
      "1 calling number",
      "CSV lead import",
      "Call transcripts",
    ],
    featured: false,
  },
  {
    name: "Growth",
    price: "₹12,999",
    per: "/month",
    desc: "A complete lead engine for a growing team.",
    features: [
      "2,000 AI call minutes",
      "Hindi, Gujarati, and English",
      "Smart lead scoring",
      "Sheets and CRM sync",
      "Priority support",
    ],
    featured: true,
  },
  {
    name: "Scale",
    price: "₹29,999",
    per: "/month",
    desc: "High-volume calling for multi-location businesses.",
    features: [
      "6,000 AI call minutes",
      "Multiple calling numbers",
      "Custom call scripts",
      "Dedicated onboarding",
      "SLA-backed support",
    ],
    featured: false,
  },
];

const faqs = [
  {
    q: "How does SwarSathi work?",
    a: "You import your leads, SwarSathi's AI voice agent calls them, understands their interest, and sends only the interested leads to your sales team with a summary and the next step.",
  },
  {
    q: "Can the AI agent speak Hindi, Gujarati, and English?",
    a: "Yes. The agent holds natural conversations in Hindi, Gujarati, and English, and can switch languages based on what the lead is comfortable with.",
  },
  {
    q: "Will SwarSathi call leads without permission?",
    a: "No. Calling is consent-first. Only approved leads are called, and do-not-call or opt-out requests are enforced by deterministic backend checks.",
  },
  {
    q: "How long does setup take?",
    a: "Most teams go live within a few days of a demo. We help with lead import, call scripts, and workspace setup so your first calls run smoothly.",
  },
  {
    q: "Can I review calls and summaries?",
    a: "Yes. Every call comes with a transcript, a short summary, and a lead score in your workspace, so your team can follow up without guessing.",
  },
  {
    q: "Is my data secure?",
    a: "Your data stays isolated inside your business workspace. Only your team can access it, and access rules are enforced by the backend.",
  },
];

const faqJsonLd = JSON.stringify({
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map((faq) => ({
    "@type": "Question",
    name: faq.q,
    acceptedAnswer: { "@type": "Answer", text: faq.a },
  })),
});

function Logo() {
  return (
    <>
      <span className={styles.logoMark} aria-hidden="true">
        <svg
          viewBox="0 0 24 24"
          width="18"
          height="18"
          fill="none"
          stroke="currentColor"
          strokeWidth={2}
          strokeLinecap="round"
        >
          <path d="M5 10v4M9.5 6.5v11M14 4v16M18.5 8v8" />
        </svg>
      </span>
      <span className={styles.logoWord}>
        SwarSathi
        <small>AI calling</small>
      </span>
    </>
  );
}

export default function Home() {
  return (
    <div className={styles.landing} id="top">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: faqJsonLd }}
      />

      <div className={styles.announce}>
        New: AI voice agents live in Hindi, Gujarati, and English.{" "}
        <a className={styles.announceLink} href="#demo">
          Book a demo
        </a>
      </div>

      <header className={styles.nav}>
        <div className={`${styles.container} ${styles.navInner}`}>
          <a href="#top" className={styles.logo} aria-label="SwarSathi home">
            <Logo />
          </a>
          <nav className={styles.navLinks} aria-label="Primary">
            {navLinks.map((link) => (
              <a key={link.href} className={styles.navLink} href={link.href}>
                {link.label}
              </a>
            ))}
          </nav>
          <div className={styles.navActions}>
            <a href="/login" className={styles.navLogin}>
              Log in
            </a>
            <a
              href="#demo"
              className={`${styles.btn} ${styles.btnPrimary} ${styles.btnSmall}`}
            >
              Get Free Demo
            </a>
          </div>
        </div>
      </header>

      <main className={styles.main}>
        <section className={styles.hero} aria-labelledby="hero-title">
          <div className={styles.container}>
            <div className={styles.heroGrid}>
              <div>
                <span className={styles.eyebrow}>
                  <span className={styles.eyebrowDot} />
                  AI voice agent for real estate
                </span>
                <h1 id="hero-title" className={styles.heroTitle}>
                  Your AI Calling Partner for{" "}
                  <span className={styles.accentText}>Every Lead</span>
                </h1>
                <p className={styles.heroLead}>
                  SwarSathi calls your leads in Hindi, Gujarati, and English,
                  understands what they need, and hands only the interested ones
                  to your sales team — 24/7, without the wait.
                </p>
                <div className={styles.heroActions}>
                  <a
                    href="#demo"
                    className={`${styles.btn} ${styles.btnPrimary}`}
                  >
                    Get Free Demo
                  </a>
                  <a
                    href="#how"
                    className={`${styles.btn} ${styles.btnGhost}`}
                  >
                    See How It Works
                  </a>
                </div>
                <div className={styles.heroMeta}>
                  <span className={styles.metaItem}>
                    <span className={styles.metaDot} />
                    24/7 calling
                  </span>
                  <span className={styles.metaItem}>
                    <span className={styles.metaDot} />
                    3 languages
                  </span>
                  <span className={styles.metaItem}>
                    <span className={styles.metaDot} />
                    Consent-first
                  </span>
                </div>
              </div>

              <div className={styles.heroVisual} aria-hidden="true">
                <div className={styles.floatBadge}>Answered in 2 rings</div>
                <div className={styles.callCard}>
                  <div className={styles.callTop}>
                    <span className={styles.callTopLeft}>
                      <span className={styles.liveDot} />
                      Calling lead
                    </span>
                    <span className={styles.callTimer}>00:42</span>
                  </div>
                  <div className={styles.wave}>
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
                  <div className={styles.bubbles}>
                    <p className={styles.bubbleAi}>
                      Hi! This is SwarSathi calling about your 2BHK enquiry. Is
                      now a good time?
                    </p>
                    <p className={styles.bubbleUser}>
                      Yes, we are looking around the city centre.
                    </p>
                    <p className={styles.bubbleAi}>
                      Great. What budget range are you considering?
                    </p>
                  </div>
                  <div className={styles.scoreRow}>
                    <span className={styles.scoreLabel}>Lead score</span>
                    <span className={styles.scoreValue}>Hot · 92</span>
                  </div>
                </div>
                <div className={styles.floatCard}>
                  <span className={styles.floatCardMark}>
                    <Icon name="globe" />
                  </span>
                  <div>
                    <div className={styles.floatCardTitle}>3 languages</div>
                    <div className={styles.floatCardSub}>
                      Hindi · Gujarati · English
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className={styles.trust} aria-label="Trusted by real-estate teams">
          <div className={styles.container}>
            <p className={styles.trustLabel}>
              Trusted by growing real-estate teams
            </p>
            <div className={styles.trustRow}>
              {trustedBy.map((name) => (
                <span key={name} className={styles.trustPill}>
                  {name}
                </span>
              ))}
            </div>
          </div>
        </section>

        <section id="problem" className={styles.section}>
          <div className={styles.container}>
            <div
              className={`${styles.sectionHead} ${styles.sectionHeadCenter}`}
            >
              <span className={styles.kicker}>The problem</span>
              <h2 className={styles.sectionTitle}>
                Slow follow-up is how good leads go cold
              </h2>
              <p className={styles.sectionLead}>
                Your buyers are ready to talk now. If no one answers in the first
                few minutes, they call the next company on their list.
              </p>
            </div>

            <div className={styles.mediaBanner}>
              <img
                className={styles.mediaBannerImg}
                src="https://images.unsplash.com/photo-1556761175-5973dc0f32e7?auto=format&fit=crop&w=1200&q=70"
                alt="Real-estate sales team reviewing leads together in a bright office"
                width={1200}
                height={700}
                loading="lazy"
              />
              <div className={styles.mediaBannerOverlay} />
              <div className={styles.mediaBannerText}>
                <p className={styles.mediaQuote}>
                  The first team to respond usually wins the deal.
                </p>
                <p className={styles.mediaCite}>Why speed matters</p>
              </div>
            </div>

            <div className={styles.stats}>
              {stats.map((stat) => (
                <div key={stat.value} className={styles.stat}>
                  <div className={styles.statValue}>{stat.value}</div>
                  <div className={styles.statLabel}>{stat.label}</div>
                </div>
              ))}
            </div>

            <div className={styles.cardGrid}>
              {problems.map((problem, index) => (
                <article key={problem.title} className={styles.problemCard}>
                  <span className={styles.problemIndex}>
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <h3 className={styles.problemTitle}>{problem.title}</h3>
                  <p className={styles.problemBody}>{problem.body}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="how" className={`${styles.section} ${styles.sectionAlt}`}>
          <div className={styles.container}>
            <div
              className={`${styles.sectionHead} ${styles.sectionHeadCenter}`}
            >
              <span className={styles.kicker}>How it works</span>
              <h2 className={styles.sectionTitle}>
                From imported leads to booked conversations
              </h2>
              <p className={styles.sectionLead}>
                SwarSathi handles the first conversation so your team can focus
                on closing.
              </p>
            </div>
            <div className={styles.steps}>
              {steps.map((step, index) => (
                <article key={step.title} className={styles.step}>
                  <span className={styles.stepNum}>
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <h3 className={styles.stepTitle}>{step.title}</h3>
                  <p className={styles.stepBody}>{step.body}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="features" className={styles.section}>
          <div className={styles.container}>
            <div
              className={`${styles.sectionHead} ${styles.sectionHeadCenter}`}
            >
              <span className={styles.kicker}>Features</span>
              <h2 className={styles.sectionTitle}>
                Everything you need to convert more leads
              </h2>
              <p className={styles.sectionLead}>
                A complete AI calling layer built for real-estate sales teams.
              </p>
            </div>
            <div className={styles.features}>
              {features.map((feature) => (
                <article key={feature.title} className={styles.featureCard}>
                  <span className={styles.iconWrap}>
                    <Icon name={feature.icon} />
                  </span>
                  <h3 className={styles.featureTitle}>{feature.title}</h3>
                  <p className={styles.featureBody}>{feature.body}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section
          id="languages"
          className={`${styles.section} ${styles.sectionAlt}`}
        >
          <div className={styles.container}>
            <div
              className={`${styles.sectionHead} ${styles.sectionHeadCenter}`}
            >
              <span className={styles.kicker}>Languages</span>
              <h2 className={styles.sectionTitle}>
                Speak to every lead in their language
              </h2>
              <p className={styles.sectionLead}>
                SwarSathi keeps the conversation natural in all three languages
                and switches mid-call when it helps.
              </p>
            </div>
            <div className={styles.langGrid}>
              {languages.map((language) => (
                <article key={language.name} className={styles.langCard}>
                  <div className={styles.langTop}>
                    <h3 className={styles.langScript}>{language.name}</h3>
                    <span className={styles.langName}>{language.label}</span>
                  </div>
                  <p className={styles.langSample}>{language.body}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="why" className={styles.section}>
          <div className={styles.container}>
            <div className={styles.whyGrid}>
              <div className={styles.whyMedia}>
                <img
                  className={styles.whyImg}
                  src="https://images.unsplash.com/photo-1600880292203-757bb62b4baf?auto=format&fit=crop&w=1000&q=70"
                  alt="Sales team collaborating around a laptop in a modern office"
                  width={1000}
                  height={1250}
                  loading="lazy"
                />
                <div className={styles.whyBadge}>
                  <span className={styles.whyBadgeMark}>
                    <Icon name="spark" />
                  </span>
                  <div>
                    <div className={styles.whyBadgeTitle}>
                      Always on, always consistent
                    </div>
                    <div className={styles.whyBadgeSub}>
                      Every approved lead is called in minutes.
                    </div>
                  </div>
                </div>
              </div>
              <div>
                <span className={styles.kicker}>Why SwarSathi</span>
                <h2 className={styles.sectionTitle}>
                  Built around the way real-estate teams sell
                </h2>
                <p className={styles.sectionLead}>
                  SwarSathi is not a generic bot. It is a focused calling partner
                  designed around your leads, your languages, and your process.
                </p>
                <ul className={styles.whyList}>
                  {reasons.map((reason) => (
                    <li key={reason.title} className={styles.whyItem}>
                      <span className={styles.whyCheck}>
                        <Icon name="check" small />
                      </span>
                      <div>
                        <h3 className={styles.whyItemTitle}>{reason.title}</h3>
                        <p className={styles.whyItemBody}>{reason.body}</p>
                      </div>
                    </li>
                  ))}
                </ul>
                <a
                  href="#demo"
                  className={`${styles.btn} ${styles.btnPrimary}`}
                >
                  Get Free Demo
                </a>
              </div>
            </div>
          </div>
        </section>

        <section id="pricing" className={styles.section}>
          <div className={styles.container}>
            <div
              className={`${styles.sectionHead} ${styles.sectionHeadCenter}`}
            >
              <span className={styles.kicker}>Pricing</span>
              <h2 className={styles.sectionTitle}>
                Simple plans that scale with your team
              </h2>
              <p className={styles.sectionLead}>
                Start with a demo and choose the plan that fits your call volume.
              </p>
            </div>
            <div className={styles.pricingGrid}>
              {plans.map((plan) => (
                <article
                  key={plan.name}
                  className={`${styles.plan} ${
                    plan.featured ? styles.planFeatured : ""
                  }`}
                >
                  {plan.featured && (
                    <span className={styles.planBadge}>Most popular</span>
                  )}
                  <h3 className={styles.planName}>{plan.name}</h3>
                  <p className={styles.planDesc}>{plan.desc}</p>
                  <div className={styles.planPrice}>
                    {plan.price}
                    <span className={styles.planPer}>{plan.per}</span>
                  </div>
                  <ul className={styles.planList}>
                    {plan.features.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                  <a
                    href="#demo"
                    className={`${styles.btn} ${
                      plan.featured ? styles.btnPrimary : styles.btnGhost
                    } ${styles.planCta}`}
                  >
                    Get Free Demo
                  </a>
                </article>
              ))}
            </div>
            <p className={styles.planNote}>
              Pricing shown is indicative. Final pricing is confirmed during your
              demo.
            </p>
          </div>
        </section>

        <section id="faq" className={`${styles.section} ${styles.sectionAlt}`}>
          <div className={styles.container}>
            <div
              className={`${styles.sectionHead} ${styles.sectionHeadCenter}`}
            >
              <span className={styles.kicker}>FAQ</span>
              <h2 className={styles.sectionTitle}>Frequently asked questions</h2>
              <p className={styles.sectionLead}>
                Everything you need to know before your first call.
              </p>
            </div>
            <div className={styles.faq}>
              {faqs.map((faq) => (
                <details key={faq.q} className={styles.faqItem}>
                  <summary>{faq.q}</summary>
                  <p className={styles.faqAnswer}>{faq.a}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        <section id="demo" className={styles.cta}>
          <div className={styles.container}>
            <div className={styles.ctaPanel}>
              <img
                className={styles.ctaBg}
                src="https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=1400&q=70"
                alt=""
                aria-hidden="true"
                width={1400}
                height={800}
                loading="lazy"
              />
              <div className={styles.ctaShade} />
              <div className={styles.ctaContent}>
                <h2 className={styles.ctaTitle}>
                  Turn every enquiry into a real conversation
                </h2>
                <p className={styles.ctaLead}>
                  Book a free demo and watch SwarSathi call, qualify, and hand
                  over a hot lead — live.
                </p>
                <div className={styles.ctaActions}>
                  <a
                    href="#demo"
                    className={`${styles.btn} ${styles.btnPrimary}`}
                  >
                    Get Free Demo
                  </a>
                  <a
                    href="#pricing"
                    className={`${styles.btn} ${styles.btnLight}`}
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
                real-estate teams respond faster, in the languages their buyers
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
              <h4>Company</h4>
              <ul className={styles.footerLinks}>
                <li>
                  <a href="#why">Why SwarSathi</a>
                </li>
                <li>
                  <a href="#demo">Contact</a>
                </li>
                <li>
                  <a href="#how">How It Works</a>
                </li>
              </ul>
            </div>
            <div className={styles.footerCol}>
              <h4>Legal</h4>
              <ul className={styles.footerLinks}>
                <li>
                  <a href="#faq">Privacy Policy</a>
                </li>
                <li>
                  <a href="#faq">Terms of Service</a>
                </li>
                <li>
                  <a href="#faq">Consent Policy</a>
                </li>
              </ul>
            </div>
          </div>
          <div className={styles.footerBottom}>
            <span>© 2026 SwarSathi. All rights reserved.</span>
            <span className={styles.smallPrint}>
              <span className={styles.metaDot} />
              Built for modern real-estate teams
            </span>
          </div>
        </div>
      </footer>
    </div>
  );
}
