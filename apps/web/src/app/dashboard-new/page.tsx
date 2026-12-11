"use client";

import { useState } from "react";
import {
  ArrowUpRight,
  BarChart3,
  Bell,
  Check,
  ChevronRight,
  Clock,
  Copy,
  FileText,
  Globe,
  IndianRupee,
  KeyRound,
  LayoutDashboard,
  Megaphone,
  MessageCircle,
  MessageSquare,
  PhoneCall,
  Search,
  Settings,
  Sparkles,
  TrendingUp,
  Users,
  Wallet,
  X,
  Zap,
} from "lucide-react";

import { Button } from "../../components/ui/button";
import { Card, CardContent, CardTitle } from "../../components/ui/card";

const cardClass = "rounded-[12px] border-[#E6E6E6]";
const cardTitleClass = "text-[#141414]";
const primaryClass =
  "bg-[#141414] text-white hover:bg-[#262626] focus-visible:ring-[#141414]";
const outlineClass =
  "border-[#E6E6E6] text-[#141414] hover:bg-[#F5F5F5] focus-visible:ring-[#141414]";

const NAV = [
  {
    heading: "Workspace",
    items: [
      { label: "Dashboard", icon: LayoutDashboard },
      { label: "Leads", icon: Users },
      { label: "Campaigns", icon: Megaphone },
      { label: "Calls", icon: PhoneCall },
    ],
  },
  {
    heading: "Engagement",
    items: [
      { label: "Messages", icon: MessageSquare },
      { label: "WhatsApp", icon: MessageCircle },
      { label: "Website Enquiries", icon: Globe },
    ],
  },
  {
    heading: "Insights",
    items: [
      { label: "Analytics", icon: BarChart3 },
      { label: "Reports", icon: FileText },
    ],
  },
  {
    heading: "Account",
    items: [
      { label: "Billing", icon: Wallet },
      { label: "Settings", icon: Settings },
    ],
  },
];

const METRICS = [
  { label: "Calls", value: "28", icon: PhoneCall },
  { label: "Minutes", value: "41", icon: Clock },
  { label: "Spend", value: "₹23", icon: IndianRupee },
  { label: "Pickup", value: "82%", icon: TrendingUp },
];

const PERF_TABS = [
  { label: "Today", calls: "28", minutes: "41" },
  { label: "This Week", calls: "164", minutes: "238" },
  { label: "This Month", calls: "712", minutes: "1,024" },
];

const COSTS = [
  { label: "Calls", amount: "₹20", pct: 86, barClass: "bg-[#141414]" },
  { label: "Streams", amount: "₹3", pct: 13, barClass: "bg-[#C84673]" },
  { label: "Other", amount: "₹0", pct: 0, barClass: "bg-[#E6E6E6]" },
];

const API_KEY = "sk-swarsathi-demo-1234";

