import {
  Activity,
  ArrowUpRight,
  Bell,
  Calendar,
  ChevronDown,
  ChevronRight,
  CodeXml,
  Copy,
  CreditCard,
  FileText,
  Hash,
  Layers,
  LayoutDashboard,
  MessageSquare,
  Phone,
  PhoneCall,
  Plus,
  Search,
  Settings,
  ShieldCheck,
  Users,
  Wallet,
  Zap,
} from "lucide-react";

import { Button } from "../../components/ui/button";
import { Card, CardContent, CardTitle } from "../../components/ui/card";

const NAV = [
  {
    heading: "Workspace",
    items: [
      { label: "Dashboard", icon: LayoutDashboard, active: true },
      { label: "Documentation", icon: FileText, active: false },
    ],
  },
  {
    heading: "Communication",
    items: [
      { label: "Voice", icon: Phone, active: false },
      { label: "SIP Trunk", icon: Hash, active: false },
      { label: "Messaging", icon: MessageSquare, active: false },
    ],
  },
  {
    heading: "Setup",
    items: [
      { label: "Numbers", icon: PhoneCall, active: false },
      { label: "KYC", icon: ShieldCheck, active: false },
      { label: "Subaccounts", icon: Users, active: false },
    ],
  },
  {
    heading: "Capacity",
    items: [
      { label: "CPS", icon: Activity, active: false },
      { label: "Concurrency", icon: Layers, active: false },
      { label: "My Subscriptions", icon: CreditCard, active: false },
    ],
  },
  {
    heading: "Account",
    items: [
      { label: "Billing", icon: Wallet, active: false },
      { label: "Settings", icon: Settings, active: false },
    ],
  },
];

