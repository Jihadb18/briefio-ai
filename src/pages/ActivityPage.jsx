
import { useMemo, useState } from "react";
import {
  Upload,
  FileSearch,
  MessageSquare,
  Trash2,
  Clock,
  Search,
  Filter,
  FileText,
  CheckCircle2,
  CalendarDays,
  ArrowUpRight,
  Sparkles,
} from "lucide-react";

import Sidebar from "../components/layout/Sidebar";
import Navbar from "../components/layout/Navbar";

const activities = [
  {
    id: 1,
    type: "upload",
    title: "Uploaded a document",
    description: "Business_Plan_2026.pdf",
    date: "Today",
    time: "10:42 AM",
    status: "Completed",
  },
  {
    id: 2,
    type: "analysis",
    title: "Analyzed a document",
    description: "Marketing_Strategy.pdf",
    date: "Today",
    time: "09:15 AM",
    status: "Completed",
  },
  {
    id: 3,
    type: "chat",
    title: "Started an AI conversation",
    description: "Questions about Financial Report.pdf",
    date: "Yesterday",
    time: "04:30 PM",
    status: "Completed",
  },
  {
    id: 4,
    type: "upload",
    title: "Uploaded a document",
    description: "Project_Requirements.pdf",
    date: "Yesterday",
    time: "11:20 AM",
    status: "Completed",
  },
  {
    id: 5,
    type: "delete",
    title: "Deleted a document",
    description: "Old_Research.pdf",
    date: "Dec 6, 2026",
    time: "02:45 PM",
    status: "Deleted",
  },
  {
    id: 6,
    type: "analysis",
    title: "Analyzed a document",
    description: "Annual_Report.pdf",
    date: "Dec 5, 2026",
    time: "01:10 PM",
    status: "Completed",
  },
  {
    id: 7,
    type: "chat",
    title: "Started an AI conversation",
    description: "Questions about Annual_Report.pdf",
    date: "Dec 4, 2026",
    time: "03:25 PM",
    status: "Completed",
  },
];

const activityConfig = {
  upload: {
    icon: Upload,
    color: "bg-blue-50 text-blue-600",
    label: "Upload",
  },
  analysis: {
    icon: FileSearch,
    color: "bg-[#E6F5F2] text-[#0D9488]",
    label: "Analysis",
  },
  chat: {
    icon: MessageSquare,
    color: "bg-purple-50 text-purple-600",
    label: "AI Chat",
  },
  delete: {
    icon: Trash2,
    color: "bg-red-50 text-red-500",
    label: "Deletion",
  },
};

const filters = ["All Activities", "Uploads", "Analysis", "AI Chat", "Deletions"];

