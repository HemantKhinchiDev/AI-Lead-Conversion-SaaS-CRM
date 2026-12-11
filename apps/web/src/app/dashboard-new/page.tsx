"use client";

import { useState, type ReactNode } from "react";
import type { LucideIcon } from "lucide-react";
import type { ReactElement } from "react";
import {
  BarChart3,
  BookOpen,
  Bot,
  CalendarClock,
  ChartLine,
  ChevronDown,
  Code,
  Code2,
  Cpu,
  FlaskConical,
  Folder,
  Gift,
  Home,
  LayoutGrid,
  List,
  MessageSquarePlus,
  Network,
  PanelLeftClose,
  Phone,
  PhoneIncoming,
  PhoneOutgoing,
  Plug,
  Search,
  Settings,
  Sparkles,
  Star,
  Users,
  Workflow,
  Zap,
} from "lucide-react";

import { Button } from "../../components/ui/button";
import { Card } from "../../components/ui/card";

type IconType = LucideIcon | ((props: { size?: number; className?: string }) => ReactElement);

type NavEntry = {
  label: string;
  icon: IconType;
  badge?: "Beta" | "New";
  dropdown?: boolean;
};

const RAIL_ITEMS: NavEntry[] = [
  { label: "Settings", icon: Settings },
  { label: "Bot", icon: Bot },
  { label: "Code", icon: Code },
  { label: "Robot", icon: Cpu },
  { label: "Gear", icon: Settings },
  { label: "Sparkle", icon: Sparkles },
  { label: "List", icon: List },
  { label: "Star", icon: Star },
];

const BUILD_ITEMS: NavEntry[] = [
  { label: "Agents", icon: Bot },
  { label: "Workflows", icon: Workflow },
  { label: "Knowledge base", icon: BookOpen },
  { label: "Integrations", icon: Plug },
];

const DEPLOY_ITEMS: NavEntry[] = [
  { label: "Phone numbers", icon: Phone },
  { label: "Inbound calls", icon: PhoneIncoming },
  { label: "Outbound campaigns", icon: PhoneOutgoing },
  { label: "Experiments", icon: FlaskConical, badge: "Beta" },
  { label: "Deploy with code", icon: Code },
];

const MONITOR_ITEMS: NavEntry[] = [
  { label: "Agent analytics", icon: BarChart3 },
  { label: "Workflow Analytics", icon: ChartLine },
  { label: "Connect", icon: Network, badge: "New" },
  { label: "Boards", icon: LayoutGrid },
  { label: "Call logs", icon: ScrollTextIcon, dropdown: true },
];

const SUBMENU_ITEMS: NavEntry[] = [
  { label: "New chat", icon: MessageSquarePlus },
  { label: "Connectors", icon: Plug },
  { label: "Skills", icon: Sparkles },
  { label: "Agents", icon: Bot },
  { label: "Scheduled tasks", icon: CalendarClock },
  { label: "Knowledge base", icon: BookOpen },
  { label: "Custom APIs", icon: Code2 },
];

const MAIN_MENU_ITEMS: NavEntry[] = [
  { label: "Cowork", icon: Users },
  { label: "Sarvam API", icon: Network },
  { label: "Voice Agents", icon: Phone },
  { label: "Content Studio", icon: Sparkles },
  { label: "Document AI", icon: BookOpen },
  { label: "Token Factory", icon: FlaskConical },
];

const HOURS = [
  "12AM","1AM","2AM","3AM","4AM","5AM","6AM","7AM","8AM","9AM","10AM","11AM",
  "12PM","1PM","2PM","3PM","4PM","5PM","6PM","7PM","8PM","9PM","10PM","11PM",
];

const AGENTS = [
  { name: "Conversation Agent 7652", email: "hmnt07@gmail.com", edited: "4d ago", tint: "bg-[#FFF7F2]", iconColor: "text-[#F0783C]" },
  { name: "Conversation Agent 5735", email: "hmnt07@gmail.com", edited: "4d ago", tint: "bg-[#FCEAF0]", iconColor: "text-[#C84673]" },
];

const TEMPLATE_TABS = ["All", "Collections", "Reminder", "Recovery", "Lead qualification"];
const TEMPLATES = [
  { name: "Collections", description: "Follow up on pending payments with a polite voice agent." },
  { name: "Reminder", description: "Send timely reminders for appointments and renewals." },
  { name: "Recovery", description: "Re-engage cold leads before they are lost." },
];