export default function DashboardNewPage() {
  const [activeNav, setActiveNav] = useState("Dashboard");
  const [bannerVisible, setBannerVisible] = useState(true);
  const [toastVisible, setToastVisible] = useState(false);
  const [copied, setCopied] = useState(false);
  const [perfTab, setPerfTab] = useState("Today");
  const [search, setSearch] = useState("");

  const activePerf = PERF_TABS.find((tab) => tab.label === perfTab) ?? PERF_TABS[0];

  const handleGenerateKey = () => {
    navigator.clipboard?.writeText(API_KEY).catch(() => {});
    setCopied(true);
    setToastVisible(true);
    setTimeout(() => setToastVisible(false), 2000);
  };

  return (
    <div className="flex h-screen w-screen overflow-hidden bg-[#F5F5F5] font-[family-name:Matter,ui-sans-serif,system-ui,sans-serif] text-[#141414]">
      <aside className="hidden w-[248px] shrink-0 flex-col border-r border-solid border-[#E6E6E6] bg-white lg:flex">
        <div className="flex h-14 shrink-0 items-center gap-2 border-b border-solid border-[#E6E6E6] px-5">
          <span className="grid h-7 w-7 place-items-center rounded-[6px] bg-[#141414] text-[12px] font-semibold text-white">
            S
          </span>
          <span className="text-[18px] font-semibold tracking-[-0.01em] text-[#141414]">
            SwarSathi
          </span>
        </div>

        <nav className="flex flex-1 flex-col gap-5 overflow-y-auto px-3 py-4">
          {NAV.map((group) => (
            <div key={group.heading}>
              <p className="m-0 mb-2 px-3 text-[11px] font-medium uppercase tracking-[0.06em] text-[#525252]">
                {group.heading}
              </p>
              <div className="flex flex-col gap-0.5">
                {group.items.map((item) => {
                  const Icon = item.icon;
                  const isActive = activeNav === item.label;
                  return (
                    <button
                      key={item.label}
                      type="button"
                      onClick={() => setActiveNav(item.label)}
                      className={`flex h-9 w-full items-center gap-2.5 rounded-[8px] px-3 text-left text-sm transition-colors ${
                        isActive
                          ? "bg-[#141414] font-medium text-white"
                          : "bg-white text-[#525252] hover:bg-[#F5F5F5]"
                      }`}
                    >
                      <Icon size={16} className="shrink-0" />
                      {item.label}
                    </button>
                  );
                })}
              </div>
            </div>
          ))}
        </nav>

        <div className="border-t border-solid border-[#E6E6E6] p-3">
          <div className="flex items-center gap-2.5 rounded-[12px] bg-[#F5F5F5] px-3 py-2.5">
            <Sparkles size={16} className="shrink-0 text-[#C84673]" />
            <div className="min-w-0">
              <p className="m-0 truncate text-[13px] font-medium text-[#141414]">Starter plan</p>
              <p className="m-0 truncate text-[11px] text-[#525252]">Free workspace</p>
            </div>
          </div>
        </div>
      </aside>

      <div className="flex min-w-0 flex-1 flex-col">
        <header className="flex h-14 shrink-0 items-center justify-between border-b border-solid border-[#E6E6E6] bg-white px-5">
          <div className="text-sm font-medium text-[#141414]">Dashboard</div>
          <div className="flex items-center gap-3">
            <label className="flex h-9 items-center gap-2 rounded-[12px] border border-solid border-[#E6E6E6] bg-white px-3 text-[#525252]">
              <Search size={15} />
              <input
                type="search"
                value={search}
                onChange={(event) => setSearch(event.target.value)}
                placeholder="Search"
                className="w-36 bg-transparent text-[13px] text-[#141414] outline-none placeholder:text-[#525252]"
              />
            </label>
            <button
              type="button"
              aria-label="Notifications"
              className="grid h-9 w-9 place-items-center rounded-full text-[#525252] hover:bg-[#F5F5F5]"
            >
              <Bell size={17} />
            </button>
            <span className="grid h-7 w-7 place-items-center rounded-full bg-[#141414] text-[11px] font-semibold text-white">
              HK
            </span>
          </div>
        </header>

        <main className="h-full min-h-0 flex-1 overflow-y-auto bg-[#F5F5F5] p-5 pb-10">
          <div className="flex flex-col gap-2">
            <section className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
              <div>
                <h1 className="m-0 text-[24px] font-medium leading-[32px] text-[#141414]">
                  Good evening, Hemant
                </h1>
                <p className="m-0 mt-1 text-sm text-[#525252]">
                  Here is what is happening across your lead conversion workspace today.
                </p>
              </div>
              <div className="flex items-center gap-2">
                <Button type="button" className={primaryClass} onClick={handleGenerateKey}>
                  <KeyRound size={16} />
                  {copied ? "Copied" : "Generate API Key"}
                </Button>
                <Button type="button" variant="outline" className={outlineClass}>
                  <FileText size={16} />
                  Documentation
                </Button>
              </div>
            </section>

            {bannerVisible && (
              <Card className={cardClass}>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-3">
                    <span className="grid h-9 w-9 shrink-0 place-items-center rounded-[8px] bg-[#F5F5F5] text-[#141414]">
                      <Sparkles size={16} />
                    </span>
                    <div>
                      <p className="m-0 text-sm font-medium text-[#141414]">
                        You&apos;re on the Starter plan
                      </p>
                      <p className="m-0 text-[13px] text-[#525252]">
                        Unlock higher concurrency and more calling minutes.
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="flex items-center gap-1 text-sm font-medium text-[#C84673]">
                      Upgrade your plan
                      <ArrowUpRight size={14} />
                    </span>
                    <button
                      type="button"
                      aria-label="Dismiss banner"
                      onClick={() => setBannerVisible(false)}
                      className="grid h-8 w-8 place-items-center rounded-full text-[#525252] hover:bg-[#F5F5F5]"
                    >
                      <X size={16} />
                    </button>
                  </div>
                </div>
              </Card>
            )}

            <div className="grid grid-cols-2 gap-2 lg:grid-cols-4">
              {METRICS.map((metric) => {
                const Icon = metric.icon;
                return (
                  <Card key={metric.label} className={cardClass}>
                    <p className="m-0 flex items-center gap-1.5 text-[13px] text-[#525252]">
                      <Icon size={14} />
                      {metric.label}
                    </p>
                    <p className="m-0 mt-2 text-[26px] font-semibold leading-none text-[#141414]">
                      {metric.value}
                    </p>
                  </Card>
                );
              })}
            </div>

            <div className="grid grid-cols-1 gap-2 lg:grid-cols-3">
              <Card className={`${cardClass} flex flex-col`}>
                <div className="flex items-center justify-between">
                  <CardTitle className={cardTitleClass}>Messaging</CardTitle>
                  <span className="flex items-center gap-1 text-[13px] font-medium text-[#C84673]">
                    View details
                    <ChevronRight size={14} />
                  </span>
                </div>
                <CardContent className="mt-4 flex flex-1 flex-col justify-center gap-4">
                  <div>
                    <p className="m-0 text-[26px] font-semibold text-[#141414]">0</p>
                    <p className="m-0 text-[13px] text-[#525252]">messages</p>
                  </div>
                  <div>
                    <p className="m-0 text-[26px] font-semibold text-[#141414]">0</p>
                    <p className="m-0 text-[13px] text-[#525252]">conversations</p>
                  </div>
                </CardContent>
              </Card>

              <Card className={`${cardClass} lg:col-span-2`}>
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <CardTitle className={cardTitleClass}>Performance</CardTitle>
                  <div className="flex gap-1 rounded-full bg-[#F5F5F5] p-1">
                    {PERF_TABS.map((tab) => (
                      <button
                        key={tab.label}
                        type="button"
                        onClick={() => setPerfTab(tab.label)}
                        className={`rounded-full px-3 py-1 text-[13px] font-medium transition-colors ${
                          perfTab === tab.label
                            ? "bg-white text-[#141414] shadow-sm"
                            : "text-[#525252]"
                        }`}
                      >
                        {tab.label}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="mt-4 flex items-end gap-6">
                  <div>
                    <p className="m-0 text-[32px] font-semibold leading-none text-[#141414]">
                      {activePerf.calls}
                    </p>
                    <p className="m-0 mt-1 text-[13px] text-[#525252]">Calls</p>
                  </div>
                  <div>
                    <p className="m-0 text-[32px] font-semibold leading-none text-[#141414]">
                      {activePerf.minutes}
                    </p>
                    <p className="m-0 mt-1 text-[13px] text-[#525252]">Minutes</p>
                  </div>
                </div>

                <div className="relative mt-4 h-[180px] w-full overflow-hidden rounded-[12px] border border-solid border-[#E6E6E6] bg-[#FAFAFA]">
                  <div
                    className="absolute inset-0 bg-[linear-gradient(#E6E6E6_1px,transparent_1px),linear-gradient(90deg,#E6E6E6_1px,transparent_1px)] bg-[length:44px_44px] opacity-60"
                    aria-hidden="true"
                  />
                  <span className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 text-[12px] text-[#525252]">
                    Chart placeholder
                  </span>
                </div>

                <div className="mt-3 flex items-center gap-4 text-[13px] text-[#525252]">
                  <span className="flex items-center gap-1.5">
                    <span className="h-2 w-2 rounded-full bg-[#141414]" aria-hidden="true" />
                    Inbound
                  </span>
                  <span className="flex items-center gap-1.5">
                    <span className="h-2 w-2 rounded-full bg-[#C84673]" aria-hidden="true" />
                    Outbound
                  </span>
                </div>
              </Card>
            </div>

            <div className="grid grid-cols-1 gap-2 md:grid-cols-3">
              <Card className={cardClass}>
                <CardTitle className={cardTitleClass}>Cost breakdown</CardTitle>
                <CardContent className="mt-4 flex flex-col gap-3">
                  {COSTS.map((row) => (
                    <div key={row.label}>
                      <div className="flex items-center justify-between text-[13px]">
                        <span className="text-[#525252]">{row.label}</span>
                        <span className="text-[#525252]">
                          {row.amount} · {row.pct}%
                        </span>
                      </div>
                      <div className="mt-1.5 h-1.5 w-full rounded-full bg-[#E6E6E6]">
                        <div
                          className={`h-1.5 rounded-full ${row.barClass}`}
                          style={{ width: `${row.pct}%` }}
                        />
                      </div>
                    </div>
                  ))}
                </CardContent>
              </Card>

              <Card className={`${cardClass} flex flex-col`}>
                <CardTitle className={cardTitleClass}>Capacity limits</CardTitle>
                <CardContent className="mt-4 flex flex-1 flex-col">
                  <div className="grid grid-cols-2 gap-2">
                    <div className="rounded-[12px] bg-[#F5F5F5] p-3">
                      <p className="m-0 flex items-center gap-1.5 text-[12px] text-[#525252]">
                        <Zap size={13} /> CPS
                      </p>
                      <p className="m-0 mt-1 text-[22px] font-semibold text-[#141414]">1</p>
                    </div>
                    <div className="rounded-[12px] bg-[#F5F5F5] p-3">
                      <p className="m-0 flex items-center gap-1.5 text-[12px] text-[#525252]">
                        <PhoneCall size={13} /> Concurrent calls
                      </p>
                      <p className="m-0 mt-1 text-[22px] font-semibold text-[#141414]">3</p>
                    </div>
                  </div>
                  <Button type="button" variant="outline" className={`${outlineClass} mt-auto w-full`}>
                    Increase limits
                    <ArrowUpRight size={16} />
                  </Button>
                </CardContent>
              </Card>

              <Card className={cardClass}>
                <CardTitle className={cardTitleClass}>API credentials</CardTitle>
                <CardContent className="mt-4 flex flex-col gap-3 text-[13px]">
                  <div className="flex items-center justify-between gap-3">
                    <span className="text-[#525252]">Auth ID</span>
                    <span className="flex items-center gap-1.5 font-medium text-[#141414]">
                      MA_XXXX
                      <Copy size={13} className="text-[#525252]" />
                    </span>
                  </div>
                  <div className="flex items-center justify-between gap-3">
                    <span className="text-[#525252]">Auth Token</span>
                    <span className="font-medium text-[#141414]">••••••••</span>
                  </div>
                  <div className="flex items-center justify-between gap-3">
                    <span className="text-[#525252]">Docs</span>
                    <span className="flex items-center gap-1 font-medium text-[#C84673]">
                      API reference
                      <ArrowUpRight size={13} />
                    </span>
                  </div>
                </CardContent>
              </Card>
            </div>

            <Card className={cardClass}>
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-2">
                  <CardTitle className={cardTitleClass}>Active numbers</CardTitle>
                  <span className="rounded-full bg-[#F5F5F5] px-2 py-0.5 text-[12px] font-medium text-[#525252]">
                    1 number
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <Button type="button" variant="outline" size="sm" className={outlineClass}>
                    Manage
                    <ArrowUpRight size={14} />
                  </Button>
                  <Button type="button" size="sm" className={primaryClass}>
                    Add number
                  </Button>
                </div>
              </div>

              <CardContent className="mt-4">
                <div className="flex flex-wrap items-center gap-3 rounded-[12px] border border-solid border-[#E6E6E6] bg-[#FAFAFA] px-4 py-3">
                  <span className="grid h-8 w-8 place-items-center rounded-full bg-white text-[#141414]">
                    <PhoneCall size={16} />
                  </span>
                  <div className="min-w-0">
                    <p className="m-0 text-[13px] font-semibold text-[#141414]">+91806xxxxxx</p>
                    <p className="m-0 text-[12px] text-[#525252]">Karnataka, IN</p>
                  </div>
                  <span className="ml-auto flex items-center gap-1.5 text-[12px] font-medium text-[#141414]">
                    <span className="h-2 w-2 rounded-full bg-[#141414]" aria-hidden="true" />
                    Active
                  </span>
                </div>
              </CardContent>
            </Card>
          </div>
        </main>
      </div>

      {toastVisible && (
        <div className="fixed bottom-5 right-5 z-50 flex items-center gap-2 rounded-[12px] bg-[#141414] px-4 py-3 text-sm font-medium text-white shadow-lg">
          <Check size={16} />
          API Key Generated
        </div>
      )}
    </div>
  );
}
