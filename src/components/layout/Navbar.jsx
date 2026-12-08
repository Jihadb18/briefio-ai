
import { useState, useEffect, useRef } from "react";
import {
  Search,
  Bell,
  Plus,
  ChevronDown,
  User,
  Settings,
  LogOut,
  FileText,
  Sparkles,
  CheckCircle2,
  Clock,
  ArrowRight,
} from "lucide-react";

import { Link, useLocation } from "react-router-dom";

const pageInfo = {
  "/": {
    breadcrumb: "Workspace / Dashboard",
    title: "Overview",
  },
  "/documents": {
    breadcrumb: "Workspace / Documents",
    title: "My Documents",
  },
  "/upload": {
    breadcrumb: "Workspace / Upload",
    title: "Upload Document",
  },
  "/assistant": {
    breadcrumb: "Workspace / AI Assistant",
    title: "AI Assistant",
  },
  "/settings": {
    breadcrumb: "Workspace / Settings",
    title: "Settings",
  },
  "/help": {
    breadcrumb: "Workspace / Help Center",
    title: "Help Center",
  },
  "/favorites": {
    breadcrumb: "Workspace / Favorites",
    title: "Favorites",
  },
  "/activity": {
    breadcrumb: "Workspace / Activity",
    title: "Activity History",
  },
  "/notifications": {
    breadcrumb: "Workspace / Notifications",
    title: "Notifications",
  },
  "/templates": {
    breadcrumb: "Workspace / AI Templates",
    title: "AI Templates",
  },
  "/onboarding": {
    breadcrumb: "Getting Started",
    title: "Welcome to Briefio",
  },
};

const recentNotifications = [
  {
    id: 1,
    title: "Document analysis completed",
    message: "Annual Business Report.pdf is ready.",
    time: "10 min ago",
    icon: FileText,
    color: "bg-emerald-50 text-emerald-600",
    unread: true,
  },
  {
    id: 2,
    title: "AI summary is ready",
    message: "Your key insights are ready to review.",
    time: "1 hour ago",
    icon: Sparkles,
    color: "bg-teal-50 text-teal-600",
    unread: true,
  },
  {
    id: 3,
    title: "Document uploaded",
    message: "Marketing Strategy 2026.pdf uploaded.",
    time: "Yesterday",
    icon: CheckCircle2,
    color: "bg-slate-100 text-slate-600",
    unread: false,
  },
];