function ScrollTextIcon({ size = 16, className }: { size?: number; className?: string }) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <path d="M15 12h-5" />
      <path d="M15 8h-5" />
      <path d="M19 17V5a2 2 0 0 0-2-2H4" />
      <path d="M8 21h12a2 2 0 0 0 2-2v-1a1 1 0 0 0-1-1H11a1 1 0 0 0-1 1v1a2 2 0 1 1-4 0V5a2 2 0 1 0-4 0v2a1 1 0 0 0 1 1h3" />
    </svg>
  );
}

function RailButton({ item, active, onClick }: { item: NavEntry; active: boolean; onClick: () => void }) {
  const Icon = item.icon;
  return (
    <div className="group relative flex">
      <button type="button" onClick={onClick} aria-label={item.label}
        className={`sidebar-nav grid h-10 w-10 place-items-center text-[#525252] ${active ? "active text-[#141414]" : "bg-white"}`}>
        <Icon size={20} />
      </button>
      <span className="pointer-events-none absolute left-full top-1/2 z-30 ml-2 hidden -translate-y-1/2 whitespace-nowrap rounded-[8px] bg-[#212121] px-[10px] py-[6px] font-[family-name:Matter,system-ui,sans-serif] text-[14px] text-[#FFFFFF] opacity-0 transition-opacity duration-150 ease-in-out group-hover:opacity-100 lg:block">
        {item.label}
      </span>
    </div>
  );
}

function trailingFor(item: NavEntry): ReactNode {
  if (item.badge === "New") return <span className="inline-flex h-5 shrink-0 items-center rounded-[12px] bg-[#F5F5F5] px-2 text-[12px] text-[#141414]">New</span>;
  if (item.badge === "Beta") return <span className="inline-flex h-5 shrink-0 items-center rounded-[12px] bg-[#F5F5F5] px-2 text-[12px] text-[#141414]">Beta</span>;
  if (item.dropdown) return <ChevronDown size={14} className="shrink-0 text-[#525252]" />;
  return null;
}

function NavButton({ item, active, onClick }: { item: NavEntry; active: boolean; onClick: () => void }) {
  const Icon = item.icon;
  return (
    <button type="button" onClick={onClick}
      className={`sidebar-nav flex h-9 w-full items-center gap-2 px-3 text-left text-[15px] ${active ? "active text-[#141414]" : "text-[#525252]"}`}>
      <Icon size={16} className="shrink-0" />
      <span className="min-w-0 flex-1 truncate font-normal leading-[145%]">{item.label}</span>
      {trailingFor(item)}
    </button>
  );
}

function NavGroup({ label, items, activeNav, onSelect }: { label: string; items: NavEntry[]; activeNav: string; onSelect: (label: string) => void }) {
  return (
    <div>
      <p className="px-3 pb-1 text-[15px] font-normal leading-[145%] text-[#525252]">{label}</p>
      <div className="flex w-full flex-col gap-0.5">
        {items.map((item) => <NavButton key={item.label} item={item} active={activeNav === item.label} onClick={() => onSelect(item.label)} />)}
      </div>
    </div>
  );
}

function SubMenuBody({ activeNav, onSelect, onClose }: { activeNav: string; onSelect: (label: string) => void; onClose: () => void }) {
  return (
    <div className="flex h-full w-[248px] flex-col rounded-l-[12px] bg-[#FFFFFF] px-3 py-3">
      <div className="flex items-center justify-between gap-2 pb-3">
        <h2 className="truncate font-[family-name:'Season_Mix',Matter,system-ui,sans-serif] text-[20px] font-medium leading-[120%] text-[#141414]">Cowork</h2>
        <button type="button" aria-label="Collapse sub menu" onClick={onClose} className="grid h-8 w-8 shrink-0 place-items-center rounded-[8px] text-[#525252] transition-colors duration-200 hover:bg-[#F5F5F5]">
          <PanelLeftClose size={16} />
        </button>
      </div>
      <nav className="flex min-h-0 flex-1 flex-col">
        <div className="flex min-h-0 flex-1 flex-col gap-0.5 overflow-y-auto pb-2">
          {SUBMENU_ITEMS.map((item) => <NavButton key={item.label} item={item} active={activeNav === item.label} onClick={() => onSelect(item.label)} />)}
        </div>
        <div className="border-t border-[#E6E6E6] pt-3">
          <NavButton item={{ label: "What's new", icon: Gift, badge: "New" }} active={activeNav === "What's new"} onClick={() => onSelect("What's new")} />
        </div>
      </nav>
    </div>
  );
}

