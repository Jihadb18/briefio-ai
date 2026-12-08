
import { useMemo, useState } from "react";
import {
  Bell,
  FileText,
  Sparkles,
  CheckCircle2,
  AlertCircle,
  Trash2,
  CheckCheck,
  Search,
  Filter,
  Clock,
  Inbox,
} from "lucide-react";

import Sidebar from "../components/layout/Sidebar";
import Navbar from "../components/layout/Navbar";

const initialNotifications = [
  {
    id: 1,
    type: "success",
    title: "Document analysis completed",
    message: "Annual Business Report.pdf has been successfully analyzed.",
    time: "10 minutes ago",
    date: "Today",
    read: false,
    icon: FileText,
  },
  {
    id: 2,
    type: "ai",
    title: "AI summary is ready",
    message: "Your summary and key insights are ready to review.",
    time: "1 hour ago",
    date: "Today",
    read: false,
    icon: Sparkles,
  },
  {
    id: 3,
    type: "info",
    title: "Welcome to Briefio AI",
    message: "Your workspace is ready. Start by uploading your first document.",
    time: "3 hours ago",
    date: "Today",
    read: true,
    icon: Bell,
  },
  {
    id: 4,
    type: "success",
    title: "Document uploaded",
    message: "Marketing Strategy 2026.pdf was uploaded successfully.",
    time: "Yesterday",
    date: "Yesterday",
    read: true,
    icon: CheckCircle2,
  },
  {
    id: 5,
    type: "warning",
    title: "Storage reminder",
    message: "Keep your workspace organized by reviewing old documents.",
    time: "Yesterday",
    date: "Yesterday",
    read: true,
    icon: AlertCircle,
  },
  {
    id: 6,
    type: "ai",
    title: "New AI feature available",
    message: "You can now explore key insights from your documents.",
    time: "2 days ago",
    date: "Earlier",
    read: true,
    icon: Sparkles,
  },
];

const filters = ["All", "Unread", "Read"];

