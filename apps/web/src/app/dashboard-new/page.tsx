const CARD = "rounded-[16px] border border-solid border-[#ececec] bg-white";
const PRIMARY_BTN =
  "inline-flex h-9 items-center justify-center rounded-[8px] border-0 bg-[#e2521f] px-3.5 text-[13px] font-semibold text-white transition-colors hover:bg-[#c94618] disabled:cursor-not-allowed disabled:opacity-60";
const GHOST_BTN =
  "inline-flex h-9 items-center justify-center rounded-[8px] border border-solid border-[#e6e6e6] bg-white px-3.5 text-[13px] font-medium text-tx transition-colors hover:bg-[#f7f7f7]";

const NAV = [
  {
    heading: "Workspace",
    items: [
      { label: "Dashboard", active: true },
      { label: "Documentation", active: false },
    ],
  },
  {
    heading: "Communication",
    items: [
      { label: "Voice", active: false },
      { label: "SIP Trunk", active: false },
      { label: "Messaging", active: false },
    ],
  },
  {
    heading: "Setup",
    items: [
      { label: "Numbers", active: false },
      { label: "KYC", active: false },
      { label: "Subaccounts", active: false },
    ],
  },
  {
    heading: "Capacity",
    items: [
      { label: "CPS", active: false },
      { label: "Concurrency", active: false },
      { label: "My Subscriptions", active: false },
    ],
  },
  {
    heading: "Account",
    items: [
      { label: "Billing", active: false },
      { label: "Settings", active: false },
    ],
  },
];

const QUICK_ACTIONS = ["Buy number", "Create application", "Create endpoint", "Add funds"];

const METRICS = [
  { label: "Calls made", value: "28" },
  { label: "Minutes", value: "41" },
  { label: "Total spend", value: "₹23" },
  { label: "Pickup rate", value: "82%" },
];

const TABS = ["Calls", "Minutes", "Spends"];

const COSTS = [
  { label: "Calls", amount: "₹20", pct: 86, color: "#e2521f" },
  { label: "Streams", amount: "₹3", pct: 13, color: "#f0a06b" },
  { label: "Other", amount: "₹0", pct: 0, color: "#e6e6e6" },
];

