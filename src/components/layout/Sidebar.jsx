
import { useState } from "react";
import {
  LayoutDashboard,
  Files,
  Sparkles,
  Settings,
  HelpCircle,
  LogOut,
  Brain,
  Upload,
  ChevronRight,
  Menu,
  X,
  Star,
  History,
  Bell,
  WandSparkles,
} from "lucide-react";

import { NavLink } from "react-router-dom";

const menuItems = [
  { label: "Dashboard", icon: LayoutDashboard, path: "/" },
  { label: "My Documents", icon: Files, path: "/documents" },
  { label: "Favorites", icon: Star, path: "/favorites" },
  { label: "Activity History", icon: History, path: "/activity" },
  { label: "Notifications", icon: Bell, path: "/notifications" },
  { label: "Upload Document", icon: Upload, path: "/upload" },
  { label: "AI Assistant", icon: Sparkles, path: "/assistant" },
  { label: "AI Templates", icon: WandSparkles, path: "/templates" },
];

export default function Sidebar() {
  const [isOpen, setIsOpen] = useState(false);

  const linkClass = ({ isActive }) =>
    `group flex w-full shrink-0 items-center gap-3 rounded-xl px-4 py-2.5 text-sm font-medium transition-all duration-200 ${
      isActive
        ? "bg-[#E6F5F2] text-[#0D766E]"
        : "text-[#647875] hover:bg-[#F3F8F6] hover:text-[#172B2A]"
    }`;

  const closeMenu = () => setIsOpen(false);

  return (
    <>
      {/* Mobile Menu Button */}
      <button
        type="button"
        onClick={() => setIsOpen(true)}
        aria-label="Open navigation menu"
        className="fixed left-4 top-4 z-50 flex h-10 w-10 items-center justify-center rounded-xl border border-[#DDE7E5] bg-white text-[#172B2A] shadow-sm transition hover:bg-[#F3F8F6] md:hidden"
      >
        <Menu size={21} />
      </button>

      {/* Mobile Overlay */}
      {isOpen && (
        <button
          type="button"
          aria-label="Close navigation menu"
          onClick={closeMenu}
          className="fixed inset-0 z-40 bg-[#172B2A]/40 md:hidden"
        />
      )}

      {/* Sidebar */}
      <aside
        className={`fixed left-0 top-0 z-50 flex h-dvh w-72 max-w-[85vw] flex-col overflow-hidden border-r border-[#DDE7E5] bg-white px-5 py-5 shadow-xl transition-transform duration-300 md:w-64 md:translate-x-0 md:shadow-none ${
          isOpen ? "translate-x-0" : "-translate-x-full md:translate-x-0"
        }`}
      >
        {/* Logo */}
        <div className="mb-6 flex shrink-0 items-center justify-between px-2">
          <div className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#172B2A] text-[#5EEAD4] shadow-sm">
              <Brain size={23} strokeWidth={2.2} />
            </div>

            <div>
              <h1 className="text-xl font-extrabold tracking-tight text-[#172B2A]">
                Briefio<span className="text-[#0D9488]">.</span>
              </h1>
              <p className="text-[11px] font-medium tracking-wide text-[#94A3A0]">
                AI DOCUMENT INTELLIGENCE
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={closeMenu}
            aria-label="Close menu"
            className="rounded-lg p-2 text-[#647875] hover:bg-[#F3F8F6] md:hidden"
          >
            <X size={20} />
          </button>
        </div>

        {/* Workspace Label */}
        <div className="mb-3 shrink-0 px-3">
          <p className="text-[10px] font-bold uppercase tracking-[0.15em] text-[#94A3A0]">
            Workspace
          </p>
        </div>

        {/* Scrollable Navigation */}
        <nav className="min-h-0 flex-1 space-y-1.5 overflow-y-auto overscroll-contain pb-4 pr-1">
          {menuItems.map((item) => {
            const Icon = item.icon;

            return (
              <NavLink
                key={item.label}
                to={item.path}
                end={item.path === "/"}
                onClick={closeMenu}
                className={linkClass}
              >
                {({ isActive }) => (
                  <>
                    <Icon size={19} strokeWidth={isActive ? 2.3 : 1.9} />
                    <span className="flex-1">{item.label}</span>
                    {isActive && (
                      <ChevronRight
                        size={15}
                        className="text-[#0D9488]"
                      />
                    )}
                  </>
                )}
              </NavLink>
            );
          })}
        </nav>

        {/* Fixed Bottom Section */}
        <div className="shrink-0 border-t border-[#E8EFEC] bg-white pt-3">
          <p className="mb-2 px-3 text-[10px] font-bold uppercase tracking-[0.15em] text-[#94A3A0]">
            Support
          </p>

          <div className="space-y-1.5">
            <NavLink
              to="/help"
              onClick={closeMenu}
              className={linkClass}
            >
              <HelpCircle size={19} />
              <span>Help Center</span>
            </NavLink>

            <NavLink
              to="/settings"
              onClick={closeMenu}
              className={linkClass}
            >
              <Settings size={19} />
              <span>Settings</span>
            </NavLink>
          </div>

          {/* User Profile */}
          <div className="mt-3 border-t border-[#E8EFEC] pt-3">
            <div className="flex items-center gap-3 rounded-xl p-2 transition hover:bg-[#F5F9F7]">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#CCFBF1] text-sm font-bold text-[#0F766E]">
                JB
              </div>

              <div className="min-w-0">
                <p className="truncate text-sm font-semibold text-[#172B2A]">
                  Jihad Belarbi
                </p>
                <p className="text-xs text-[#94A3A0]">Free Plan</p>
              </div>

              <button
                type="button"
                aria-label="Log out"
                className="ml-auto rounded-lg p-2 text-[#94A3A0] transition hover:bg-red-50 hover:text-red-500"
              >
                <LogOut size={17} />
              </button>
            </div>
          </div>
        </div>
      </aside>
    </>
  );
}
