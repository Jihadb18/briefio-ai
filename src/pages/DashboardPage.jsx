
import {
  Files,
  Brain,
  MessageSquare,
  Clock,
  FileText,
  MoreHorizontal,
  ArrowUpRight,
  Sparkles,
  Plus,
} from "lucide-react";

import Sidebar from "../components/layout/Sidebar";
import Navbar from "../components/layout/Navbar";

const stats = [
  {
    title: "Total Documents",
    value: "24",
    description: "Documents in your workspace",
    icon: Files,
    color: "bg-indigo-50 text-indigo-600",
  },
  {
    title: "Analyzed Documents",
    value: "18",
    description: "Successfully processed",
    icon: Brain,
    color: "bg-emerald-50 text-emerald-600",
  },
  {
    title: "AI Questions Asked",
    value: "86",
    description: "Questions answered by AI",
    icon: MessageSquare,
    color: "bg-violet-50 text-violet-600",
  },
  {
    title: "Processing",
    value: "2",
    description: "Documents being analyzed",
    icon: Clock,
    color: "bg-amber-50 text-amber-600",
  },
];

const documents = [
  {
    name: "Annual Business Report.pdf",
    type: "PDF Document",
    date: "Dec 06, 2026",
    size: "2.4 MB",
    status: "Completed",
  },
  {
    name: "Marketing Strategy 2026.pdf",
    type: "PDF Document",
    date: "Dec 05, 2026",
    size: "1.8 MB",
    status: "Completed",
  },
  {
    name: "Project Requirements.pdf",
    type: "PDF Document",
    date: "Dec 04, 2026",
    size: "850 KB",
    status: "Processing",
  },
  {
    name: "Research Paper AI.pdf",
    type: "PDF Document",
    date: "Dec 02, 2026",
    size: "3.1 MB",
    status: "Completed",
  },
];

function StatCard({ stat }) {
  const Icon = stat.icon;

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-5 transition hover:shadow-md">
      <div className="flex items-center justify-between">
        <div className={`rounded-xl p-3 ${stat.color}`}>
          <Icon size={21} />
        </div>

        <ArrowUpRight size={18} className="text-slate-300" />
      </div>

      <h3 className="mt-5 text-sm font-medium text-slate-500">
        {stat.title}
      </h3>

      <p className="mt-2 text-3xl font-bold tracking-tight text-slate-900">
        {stat.value}
      </p>

      <p className="mt-2 text-xs text-slate-400">
        {stat.description}
      </p>
    </div>
  );
}

function RecentDocuments() {
  return (
    <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white">
      <div className="flex items-center justify-between border-b border-slate-100 px-6 py-5">
        <div>
          <h3 className="font-semibold text-slate-900">
            Recent Documents
          </h3>
          <p className="mt-1 text-sm text-slate-500">
            Your latest uploaded files
          </p>
        </div>

        <button className="text-sm font-medium text-indigo-600 hover:text-indigo-700">
          View all
        </button>
      </div>

      <div className="divide-y divide-slate-100">
        {documents.map((doc) => (
          <div
            key={doc.name}
            className="flex items-center justify-between gap-4 px-6 py-4 transition hover:bg-slate-50"
          >
            <div className="flex min-w-0 items-center gap-4">
              <div className="rounded-xl bg-rose-50 p-3 text-rose-500">
                <FileText size={21} />
              </div>

              <div className="min-w-0">
                <p className="truncate text-sm font-semibold text-slate-800">
                  {doc.name}
                </p>

                <p className="mt-1 text-xs text-slate-400">
                  {doc.type} · {doc.size} · {doc.date}
                </p>
              </div>
            </div>

            <div className="flex shrink-0 items-center gap-4">
              <span
                className={`hidden rounded-full px-3 py-1.5 text-xs font-medium sm:inline-block ${
                  doc.status === "Completed"
                    ? "bg-emerald-50 text-emerald-600"
                    : "bg-amber-50 text-amber-600"
                }`}
              >
                {doc.status}
              </span>

              <button className="text-slate-400 hover:text-slate-700">
                <MoreHorizontal size={20} />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default function DashboardPage() {
  return (
    <div className="min-h-screen bg-slate-50">
      <Sidebar />

      <main className="ml-64 min-h-screen">
        <Navbar />

        <div className="mx-auto max-w-7xl space-y-8 p-8">
          {/* Welcome */}
          <section className="flex flex-col justify-between gap-6 rounded-2xl bg-gradient-to-r from-indigo-700 to-violet-600 p-8 text-white md:flex-row md:items-center">
            <div>
              <div className="mb-4 inline-flex items-center gap-2 rounded-full bg-white/15 px-3 py-1.5 text-xs font-medium">
                <Sparkles size={14} />
                AI-Powered Workspace
              </div>

              <h1 className="text-3xl font-bold tracking-tight">
                Welcome back, Jihad!
              </h1>

              <p className="mt-3 max-w-xl text-sm leading-6 text-indigo-100">
                Turn your documents into knowledge. Upload, analyze,
                and discover insights with the power of AI.
              </p>
            </div>

            <button className="flex shrink-0 items-center justify-center gap-2 rounded-xl bg-white px-5 py-3 text-sm font-semibold text-indigo-700 shadow-sm transition hover:bg-indigo-50">
              <Plus size={18} />
              Upload Document
            </button>
          </section>

          {/* Statistics */}
          <section>
            <div className="mb-5">
              <h2 className="text-lg font-semibold text-slate-900">
                Workspace Overview
              </h2>

              <p className="mt-1 text-sm text-slate-500">
                Track your document analysis activity.
              </p>
            </div>

            <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
              {stats.map((stat) => (
                <StatCard key={stat.title} stat={stat} />
              ))}
            </div>
          </section>

          {/* Documents */}
          <RecentDocuments />

          {/* Quick Action */}
          <section className="flex flex-col items-start justify-between gap-5 rounded-2xl border border-indigo-100 bg-indigo-50/60 p-6 md:flex-row md:items-center">
            <div className="flex items-center gap-4">
              <div className="rounded-xl bg-indigo-100 p-3 text-indigo-600">
                <Sparkles size={23} />
              </div>

              <div>
                <h3 className="font-semibold text-slate-900">
                  Ready to analyze a new document?
                </h3>

                <p className="mt-1 text-sm text-slate-500">
                  Let AI help you understand your next PDF in seconds.
                </p>
              </div>
            </div>

            <button className="flex items-center gap-2 rounded-xl bg-indigo-600 px-4 py-3 text-sm font-medium text-white transition hover:bg-indigo-700">
              <Plus size={17} />
              Upload a file
            </button>
          </section>
        </div>
      </main>
    </div>
  );
}