function MainMenuBody({ activeNav, onSelect, onClose }: { activeNav: string; onSelect: (label: string) => void; onClose: () => void }) {
  return (
    <div className="flex h-full w-[248px] flex-col rounded-[12px] bg-[#FFFFFF] px-3 py-3 shadow-[0px_0px_16px_rgba(20,20,20,0.08)]">
      <div className="flex items-start justify-between gap-2 pb-3">
        <div className="min-w-0">
          <p className="truncate text-[12px] font-medium leading-[130%] text-[#999999]">Hemant&apos;s Organisation</p>
          <p className="truncate text-[15px] font-medium leading-[130%] text-[#141414]">Hemant&apos;s Workspace</p>
        </div>
        <button type="button" aria-label="Collapse main menu" onClick={onClose} className="grid h-8 w-8 shrink-0 place-items-center rounded-[8px] text-[#525252] transition-colors duration-200 hover:bg-[#F5F5F5]">
          <PanelLeftClose size={16} />
        </button>
      </div>
      <nav className="flex min-h-0 flex-1 flex-col">
        <div className="flex min-h-0 flex-1 flex-col gap-0.5 overflow-y-auto pb-2">
          {MAIN_MENU_ITEMS.map((item) => <NavButton key={item.label} item={item} active={activeNav === item.label} onClick={() => onSelect(item.label)} />)}
        </div>
        <div className="border-t border-[#E6E6E6] pt-3">
          <button type="button" className="sidebar-nav flex h-9 w-full items-center gap-2 px-3 text-left text-[15px] text-[#141414]">
            <span className="grid h-6 w-6 shrink-0 place-items-center rounded-[6px] bg-[#F0F0F0] text-[12px] font-medium text-[#141414]">H</span>
            <span className="min-w-0 flex-1 truncate font-normal leading-[145%]">Hemant kumar</span>
          </button>
        </div>
      </nav>
    </div>
  );
}