const QUICK_ACTIONS = [
  { label: "Buy number", sub: "Get a phone number", icon: Hash },
  { label: "Create application", sub: "Setup voice flow", icon: CodeXml },
  { label: "Create endpoint", sub: "Add SIP device", icon: Phone },
  { label: "Add funds", sub: "Top up balance", icon: CreditCard },
];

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
      className="flex h-screen w-screen flex-col overflow-hidden bg-[#F8F7F5] font-sans text-tx"
      style={{ colorScheme: "light" }}
    >
      {/* HEADER */}
      <header className="flex h-12 w-full shrink-0 items-center border-b border-solid border-gray-200 bg-white">
        <div className="hidden h-full w-[240px] shrink-0 items-center gap-2 border-r border-solid border-gray-200 px-5 lg:flex">
          <span className="grid h-7 w-7 place-items-center rounded-[8px] bg-[#e2521f] text-[13px] font-bold text-white">
            S
          </span>
          <span className="text-[17px] font-extrabold tracking-[-0.02em] text-tx">SwarSathi</span>
        </div>

        <div className="flex min-w-0 flex-1 items-center gap-3 px-4">
          <div className="relative w-[220px] shrink-0 sm:w-[280px]">
            <Search
              size={16}
              className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-[#9a9a9a]"
            />
            <input
              type="text"
              readOnly
              placeholder="Search"
              className="h-9 w-full rounded-[8px] border border-solid border-[#e7e9ee] bg-[#fafafa] pl-9 pr-3 text-[13px] text-tx outline-none placeholder:text-[#9a9a9a]"
            />
          </div>

          <div className="ml-auto flex shrink-0 items-center gap-2.5">
            <span className="grid h-8 w-8 place-items-center rounded-[8px] text-[#717274]">
              <Bell size={18} />
            </span>

            <span className="hidden items-center gap-1.5 rounded-[8px] border border-solid border-[#e7e9ee] bg-[#fafafa] px-3 py-1.5 text-[12.5px] text-[#565961] md:inline-flex">
              Current Balance <span className="font-semibold text-tx">₹0</span>
            </span>

            <span className="hidden items-center gap-1.5 rounded-[8px] border border-solid border-[#e7e9ee] bg-white px-3 py-1.5 text-[12.5px] text-[#565961] lg:inline-flex">
              <Calendar size={14} />
              Dec 4 - Dec 10, 2026
              <ChevronDown size={14} />
            </span>

            <Button variant="outline" size="sm">
              Support
            </Button>

            <span className="grid h-8 w-8 place-items-center rounded-full bg-[#e2521f] text-[12px] font-semibold text-white">
              HK
            </span>
          </div>
        </div>
      </header>

      <div className="flex flex-1 overflow-hidden">
        {/* SIDEBAR */}
        <aside className="hidden h-full w-[240px] shrink-0 flex-col overflow-y-auto border-r border-solid border-gray-200 bg-white px-3 py-4 lg:flex">
          <nav className="flex flex-col gap-4">
            {NAV.map((group) => (
              <div key={group.heading}>
                <p className="m-0 mb-1 px-2 text-[11px] font-medium uppercase tracking-[0.06em] text-[#968e8b]">
                  {group.heading}
                </p>
                <div className="flex flex-col gap-0.5">
                  {group.items.map((item) => {
                    const Icon = item.icon;
                    return (
                      <span
                        key={item.label}
                        className={`flex items-center gap-2.5 rounded-[8px] px-2 py-2 text-[13px] ${
                          item.active
                            ? "bg-[#FDEDE8] font-medium text-[#e2521f]"
                            : "text-[#424345]"
                        }`}
                      >
                        <Icon size={16} className="shrink-0" />
                        {item.label}
                      </span>
                    );
                  })}
                </div>
              </div>
            ))}
          </nav>
        </aside>

        {/* MAIN */}
        <main className="h-full flex-1 overflow-y-auto bg-[#F8F7F5] p-6 pb-10">
          <div className="flex w-full flex-col gap-5">
            {/* GREETING + WALLET */}
            <div className="grid grid-cols-1 gap-4 lg:grid-cols-[1fr_320px]">
              <div className="flex flex-col justify-center">
                <h1 className="m-0 text-[24px] font-medium leading-[32px] text-[#100703]">
                  Good evening, Hemant
                </h1>
                <p className="m-0 mt-1 text-[13px] text-[#565961]">
                  Dec 10, 2026, 7:07 PM • Updated 9 min ago
                </p>
              </div>

              <Card>
                <CardContent>
                  <p className="m-0 text-[13px] font-medium text-[#565961]">Wallet balance</p>
                  <div className="mt-1 flex items-baseline gap-2">
                    <span className="text-[28px] font-semibold text-[#100703]">₹327</span>
                    <span className="text-[13px] text-[#717274]">remaining</span>
                  </div>
                  <Button className="mt-3 w-full">
                    <Plus size={16} />
                    Add Fund
                  </Button>
                </CardContent>
              </Card>
            </div>

            {/* QUICK ACTIONS */}
            <div>
              <p className="m-0 mb-2 text-[11px] font-medium uppercase tracking-[0.06em] text-[#968e8b]">
                Quick Actions
              </p>
              <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
                {QUICK_ACTIONS.map((action) => {
                  const Icon = action.icon;
                  return (
                    <Card key={action.label} className="flex items-center gap-3 p-4">
                      <span className="grid h-9 w-9 shrink-0 place-items-center rounded-[8px] bg-[#fff0e8] text-[#e2521f]">
                        <Icon size={17} />
                      </span>
                      <div className="min-w-0">
                        <p className="m-0 truncate text-[13.5px] font-medium text-[#100703]">
                          {action.label}
                        </p>
                        <p className="m-0 truncate text-[12px] text-[#717274]">{action.sub}</p>
                      </div>
                    </Card>
                  );
                })}
              </div>
            </div>

            {/* BUSINESS METRICS */}
            <div>
              <p className="m-0 mb-2 text-[11px] font-medium uppercase tracking-[0.06em] text-[#968e8b]">
                Business Metrics
              </p>
              <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
                {METRICS.map((metric) => (
                  <Card key={metric.label} className="p-3">
                    <p className="m-0 text-[12px] font-medium text-[#5a5b5d]">{metric.label}</p>
                    <p className="m-0 mt-1 text-[22px] font-semibold text-[#100703]">
                      {metric.value}
                    </p>
                  </Card>
                ))}
              </div>
            </div>

            {/* MESSAGING + PERFORMANCE */}
            <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
              <Card className="flex flex-col">
                <div className="flex items-center justify-between">
                  <CardTitle>Messaging</CardTitle>
                  <span className="flex items-center gap-1 text-[12.5px] font-medium text-[#e2521f]">
                    View details
                    <ChevronRight size={14} />
                  </span>
                </div>
                <CardContent className="mt-4 flex flex-1 flex-col justify-center gap-4">
                  <div>
                    <p className="m-0 text-[26px] font-semibold text-[#100703]">0</p>
                    <p className="m-0 text-[12.5px] text-[#717274]">messages</p>
                  </div>
                  <div>
                    <p className="m-0 text-[26px] font-semibold text-[#100703]">0</p>
                    <p className="m-0 text-[12.5px] text-[#717274]">conversations</p>
                  </div>
                </CardContent>
              </Card>

              <Card className="lg:col-span-2">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <CardTitle>Performance</CardTitle>
                  <div className="flex gap-1 rounded-[8px] bg-[#f6f6f6] p-1">
                    {TABS.map((tab) => (
                      <span
                        key={tab}
                        className={`rounded-[6px] px-3 py-1 text-[12.5px] font-medium ${
                          tab === "Calls" ? "bg-white text-[#100703] shadow-sm" : "text-[#717274]"
                        }`}
                      >
                        {tab}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="relative mt-4 h-[180px] w-full overflow-hidden rounded-[8px] border border-solid border-[#e7e9ee] bg-[#fafafa]">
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

                <div className="mt-3 flex items-center gap-4 text-[12.5px] text-[#717274]">
                  <span className="flex items-center gap-1.5">
                    <span className="h-2 w-2 rounded-full bg-[#22a06b]" aria-hidden="true" />
                    Inbound
                  </span>
                  <span className="flex items-center gap-1.5">
                    <span className="h-2 w-2 rounded-full bg-[#e2521f]" aria-hidden="true" />
                    Outbound
                  </span>
                </div>
              </Card>
            </div>

            {/* BOTTOM THREE */}
            <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
              <Card>
                <CardTitle>Cost breakdown</CardTitle>
                <CardContent className="mt-4 flex flex-col gap-3">
                  {COSTS.map((row) => (
                    <div key={row.label}>
                      <div className="flex items-center justify-between text-[12.5px]">
                        <span className="text-[#5a5b5d]">{row.label}</span>
                        <span className="text-[#717274]">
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
                </CardContent>
              </Card>

              <Card className="flex flex-col">
                <CardTitle>Capacity limits</CardTitle>
                <CardContent className="mt-4 flex flex-1 flex-col">
                  <div className="grid grid-cols-2 gap-3">
                    <div className="rounded-[8px] bg-[#fafafa] p-3">
                      <p className="m-0 flex items-center gap-1.5 text-[12px] text-[#717274]">
                        <Zap size={13} /> CPS
                      </p>
                      <p className="m-0 mt-1 text-[22px] font-semibold text-[#100703]">1</p>
                    </div>
                    <div className="rounded-[8px] bg-[#fafafa] p-3">
                      <p className="m-0 flex items-center gap-1.5 text-[12px] text-[#717274]">
                        <PhoneCall size={13} /> Concurrent calls
                      </p>
                      <p className="m-0 mt-1 text-[22px] font-semibold text-[#100703]">3</p>
                    </div>
                  </div>
                  <Button variant="outline" className="mt-auto w-full">
                    Increase limits
                    <ArrowUpRight size={16} />
                  </Button>
                </CardContent>
              </Card>

              <Card>
                <CardTitle>API credentials</CardTitle>
                <CardContent className="mt-4 flex flex-col gap-3 text-[12.5px]">
                  <div className="flex items-center justify-between gap-3">
                    <span className="text-[#717274]">Auth ID</span>
                    <span className="flex items-center gap-1.5 font-medium text-[#100703]">
                      MA_XXXX
                      <Copy size={13} className="text-[#9a9a9a]" />
                    </span>
                  </div>
                  <div className="flex items-center justify-between gap-3">
                    <span className="text-[#717274]">Auth Token</span>
                    <span className="font-medium text-[#100703]">••••••••</span>
                  </div>
                  <div className="flex items-center justify-between gap-3">
                    <span className="text-[#717274]">Docs</span>
                    <span className="flex items-center gap-1 font-medium text-[#e2521f]">
                      API reference
                      <ArrowUpRight size={13} />
                    </span>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* ACTIVE NUMBERS */}
            <Card>
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-2">
                  <CardTitle>Active numbers</CardTitle>
                  <span className="rounded-full bg-[#f2f2f2] px-2 py-0.5 text-[11.5px] font-medium text-[#717274]">
                    1 number
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <Button variant="outline" size="sm">
                    Manage
                    <ArrowUpRight size={14} />
                  </Button>
                  <Button size="sm">
                    <Plus size={14} />
                    Buy number
                  </Button>
                </div>
              </div>

              <CardContent className="mt-4">
                <div className="flex flex-wrap items-center gap-3 rounded-[8px] border border-solid border-[#e7e9ee] bg-[#fafafa] px-4 py-3">
                  <span className="grid h-8 w-8 place-items-center rounded-full bg-white text-[#e2521f]">
                    <Phone size={16} />
                  </span>
                  <div className="min-w-0">
                    <p className="m-0 text-[13.5px] font-semibold text-[#100703]">+91806xxxxxx</p>
                    <p className="m-0 text-[12px] text-[#717274]">Karnataka, IN</p>
                  </div>
                  <span className="ml-auto flex items-center gap-1.5 text-[12px] font-medium text-[#2f7d32]">
                    <span className="h-2 w-2 rounded-full bg-[#22a06b]" aria-hidden="true" />
                    Active
                  </span>
                </div>
              </CardContent>
            </Card>
          </div>
        </main>
      </div>
    </div>
  );
}