export default function DashboardNewPage() {
  return (
    <div
      className="min-h-[100dvh] w-full bg-[#f7f7f7] font-sans text-tx"
      style={{ colorScheme: "light" }}
    >
      <style>{`
        @font-face{font-family:"Season Mix";src:url("/fonts/season-mix.woff2") format("woff2");font-display:swap;font-weight:300 900;font-style:normal}
        .dashboard-display{font-family:"Season Mix",Georgia,serif}
      `}</style>

      <div className="mx-auto flex min-h-[100dvh] w-full max-w-[1600px]">
        {/* SIDEBAR */}
        <aside className="sticky top-0 hidden h-[100dvh] w-[256px] shrink-0 flex-col overflow-y-auto border-r border-solid border-[#ececec] bg-white px-4 py-5 md:flex">
          <div className="px-2">
            <span className="text-[24px] font-extrabold tracking-[-0.02em] text-tx">SwarSathi</span>
          </div>

          <nav className="mt-6 flex flex-col gap-5">
            {NAV.map((group) => (
              <div key={group.heading}>
                <p className="m-0 mb-1.5 px-3 text-[11px] font-semibold uppercase tracking-[0.06em] text-[#9a9a9a]">
                  {group.heading}
                </p>
                <div className="flex flex-col gap-0.5">
                  {group.items.map((item) => (
                    <span
                      key={item.label}
                      className={`block rounded-[8px] px-3 py-2 text-[13.5px] ${
                        item.active
                          ? "bg-[#fff1ea] font-semibold text-[#e2521f]"
                          : "text-tx-secondary"
                      }`}
                    >
                      {item.label}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </nav>
        </aside>

        {/* MAIN COLUMN */}
        <div className="flex min-w-0 flex-1 flex-col">
          {/* TOP BAR */}
          <header className="sticky top-0 z-10 flex flex-wrap items-center gap-2.5 border-b border-solid border-[#ececec] bg-white px-4 py-3 md:px-6">
            <div className="relative min-w-[180px] flex-1 sm:max-w-[280px]">
              <span className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-[#9a9a9a]">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <circle cx="11" cy="11" r="7" />
                  <path d="m20 20-3.2-3.2" />
                </svg>
              </span>
              <input
                type="text"
                readOnly
                placeholder="Search"
                className="h-9 w-full rounded-[10px] border border-solid border-[#e6e6e6] bg-[#fafafa] pl-9 pr-3 text-[13.5px] text-tx outline-none placeholder:text-[#9a9a9a]"
              />
            </div>

            <span className="rounded-[8px] border border-solid border-[#ececec] bg-[#fafafa] px-3 py-1.5 text-[12.5px] text-tx-secondary">
              Current Balance <span className="font-semibold text-tx">₹0</span>
            </span>

            <span className="rounded-[8px] border border-solid border-[#ececec] bg-white px-3 py-1.5 text-[12.5px] text-tx-secondary">
              Dec 4 - Dec 10, 2026
            </span>

            <div className="ml-auto flex items-center gap-2">
              <button type="button" className={GHOST_BTN}>
                Support
              </button>
              <span className="grid h-9 w-9 place-items-center rounded-full bg-[#e2521f] text-[12px] font-semibold text-white">
                HK
              </span>
            </div>
          </header>

          {/* CONTENT */}
          <main className="flex-1 px-4 py-6 md:px-6">
            <div className="mx-auto flex w-full max-w-[1400px] flex-col gap-4">
              {/* GREETING + WALLET */}
              <div className="grid grid-cols-1 gap-4 lg:grid-cols-[1fr_320px]">
                <div className="flex flex-col justify-center">
                  <h1 className="dashboard-display m-0 text-[28px] font-bold tracking-[-0.02em] text-tx sm:text-[32px]">
                    Good evening, Hemant
                  </h1>
                  <p className="m-0 mt-2 text-[13px] text-tx-tertiary">
                    Dec 10, 2026, 7:07 PM • Updated 9 min ago
                  </p>
                </div>

                <div className={`${CARD} p-5`}>
                  <p className="m-0 text-[13px] font-medium text-tx-tertiary">Wallet balance</p>
                  <div className="mt-1 flex items-baseline gap-2">
                    <span className="text-[30px] font-bold tracking-[-0.02em] text-tx">₹327</span>
                    <span className="text-[13px] text-tx-tertiary">remaining</span>
                  </div>
                  <button
                    type="button"
                    disabled
                    className={`mt-3 w-full ${PRIMARY_BTN}`}
                  >
                    Add Fund
                  </button>
                </div>
              </div>

              {/* QUICK ACTIONS */}
              <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
                {QUICK_ACTIONS.map((action) => (
                  <button
                    key={action}
                    type="button"
                    className="flex items-center gap-3 rounded-[12px] border border-solid border-[#ececec] bg-white p-4 text-left transition-colors hover:bg-[#fafafa]"
                  >
                    <span className="grid h-9 w-9 shrink-0 place-items-center rounded-[8px] bg-[#fff1ea] text-[#e2521f]">
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <path d="M12 5v14M5 12h14" />
                      </svg>
                    </span>
                    <span className="text-[13.5px] font-medium text-tx">{action}</span>
                  </button>
                ))}
              </div>

              {/* BUSINESS METRICS */}
              <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
                {METRICS.map((metric) => (
                  <div key={metric.label} className={`${CARD} p-4`}>
                    <p className="m-0 text-[12.5px] text-tx-tertiary">{metric.label}</p>
                    <p className="m-0 mt-1.5 text-[24px] font-bold tracking-[-0.02em] text-tx">
                      {metric.value}
                    </p>
                  </div>
                ))}
              </div>

              {/* MESSAGING + PERFORMANCE */}
              <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
                <div className={`${CARD} flex flex-col p-5`}>
                  <div className="flex items-start justify-between">
                    <h2 className="m-0 text-[15px] font-semibold text-tx">Messaging</h2>
                    <span className="text-[12.5px] font-medium text-[#e2521f]">View details</span>
                  </div>
                  <div className="mt-5 flex flex-1 flex-col justify-center gap-4">
                    <div>
                      <p className="m-0 text-[26px] font-bold tracking-[-0.02em] text-tx">0</p>
                      <p className="m-0 text-[12.5px] text-tx-tertiary">messages</p>
                    </div>
                    <div>
                      <p className="m-0 text-[26px] font-bold tracking-[-0.02em] text-tx">0</p>
                      <p className="m-0 text-[12.5px] text-tx-tertiary">conversations</p>
                    </div>
                  </div>
                </div>

                <div className={`${CARD} p-5 lg:col-span-2`}>
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <h2 className="m-0 text-[15px] font-semibold text-tx">Performance</h2>
                    <div className="flex gap-1 rounded-[10px] bg-[#f6f6f6] p-1">
                      {TABS.map((tab) => (
                        <span
                          key={tab}
                          className={`rounded-[8px] px-3 py-1 text-[12.5px] font-medium ${
                            tab === "Calls"
                              ? "bg-white text-tx shadow-sm"
                              : "text-tx-tertiary"
                          }`}
                        >
                          {tab}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="relative mt-4 h-[190px] w-full overflow-hidden rounded-[10px] border border-solid border-[#f0f0f0] bg-[#fafafa]">
                    <div
                      className="absolute inset-0 opacity-60"
                      style={{
                        backgroundImage:
                          "linear-gradient(#f0f0f0 1px, transparent 1px), linear-gradient(90deg, #f0f0f0 1px, transparent 1px)",
                        backgroundSize: "44px 44px",
                      }}
                      aria-hidden="true"
                    />
                    <span className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 text-[12px] text-[#b5b5b5]">
                      Chart placeholder
                    </span>
                  </div>

                  <div className="mt-3 flex items-center gap-4 text-[12.5px] text-tx-tertiary">
                    <span className="flex items-center gap-1.5">
                      <span className="h-2 w-2 rounded-full bg-[#22a06b]" aria-hidden="true" />
                      Inbound
                    </span>
                    <span className="flex items-center gap-1.5">
                      <span className="h-2 w-2 rounded-full bg-[#e2521f]" aria-hidden="true" />
                      Outbound
                    </span>
                  </div>
                </div>
              </div>

              {/* BOTTOM THREE */}
              <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
                {/* COST BREAKDOWN */}
                <div className={`${CARD} p-5`}>
                  <h2 className="m-0 text-[15px] font-semibold text-tx">Cost breakdown</h2>
                  <div className="mt-4 flex flex-col gap-3">
                    {COSTS.map((row) => (
                      <div key={row.label}>
                        <div className="flex items-center justify-between text-[12.5px]">
                          <span className="text-tx-secondary">{row.label}</span>
                          <span className="text-tx-tertiary">
                            {row.amount} · {row.pct}%
                          </span>
                        </div>
                        <div className="mt-1.5 h-1.5 w-full rounded-full bg-[#f0f0f0]">
                          <div
                            className="h-1.5 rounded-full"
                            style={{ width: `${row.pct}%`, backgroundColor: row.color }}
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* CAPACITY LIMITS */}
                <div className={`${CARD} flex flex-col p-5`}>
                  <h2 className="m-0 text-[15px] font-semibold text-tx">Capacity limits</h2>
                  <div className="mt-4 grid grid-cols-2 gap-3">
                    <div className="rounded-[10px] bg-[#fafafa] p-3">
                      <p className="m-0 text-[12px] text-tx-tertiary">CPS</p>
                      <p className="m-0 mt-1 text-[22px] font-bold text-tx">1</p>
                    </div>
                    <div className="rounded-[10px] bg-[#fafafa] p-3">
                      <p className="m-0 text-[12px] text-tx-tertiary">Concurrent calls</p>
                      <p className="m-0 mt-1 text-[22px] font-bold text-tx">3</p>
                    </div>
                  </div>
                  <button type="button" className={`mt-auto w-full ${GHOST_BTN} pt-0`}>
                    Increase limits
                  </button>
                </div>

                {/* API CREDENTIALS */}
                <div className={`${CARD} p-5`}>
                  <h2 className="m-0 text-[15px] font-semibold text-tx">API credentials</h2>
                  <div className="mt-4 flex flex-col gap-3 text-[12.5px]">
                    <div className="flex items-center justify-between gap-3">
                      <span className="text-tx-tertiary">Auth ID</span>
                      <span className="font-medium text-tx">MA_XXXX</span>
                    </div>
                    <div className="flex items-center justify-between gap-3">
                      <span className="text-tx-tertiary">Auth Token</span>
                      <span className="font-medium text-tx">••••••••</span>
                    </div>
                    <div className="flex items-center justify-between gap-3">
                      <span className="text-tx-tertiary">Docs</span>
                      <span className="font-medium text-[#e2521f]">API reference →</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* ACTIVE NUMBERS */}
              <div className={`${CARD} p-5`}>
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div className="flex items-center gap-2">
                    <h2 className="m-0 text-[15px] font-semibold text-tx">Active numbers</h2>
                    <span className="rounded-full bg-[#f2f2f2] px-2 py-0.5 text-[11.5px] font-medium text-tx-tertiary">
                      1 number
                    </span>
                  </div>
                  <div className="flex items-center gap-2">
                    <button type="button" className={GHOST_BTN}>
                      Manage
                    </button>
                    <button type="button" className={PRIMARY_BTN}>
                      Buy number
                    </button>
                  </div>
                </div>

                <div className="mt-4 flex flex-wrap items-center gap-3 rounded-[10px] border border-solid border-[#f0f0f0] bg-[#fafafa] px-4 py-3">
                  <span className="grid h-8 w-8 place-items-center rounded-full bg-white text-[#e2521f]">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.3 1.8.6 2.6a2 2 0 0 1-.5 2.1L8 9.6a16 16 0 0 0 6 6l1.2-1.2a2 2 0 0 1 2.1-.5c.8.3 1.7.5 2.6.6a2 2 0 0 1 1.7 2z" />
                    </svg>
                  </span>
                  <div className="min-w-0">
                    <p className="m-0 text-[13.5px] font-semibold text-tx">+91806xxxxxx</p>
                    <p className="m-0 text-[12px] text-tx-tertiary">Karnataka, IN</p>
                  </div>
                  <span className="ml-auto flex items-center gap-1.5 text-[12px] font-medium text-[#2f7d32]">
                    <span className="h-2 w-2 rounded-full bg-[#22a06b]" aria-hidden="true" />
                    Active
                  </span>
                </div>
              </div>
            </div>
          </main>
        </div>
      </div>
    </div>
  );
}