export default function DashboardNewPage() {
  const [activeRail, setActiveRail] = useState("Home");
  const [activeNav, setActiveNav] = useState("Home");
  const [recentQuery, setRecentQuery] = useState("");
  const [templateTab, setTemplateTab] = useState("All");
  const [genieOpen, setGenieOpen] = useState(false);
  const [upgradeToast, setUpgradeToast] = useState(false);
  const [submenuOpen, setSubmenuOpen] = useState(false);
  const [mainMenuOpen, setMainMenuOpen] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);

  const filteredAgents = AGENTS.filter((agent) => agent.name.toLowerCase().includes(recentQuery.trim().toLowerCase()));
  const handleUpgrade = () => { setUpgradeToast(true); setTimeout(() => setUpgradeToast(false), 2000); };
  const handleMainMenuSelect = (label: string) => {
    setActiveNav(label);
    if (label === "Cowork") {
      setSubmenuOpen((v) => !v);
      setMainMenuOpen(false);
    }
  };

  return (
    <div className="dash-new flex h-screen w-screen flex-col overflow-x-hidden bg-[#F7F7F7] font-[family-name:Matter,system-ui,sans-serif] text-[#141414]">
      <header className="flex items-center justify-between gap-2 border-b border-[#E6E6E6] bg-[#FFFFFF] px-4 py-3 md:hidden">
        <button type="button" aria-label="Open menu" onClick={() => setDrawerOpen(true)} className="grid h-9 w-9 place-items-center rounded-[8px] text-[#525252] transition-colors duration-200 hover:bg-[#F5F5F5]">
          <List size={20} />
        </button>
        <div className="min-w-0 flex-1 text-center">
          <p className="truncate text-[15px] font-medium leading-[130%] text-[#141414]">Cowork</p>
          <p className="truncate text-[12px] leading-[130%] text-[#999999]">Hemant&apos;s Organisation</p>
        </div>
        <span className="grid h-9 w-9 place-items-center rounded-[8px] bg-[#F0F0F0] text-[12px] font-medium text-[#141414]">H</span>
      </header>

      <div className="flex min-h-0 flex-1 md:gap-3 md:p-3">
        <aside className="hidden md:flex h-full w-[60px] shrink-0 flex-col items-center gap-0.5 rounded-[12px] bg-[#FFFFFF] px-[12px] pt-3 text-[16px] text-[#333333] shadow-[0px_0px_16px_rgba(20,20,20,0.08)] transition-all duration-200">
          <RailButton item={{ label: "Home", icon: Home }} active={activeRail === "Home" && !submenuOpen && !mainMenuOpen} onClick={() => { setActiveRail("Home"); setActiveNav("Home"); setSubmenuOpen(false); setMainMenuOpen((v) => !v); }} />
          {RAIL_ITEMS.map((item) => (
            <RailButton key={item.label} item={item} active={activeRail === item.label}
              onClick={() => {
                setActiveRail(item.label);
                if (item.label === "Bot") { setMainMenuOpen(false); setSubmenuOpen((v) => !v); }
              }} />
          ))}
          <div className="mt-auto flex flex-col items-center gap-0.5 pb-2">
            <RailButton item={{ label: "Folder", icon: Folder }} active={activeRail === "Folder"} onClick={() => setActiveRail("Folder")} />
            <span className="grid h-7 w-7 place-items-center rounded-[8px] bg-[#F0F0F0] text-[12px] font-medium text-[#141414]">H</span>
          </div>
        </aside>

        <div className="relative flex min-w-0 flex-1">
          <div aria-hidden="true" onClick={() => { setSubmenuOpen(false); setMainMenuOpen(false); }}
            className={`hidden md:block lg:hidden fixed inset-0 z-40 bg-[#000000]/50 transition-opacity duration-300 ease-in-out ${submenuOpen || mainMenuOpen ? "opacity-100" : "pointer-events-none opacity-0"}`} />

          <aside className={`hidden md:flex lg:hidden fixed inset-y-0 left-0 md:left-[72px] z-50 transition-transform duration-300 ease-in-out ${submenuOpen ? "translate-x-0" : "-translate-x-full"}`}>
            <SubMenuBody activeNav={activeNav} onSelect={setActiveNav} onClose={() => setSubmenuOpen(false)} />
          </aside>
          <aside className={`hidden md:flex lg:hidden fixed inset-y-0 left-0 md:left-[72px] z-50 transition-transform duration-300 ease-in-out ${mainMenuOpen ? "translate-x-0" : "-translate-x-full"}`}>
            <MainMenuBody activeNav={activeNav} onSelect={handleMainMenuSelect} onClose={() => setMainMenuOpen(false)} />
          </aside>

          <div aria-hidden="true" onClick={() => setDrawerOpen(false)}
            className={`fixed inset-0 z-40 bg-[#000000]/50 transition-opacity duration-300 ease-in-out md:hidden ${drawerOpen ? "opacity-100" : "pointer-events-none opacity-0"}`} />
          <aside className={`fixed inset-y-0 left-0 z-50 flex w-[280px] flex-col bg-[#FFFFFF] transition-transform duration-300 ease-in-out md:hidden ${drawerOpen ? "translate-x-0" : "-translate-x-full"}`}>
            <div className="flex items-center justify-between gap-2 px-4 py-3">
              <p className="truncate text-[15px] font-medium leading-[130%] text-[#141414]">Hemant&apos;s Workspace</p>
              <button type="button" aria-label="Close menu" onClick={() => setDrawerOpen(false)} className="grid h-8 w-8 shrink-0 place-items-center rounded-[8px] text-[#525252] transition-colors duration-200 hover:bg-[#F5F5F5]">
                <PanelLeftClose size={16} />
              </button>
            </div>
            <div className="flex min-h-0 flex-1 flex-col overflow-y-auto px-3 pb-3">
              <div className="flex flex-col gap-0.5">
                {MAIN_MENU_ITEMS.map((item) => <NavButton key={item.label} item={item} active={activeNav === item.label} onClick={() => { setActiveNav(item.label); setDrawerOpen(false); }} />)}
              </div>
              <p className="mt-3 px-3 pb-1 text-[12px] font-medium uppercase tracking-wide text-[#999999]">Cowork</p>
              <div className="flex flex-col gap-0.5">
                {SUBMENU_ITEMS.map((item) => <NavButton key={item.label} item={item} active={activeNav === item.label} onClick={() => { setActiveNav(item.label); setDrawerOpen(false); }} />)}
              </div>
              <div className="mt-auto border-t border-[#E6E6E6] pt-3">
                <button type="button" className="sidebar-nav flex h-9 w-full items-center gap-2 px-3 text-left text-[15px] text-[#141414]">
                  <span className="grid h-6 w-6 shrink-0 place-items-center rounded-[6px] bg-[#F0F0F0] text-[12px] font-medium text-[#141414]">H</span>
                  <span className="min-w-0 flex-1 truncate font-normal leading-[145%]">Hemant kumar</span>
                </button>
              </div>
            </div>
          </aside>

          <aside aria-hidden={!submenuOpen} className={`hidden lg:block h-full shrink-0 overflow-hidden transition-all duration-300 ease-in-out ${submenuOpen ? "w-[248px] opacity-100" : "w-0 opacity-0"}`}>
            <SubMenuBody activeNav={activeNav} onSelect={setActiveNav} onClose={() => setSubmenuOpen(false)} />
          </aside>
          <aside aria-hidden={!mainMenuOpen} className={`hidden lg:block h-full shrink-0 overflow-hidden transition-all duration-300 ease-in-out ${mainMenuOpen ? "w-[248px] mr-3 opacity-100" : "w-0 mr-0 opacity-0"}`}>
            <MainMenuBody activeNav={activeNav} onSelect={handleMainMenuSelect} onClose={() => setMainMenuOpen(false)} />
          </aside>

        <main className={`h-full min-w-0 flex-1 overflow-y-auto overflow-x-hidden bg-[#FFFFFF] p-4 shadow-[0px_0px_16px_rgba(20,20,20,0.08)] transition-all duration-300 ease-in-out md:rounded-[12px] md:p-6 lg:p-8 ${submenuOpen ? "lg:rounded-l-none" : ""}`}>
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h1 className="text-[15px] font-medium text-[#212121]">Home</h1>
          <div className="flex items-center gap-2">
            <div className="relative">
              <button type="button" onClick={() => setGenieOpen((open) => !open)}
                className="inline-flex h-9 items-center gap-2 rounded-[8px] bg-[#F7F7F7] px-3 text-[14px] font-normal text-[#212121] hover:bg-[#F0F0F0] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#212121]">
                <Sparkles size={16} className="text-[#E1A53C]" />
                Ask Genie
              </button>
              {genieOpen && <div className="absolute right-0 top-full z-20 mt-2 rounded-[8px] bg-[#212121] px-2.5 py-1.5 text-[12px] font-medium text-white shadow-[0_10px_15px_-3px_rgb(0_0_0/0.1)]">Hi</div>}
            </div>
            <button type="button" onClick={handleUpgrade}
              className="inline-flex h-9 items-center gap-2 rounded-[8px] bg-[#FCEAF0] px-3 text-[14px] font-medium text-[#C84673] hover:bg-[#FCEAF0] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C84673]">
              <Zap size={16} />
              Upgrade your plan
            </button>
          </div>
        </div>

        <Card className="mt-6 rounded-[12px] border-[#DBDBDB] bg-white p-5 shadow-[0_4px_6px_-1px_rgb(0_0_0/0.1)]">
          <p className="text-[13px] text-[#575757]">Total Live calls</p>
          <p className="mt-1 text-[28px] font-bold leading-none text-[#212121]">1</p>
          <div className="mt-6 flex gap-2">
            <div className="flex w-4 items-center justify-center">
              <span className="rotate-180 whitespace-nowrap text-[12px] text-[#575757] [writing-mode:vertical-rl]">Connectivity Rate (%)</span>
            </div>
            <div className="min-w-0 flex-1">
              <div className="flex gap-2">
                <div className="flex h-56 w-8 flex-col justify-between text-right text-[12px] leading-none text-[#575757]">
                  <span>100</span><span>75</span><span>50</span><span>25</span><span>0</span>
                </div>
                <div className="relative h-56 flex-1">
                  <div className="absolute inset-0 flex flex-col justify-between">
                    <div className="border-t border-dashed border-[#DBDBDB]" />
                    <div className="border-t border-dashed border-[#DBDBDB]" />
                    <div className="border-t border-dashed border-[#DBDBDB]" />
                    <div className="border-t border-dashed border-[#DBDBDB]" />
                    <div className="border-t border-dashed border-[#DBDBDB]" />
                  </div>
                  <div className="absolute inset-0 flex items-end gap-1">
                    {HOURS.map((hour) => (
                      <div key={hour} className="flex h-full flex-1 items-end justify-center">
                        {hour === "9AM" ? <div className="h-full w-3 rounded-t-[2px] bg-[#516CDC]" /> : null}
                      </div>
                    ))}
                  </div>
                </div>
              </div>
              <div className="mt-2 flex gap-2">
                <div className="w-8 shrink-0" />
                <div className="flex flex-1 gap-1">
                  {HOURS.map((hour) => <span key={hour} className="flex-1 text-center text-[10px] text-[#575757]">{hour}</span>)}
                </div>
              </div>
              <p className="mt-2 text-center text-[12px] text-[#575757]">Hour of Day</p>
            </div>
          </div>
        </Card>

        <section className="mt-8">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h2 className="text-[16px] font-semibold text-[#212121]">Recents</h2>
            <div className="flex h-9 w-64 items-center gap-2 rounded-full border border-[#DBDBDB] bg-white px-3">
              <Search size={16} className="shrink-0 text-[#575757]" />
              <input value={recentQuery} onChange={(event) => setRecentQuery(event.target.value)} placeholder="Search" className="w-full bg-transparent text-[14px] text-[#212121] outline-none placeholder:text-[#575757]" />
            </div>
          </div>
          <div className="mt-4 flex items-center justify-between border-b border-[#F0F0F0] pb-2 text-[12px] text-[#575757]">
            <span>Agent</span><span>Last edited</span>
          </div>
          {filteredAgents.map((agent) => (
            <div key={agent.name} className="flex items-center gap-3 border-b border-[#F0F0F0] py-3">
              <span className={`grid h-9 w-9 shrink-0 place-items-center rounded-[8px] ${agent.tint} ${agent.iconColor}`}>
                <Bot size={18} />
              </span>
              <div className="min-w-0 flex-1">
                <p className="truncate text-[14px] font-medium text-[#212121]">{agent.name}</p>
                <p className="truncate text-[12px] text-[#575757]">{agent.email}</p>
              </div>
              <span className="shrink-0 text-[12px] text-[#575757]">{agent.edited}</span>
            </div>
          ))}
          {filteredAgents.length === 0 && <p className="py-6 text-center text-[14px] text-[#575757]">No agents found</p>}
        </section>

        <section className="mt-8">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h2 className="text-[16px] font-semibold text-[#212121]">Agent templates</h2>
            <div className="flex flex-wrap items-center gap-1">
              {TEMPLATE_TABS.map((tab) => (
                <button key={tab} type="button" onClick={() => setTemplateTab(tab)}
                  className={`rounded-[8px] px-3 py-1 text-[14px] transition-colors ${templateTab === tab ? "bg-[#F0F0F0] font-medium text-[#212121]" : "bg-white text-[#575757] hover:bg-[#F0F0F0]"}`}>
                  {tab}
                </button>
              ))}
            </div>
          </div>
          <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {TEMPLATES.map((template) => (
              <Card key={template.name} className="rounded-[12px] border-[#DBDBDB] bg-white p-5 shadow-[0_4px_6px_-1px_rgb(0_0_0/0.1)]">
                <span className="grid h-9 w-9 place-items-center rounded-[8px] bg-[#F0F0F0] text-[#212121]"><Bot size={18} /></span>
                <p className="mt-3 text-[15px] font-medium text-[#212121]">{template.name}</p>
                <p className="mt-1 text-[13px] text-[#575757]">{template.description}</p>
              </Card>
            ))}
          </div>
        </section>
        </main>
        </div>
      </div>

      {upgradeToast && <div className="fixed bottom-6 right-6 z-50 rounded-[12px] bg-[#212121] px-4 py-2.5 text-sm font-medium text-white shadow-[0_10px_15px_-3px_rgb(0_0_0/0.1)]">Upgrade clicked</div>}
    </div>
  );
}