export default function ActivityPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [activeFilter, setActiveFilter] = useState("All Activities");

  const filteredActivities = useMemo(() => {
    return activities.filter((activity) => {
      const matchesSearch =
        activity.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        activity.description.toLowerCase().includes(searchQuery.toLowerCase());

      const matchesFilter =
        activeFilter === "All Activities" ||
        (activeFilter === "Uploads" && activity.type === "upload") ||
        (activeFilter === "Analysis" && activity.type === "analysis") ||
        (activeFilter === "AI Chat" && activity.type === "chat") ||
        (activeFilter === "Deletions" && activity.type === "delete");

      return matchesSearch && matchesFilter;
    });
  }, [searchQuery, activeFilter]);

  const stats = [
    {
      label: "Total Activities",
      value: activities.length,
      icon: Clock,
      color: "bg-[#E6F5F2] text-[#0D9488]",
    },
    {
      label: "Documents Uploaded",
      value: activities.filter((item) => item.type === "upload").length,
      icon: Upload,
      color: "bg-blue-50 text-blue-600",
    },
    {
      label: "Documents Analyzed",
      value: activities.filter((item) => item.type === "analysis").length,
      icon: FileSearch,
      color: "bg-purple-50 text-purple-600",
    },
  ];

  return (
    <div className="min-h-screen bg-[#F8FAF9]">
      <Sidebar />

      <main className="min-h-screen min-w-0 md:ml-64">
        <Navbar />

        <div className="mx-auto w-full max-w-7xl space-y-7 overflow-hidden p-4 sm:p-6 lg:p-8">
          {/* Header */}
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <div className="mb-2 flex items-center gap-2 text-sm text-[#94A3A0]">
                <span>Workspace</span>
                <span>/</span>
                <span className="text-[#0D9488]">Activity History</span>
              </div>

              <h1 className="text-2xl font-bold tracking-tight text-[#172B2A] sm:text-3xl">
                Activity History
              </h1>

              <p className="mt-2 text-sm text-[#647875] sm:text-base">
                Keep track of everything happening in your workspace.
              </p>
            </div>

            <div className="flex w-fit items-center gap-2 rounded-xl border border-[#DDE7E5] bg-white px-4 py-2.5 text-sm text-[#647875]">
              <CalendarDays size={17} />
              <span>Recent activity</span>
            </div>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
            {stats.map((stat) => {
              const Icon = stat.icon;

              return (
                <div
                  key={stat.label}
                  className="rounded-2xl border border-[#DDE7E5] bg-white p-5 shadow-sm"
                >
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-medium text-[#647875]">
                        {stat.label}
                      </p>
                      <p className="mt-3 text-3xl font-bold text-[#172B2A]">
                        {stat.value}
                      </p>
                    </div>

                    <div className={`rounded-xl p-3 ${stat.color}`}>
                      <Icon size={21} />
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Activity List */}
          <section className="overflow-hidden rounded-2xl border border-[#DDE7E5] bg-white shadow-sm">
            <div className="border-b border-[#E8EFEC] p-5 sm:p-6">
              <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-center">
                <div>
                  <h2 className="text-lg font-bold text-[#172B2A]">
                    Recent Activities
                  </h2>
                  <p className="mt-1 text-sm text-[#94A3A0]">
                    A detailed timeline of your workspace actions.
                  </p>
                </div>

                <div className="relative w-full lg:max-w-xs">
                  <Search
                    size={18}
                    className="absolute left-3 top-1/2 -translate-y-1/2 text-[#94A3A0]"
                  />
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search activities..."
                    className="w-full rounded-xl border border-[#DDE7E5] bg-[#F8FAF9] py-2.5 pl-10 pr-4 text-sm outline-none transition focus:border-[#0D9488] focus:ring-2 focus:ring-[#0D9488]/10"
                  />
                </div>
              </div>

              {/* Filters */}
              <div className="mt-5 flex items-center gap-2 overflow-x-auto pb-1">
                <Filter size={17} className="shrink-0 text-[#94A3A0]" />

                {filters.map((filter) => (
                  <button
                    key={filter}
                    onClick={() => setActiveFilter(filter)}
                    className={`shrink-0 rounded-lg px-3.5 py-2 text-xs font-semibold transition sm:text-sm ${
                      activeFilter === filter
                        ? "bg-[#172B2A] text-white"
                        : "bg-[#F3F8F6] text-[#647875] hover:bg-[#E6F5F2]"
                    }`}
                  >
                    {filter}
                  </button>
                ))}
              </div>
            </div>

            {/* Timeline */}
            <div className="divide-y divide-[#E8EFEC]">
              {filteredActivities.length > 0 ? (
                filteredActivities.map((activity) => {
                  const config = activityConfig[activity.type];
                  const Icon = config.icon;

                  return (
                    <div
                      key={activity.id}
                      className="flex flex-col gap-3 p-5 transition hover:bg-[#FAFCFB] sm:flex-row sm:items-center sm:gap-4 sm:px-6"
                    >
                      <div
                        className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl ${config.color}`}
                      >
                        <Icon size={20} />
                      </div>

                      <div className="min-w-0 flex-1">
                        <div className="flex flex-wrap items-center gap-2">
                          <h3 className="text-sm font-semibold text-[#172B2A]">
                            {activity.title}
                          </h3>

                          <span className="rounded-md bg-[#F3F8F6] px-2 py-1 text-[10px] font-semibold text-[#647875]">
                            {config.label}
                          </span>
                        </div>

                        <p className="mt-1 break-words text-sm text-[#647875]">
                          {activity.description}
                        </p>

                        <div className="mt-2 flex items-center gap-2 text-xs text-[#94A3A0] sm:hidden">
                          <Clock size={13} />
                          {activity.date} · {activity.time}
                        </div>
                      </div>

                      <div className="hidden shrink-0 items-center gap-2 text-xs text-[#94A3A0] sm:flex">
                        <Clock size={14} />
                        <span>{activity.date}</span>
                        <span>·</span>
                        <span>{activity.time}</span>
                      </div>

                      <span
                        className={`w-fit shrink-0 rounded-full px-3 py-1 text-xs font-semibold ${
                          activity.status === "Deleted"
                            ? "bg-red-50 text-red-500"
                            : "bg-[#E6F5F2] text-[#0D766E]"
                        }`}
                      >
                        {activity.status}
                      </span>
                    </div>
                  );
                })
              ) : (
                <div className="px-5 py-16 text-center">
                  <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-[#F3F8F6] text-[#94A3A0]">
                    <FileText size={25} />
                  </div>

                  <h3 className="mt-4 font-semibold text-[#172B2A]">
                    No activities found
                  </h3>

                  <p className="mt-1 text-sm text-[#94A3A0]">
                    Try changing your search or selected filter.
                  </p>

                  <button
                    onClick={() => {
                      setSearchQuery("");
                      setActiveFilter("All Activities");
                    }}
                    className="mt-4 text-sm font-semibold text-[#0D9488] hover:text-[#0F766E]"
                  >
                    Clear filters
                  </button>
                </div>
              )}
            </div>

            {/* Footer */}
            <div className="flex flex-col gap-2 border-t border-[#E8EFEC] bg-[#FAFCFB] px-5 py-4 text-xs text-[#94A3A0] sm:flex-row sm:items-center sm:justify-between sm:px-6">
              <span>
                Showing {filteredActivities.length} of {activities.length} activities
              </span>
              <span className="flex items-center gap-1">
                <Sparkles size={13} />
                Activity tracking is currently in demo mode
              </span>
            </div>
          </section>
        </div>
      </main>
    </div>
  );
}