export default function Navbar() {
  const location = useLocation();

  const [showProfile, setShowProfile] = useState(false);
  const [showNotifications, setShowNotifications] = useState(false);
  const [search, setSearch] = useState("");

  const navbarRef = useRef(null);

  const currentPage = pageInfo[location.pathname] || {
    breadcrumb: "Workspace / Documents",
    title: location.pathname.startsWith("/documents/")
      ? "Document Details"
      : "Workspace",
  };

  const unreadCount = recentNotifications.filter(
    (notification) => notification.unread
  ).length;

  // Close dropdowns when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (
        navbarRef.current &&
        !navbarRef.current.contains(event.target)
      ) {
        setShowProfile(false);
        setShowNotifications(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  // Close dropdowns when navigating to another page
  useEffect(() => {
    setShowProfile(false);
    setShowNotifications(false);
  }, [location.pathname]);

  return (
    <header
      ref={navbarRef}
      className="sticky top-0 z-30 flex min-h-20 w-full items-center justify-between gap-3 border-b border-[#DDE7E5] bg-white/95 px-4 py-3 backdrop-blur-md sm:px-6 lg:px-8"
    >
      {/* Page Information */}
      <div className="ml-12 min-w-0 flex-1 md:ml-0">
        <p className="truncate text-[11px] font-medium text-[#94A3A0] sm:text-xs">
          {currentPage.breadcrumb}
        </p>

        <h2 className="mt-1 truncate text-base font-bold tracking-tight text-[#172B2A] sm:text-lg">
          {currentPage.title}
        </h2>
      </div>

      {/* Actions */}
      <div className="flex shrink-0 items-center gap-2 sm:gap-3">
        {/* Search */}
        <div className="hidden items-center gap-2 rounded-xl border border-[#DDE7E5] bg-[#F8FAF9] px-3 py-2.5 transition focus-within:border-[#0D9488] focus-within:ring-2 focus-within:ring-[#CCFBF1] lg:flex">
          <Search size={17} className="shrink-0 text-[#94A3A0]" />

          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search documents..."
            className="w-36 bg-transparent text-sm text-[#172B2A] outline-none placeholder:text-[#94A3A0] xl:w-44"
          />
        </div>

        {/* Notifications */}
        <div className="relative">
          <button
            type="button"
            onClick={() => {
              setShowNotifications((prev) => !prev);
              setShowProfile(false);
            }}
            className="relative flex h-10 w-10 items-center justify-center rounded-xl border border-[#DDE7E5] text-[#647875] transition hover:bg-[#F3F8F6] hover:text-[#0D9488]"
            aria-label="Notifications"
            aria-expanded={showNotifications}
          >
            <Bell size={19} />

            {unreadCount > 0 && (
              <span className="absolute -right-1 -top-1 flex h-[18px] min-w-[18px] items-center justify-center rounded-full border-2 border-white bg-[#0D9488] px-1 text-[9px] font-bold text-white">
                {unreadCount}
              </span>
            )}
          </button>

          {showNotifications && (
            <div className="fixed left-4 right-4 top-20 z-50 mx-auto max-h-[75vh] max-w-80 overflow-y-auto rounded-2xl border border-[#DDE7E5] bg-white shadow-xl sm:absolute sm:left-auto sm:right-0 sm:top-12 sm:mx-0 sm:w-80">
              <div className="flex items-center justify-between border-b border-[#E8EFEC] px-4 py-4">
                <div>
                  <h3 className="text-sm font-bold text-[#172B2A]">
                    Notifications
                  </h3>
                  <p className="mt-0.5 text-xs text-[#94A3A0]">
                    {unreadCount} unread notifications
                  </p>
                </div>

                <span className="rounded-lg bg-[#E6F5F2] px-2 py-1 text-xs font-bold text-[#0D9488]">
                  {unreadCount} New
                </span>
              </div>

              <div className="divide-y divide-[#F0F4F2]">
                {recentNotifications.map((notification) => {
                  const Icon = notification.icon;

                  return (
                    <div
                      key={notification.id}
                      className="flex gap-3 px-4 py-3.5 transition hover:bg-[#F8FAF9]"
                    >
                      <div
                        className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl ${notification.color}`}
                      >
                        <Icon size={17} />
                      </div>

                      <div className="min-w-0 flex-1">
                        <div className="flex items-center gap-2">
                          <p className="truncate text-xs font-bold text-[#172B2A]">
                            {notification.title}
                          </p>

                          {notification.unread && (
                            <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#0D9488]" />
                          )}
                        </div>

                        <p className="mt-1 line-clamp-2 text-xs leading-5 text-[#647875]">
                          {notification.message}
                        </p>

                        <div className="mt-1.5 flex items-center gap-1 text-[10px] text-[#94A3A0]">
                          <Clock size={11} />
                          {notification.time}
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>

              <Link
                to="/notifications"
                onClick={() => setShowNotifications(false)}
                className="flex items-center justify-center gap-2 border-t border-[#E8EFEC] px-4 py-3.5 text-xs font-bold text-[#0D9488] transition hover:bg-[#F3F8F6]"
              >
                View all notifications
                <ArrowRight size={14} />
              </Link>
            </div>
          )}
        </div>

        {/* Upload */}
        <Link
          to="/upload"
          className="flex h-10 items-center justify-center gap-2 rounded-xl bg-[#0D9488] px-3 text-sm font-semibold text-white shadow-sm transition hover:bg-[#0F766E] sm:px-4"
        >
          <Plus size={18} />
          <span className="hidden sm:inline">Upload Document</span>
        </Link>

        {/* Profile */}
        <div className="relative">
          <button
            type="button"
            onClick={() => {
              setShowProfile((prev) => !prev);
              setShowNotifications(false);
            }}
            className="flex items-center gap-1 rounded-xl p-1 transition hover:bg-[#F3F8F6] sm:gap-2 sm:p-1.5"
            aria-label="Profile menu"
            aria-expanded={showProfile}
          >
            <div className="flex h-9 w-9 items-center justify-center rounded-full bg-[#CCFBF1] text-sm font-bold text-[#0F766E]">
              JB
            </div>

            <ChevronDown
              size={16}
              className="hidden text-[#94A3A0] sm:block"
            />
          </button>

          {showProfile && (
            <div className="absolute right-0 top-12 z-50 w-52 rounded-2xl border border-[#DDE7E5] bg-white p-2 shadow-xl">
              <div className="border-b border-[#E8EFEC] px-3 py-3">
                <p className="text-sm font-bold text-[#172B2A]">
                  Jihad Belarbi
                </p>
                <p className="text-xs text-[#94A3A0]">Free Plan</p>
              </div>

              <Link
                to="/settings"
                onClick={() => setShowProfile(false)}
                className="flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-sm text-[#647875] transition hover:bg-[#F3F8F6] hover:text-[#0D9488]"
              >
                <User size={16} />
                My Profile
              </Link>

              <Link
                to="/settings"
                onClick={() => setShowProfile(false)}
                className="flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-sm text-[#647875] transition hover:bg-[#F3F8F6] hover:text-[#0D9488]"
              >
                <Settings size={16} />
                Settings
              </Link>

              <button
                type="button"
                className="flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-sm text-red-500 transition hover:bg-red-50"
              >
                <LogOut size={16} />
                Log out
              </button>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}