export default function NotificationsPage() {
  const [notifications, setNotifications] = useState(initialNotifications);
  const [activeFilter, setActiveFilter] = useState("All");
  const [search, setSearch] = useState("");

  const unreadCount = notifications.filter((item) => !item.read).length;

  const filteredNotifications = useMemo(() => {
    return notifications.filter((item) => {
      const matchesFilter =
        activeFilter === "All" ||
        (activeFilter === "Unread" && !item.read) ||
        (activeFilter === "Read" && item.read);

      const matchesSearch =
        item.title.toLowerCase().includes(search.toLowerCase()) ||
        item.message.toLowerCase().includes(search.toLowerCase());

      return matchesFilter && matchesSearch;
    });
  }, [notifications, activeFilter, search]);

  const markAsRead = (id) => {
    setNotifications((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, read: true } : item
      )
    );
  };

  const markAllAsRead = () => {
    setNotifications((prev) =>
      prev.map((item) => ({ ...item, read: true }))
    );
  };

  const deleteNotification = (id) => {
    setNotifications((prev) => prev.filter((item) => item.id !== id));
  };

  const clearAll = () => {
    setNotifications([]);
  };

  const groupedNotifications = ["Today", "Yesterday", "Earlier"]
    .map((date) => ({
      date,
      items: filteredNotifications.filter((item) => item.date === date),
    }))
    .filter((group) => group.items.length > 0);

  const typeStyles = {
    success: "bg-emerald-50 text-emerald-600",
    ai: "bg-teal-50 text-teal-600",
    info: "bg-slate-100 text-slate-600",
    warning: "bg-amber-50 text-amber-600",
  };

  return (
    <div className="min-h-screen bg-[#F8FAF9]">
      <Sidebar />

      <main className="min-w-0 md:ml-64">
        <Navbar />

        <div className="mx-auto w-full max-w-7xl space-y-7 p-4 sm:p-6 lg:p-8">
          {/* Header */}
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
            <div>
              <div className="mb-2 flex items-center gap-2 text-sm text-[#647875]">
                <Bell size={16} />
                <span>Workspace</span>
                <span>/</span>
                <span className="text-[#172B2A]">Notifications</span>
              </div>

              <h1 className="text-2xl font-bold text-[#172B2A] sm:text-3xl">
                Notifications
              </h1>

              <p className="mt-2 text-sm text-[#647875]">
                Stay updated on everything happening in your workspace.
              </p>
            </div>

            <div className="flex flex-wrap gap-2">
              <button
                onClick={markAllAsRead}
                disabled={unreadCount === 0}
                className="flex items-center justify-center gap-2 rounded-xl border border-[#DDE7E5] bg-white px-4 py-2.5 text-sm font-semibold text-[#172B2A] transition hover:bg-[#F3F8F6] disabled:cursor-not-allowed disabled:opacity-40"
              >
                <CheckCheck size={16} />
                Mark all as read
              </button>

              <button
                onClick={clearAll}
                disabled={notifications.length === 0}
                className="flex items-center justify-center gap-2 rounded-xl border border-red-100 bg-white px-4 py-2.5 text-sm font-semibold text-red-500 transition hover:bg-red-50 disabled:cursor-not-allowed disabled:opacity-40"
              >
                <Trash2 size={16} />
                Clear all
              </button>
            </div>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
            <div className="rounded-2xl border border-[#DDE7E5] bg-white p-5">
              <div className="flex items-center justify-between">
                <p className="text-sm font-medium text-[#647875]">
                  Total notifications
                </p>
                <div className="rounded-xl bg-[#F3F8F6] p-2.5 text-[#647875]">
                  <Inbox size={19} />
                </div>
              </div>
              <p className="mt-3 text-3xl font-bold text-[#172B2A]">
                {notifications.length}
              </p>
            </div>

            <div className="rounded-2xl border border-[#DDE7E5] bg-white p-5">
              <div className="flex items-center justify-between">
                <p className="text-sm font-medium text-[#647875]">
                  Unread
                </p>
                <div className="rounded-xl bg-teal-50 p-2.5 text-[#0D9488]">
                  <Bell size={19} />
                </div>
              </div>
              <p className="mt-3 text-3xl font-bold text-[#0D9488]">
                {unreadCount}
              </p>
            </div>

            <div className="rounded-2xl border border-[#DDE7E5] bg-white p-5">
              <div className="flex items-center justify-between">
                <p className="text-sm font-medium text-[#647875]">
                  Read
                </p>
                <div className="rounded-xl bg-emerald-50 p-2.5 text-emerald-600">
                  <CheckCircle2 size={19} />
                </div>
              </div>
              <p className="mt-3 text-3xl font-bold text-[#172B2A]">
                {notifications.length - unreadCount}
              </p>
            </div>
          </div>

          {/* Filters */}
          <div className="flex flex-col gap-4 rounded-2xl border border-[#DDE7E5] bg-white p-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex gap-2 overflow-x-auto">
              {filters.map((filter) => (
                <button
                  key={filter}
                  onClick={() => setActiveFilter(filter)}
                  className={`shrink-0 rounded-xl px-4 py-2 text-sm font-semibold transition ${
                    activeFilter === filter
                      ? "bg-[#E6F5F2] text-[#0D9488]"
                      : "text-[#647875] hover:bg-[#F3F8F6]"
                  }`}
                >
                  {filter}
                  {filter === "Unread" && unreadCount > 0 && (
                    <span className="ml-2 rounded-full bg-[#0D9488] px-2 py-0.5 text-xs text-white">
                      {unreadCount}
                    </span>
                  )}
                </button>
              ))}
            </div>

            <div className="relative w-full sm:max-w-xs">
              <Search
                size={17}
                className="absolute left-3 top-1/2 -translate-y-1/2 text-[#94A3A0]"
              />
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search notifications..."
                className="w-full rounded-xl border border-[#DDE7E5] bg-[#F8FAF9] py-2.5 pl-10 pr-4 text-sm outline-none transition focus:border-[#0D9488] focus:ring-2 focus:ring-[#0D9488]/10"
              />
            </div>
          </div>

          {/* Notification list */}
          <div className="space-y-6">
            {groupedNotifications.map((group) => (
              <section key={group.date}>
                <div className="mb-3 flex items-center gap-3">
                  <h2 className="text-sm font-bold text-[#172B2A]">
                    {group.date}
                  </h2>
                  <div className="h-px flex-1 bg-[#DDE7E5]" />
                </div>

                <div className="space-y-3">
                  {group.items.map((item) => {
                    const Icon = item.icon;

                    return (
                      <div
                        key={item.id}
                        className={`group flex flex-col gap-4 rounded-2xl border p-4 transition sm:flex-row sm:items-start sm:p-5 ${
                          item.read
                            ? "border-[#DDE7E5] bg-white"
                            : "border-[#B9E6DD] bg-[#F4FBF9]"
                        }`}
                      >
                        <div
                          className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl ${
                            typeStyles[item.type]
                          }`}
                        >
                          <Icon size={20} />
                        </div>

                        <div className="min-w-0 flex-1">
                          <div className="flex flex-wrap items-center gap-2">
                            <h3 className="text-sm font-bold text-[#172B2A]">
                              {item.title}
                            </h3>

                            {!item.read && (
                              <span className="h-2 w-2 rounded-full bg-[#0D9488]" />
                            )}
                          </div>

                          <p className="mt-1 text-sm leading-6 text-[#647875]">
                            {item.message}
                          </p>

                          <div className="mt-3 flex items-center gap-1.5 text-xs text-[#94A3A0]">
                            <Clock size={13} />
                            {item.time}
                          </div>
                        </div>

                        <div className="flex shrink-0 items-center gap-2 sm:justify-end">
                          {!item.read && (
                            <button
                              onClick={() => markAsRead(item.id)}
                              className="rounded-lg px-3 py-2 text-xs font-semibold text-[#0D9488] transition hover:bg-[#E6F5F2]"
                            >
                              Mark as read
                            </button>
                          )}

                          <button
                            onClick={() => deleteNotification(item.id)}
                            aria-label="Delete notification"
                            className="rounded-lg p-2 text-[#94A3A0] transition hover:bg-red-50 hover:text-red-500"
                          >
                            <Trash2 size={17} />
                          </button>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </section>
            ))}

            {filteredNotifications.length === 0 && (
              <div className="rounded-2xl border border-dashed border-[#DDE7E5] bg-white px-5 py-16 text-center">
                <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-[#F3F8F6] text-[#94A3A0]">
                  <Filter size={25} />
                </div>

                <h3 className="mt-4 text-lg font-bold text-[#172B2A]">
                  No notifications found
                </h3>

                <p className="mt-2 text-sm text-[#647875]">
                  {notifications.length === 0
                    ? "You're all caught up. New updates will appear here."
                    : "Try changing your filter or search keyword."}
                </p>

                {(search || activeFilter !== "All") && (
                  <button
                    onClick={() => {
                      setSearch("");
                      setActiveFilter("All");
                    }}
                    className="mt-5 rounded-xl bg-[#0D9488] px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-[#0F766E]"
                  >
                    Clear filters
                  </button>
                )}
              </div>
            )}
          </div>

          <div className="rounded-xl border border-[#DDE7E5] bg-[#F3F8F6] p-4 text-center text-xs text-[#647875]">
            Notifications are currently demo data. Real-time updates will be
            connected when the backend is implemented.
          </div>
        </div>
      </main>
    </div>
  );
}
