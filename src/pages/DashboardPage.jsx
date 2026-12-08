
import {
  Files,
  Brain,
  MessageSquare,
  Clock,
  FileText,
  ArrowUpRight,
  Sparkles,
  Plus,
  CheckCircle2,
  TrendingUp,
  Lightbulb,
  Upload,
  MessageCircle,
} from "lucide-react";

import { Link } from "react-router-dom";
import Sidebar from "../components/layout/Sidebar";
import Navbar from "../components/layout/Navbar";

// ===================== MOCK DATA =====================

const stats = [
  {
    title: "Total Documents",
    value: "24",
    description: "Documents in your workspace",
    icon: Files,
    iconBg: "bg-[#E6F5F2]",
    iconColor: "text-[#0D9488]",
  },
  {
    title: "Analyzed Documents",
    value: "18",
    description: "Successfully processed",
    icon: Brain,
    iconBg: "bg-[#CCFBF1]",
    iconColor: "text-[#0F766E]",
  },
  {
    title: "AI Questions Asked",
    value: "86",
    description: "Questions answered by AI",
    icon: MessageSquare,
    iconBg: "bg-[#F0F5F3]",
    iconColor: "text-[#426B65]",
  },
  {
    title: "Processing",
    value: "2",
    description: "Documents being analyzed",
    icon: Clock,
    iconBg: "bg-[#FFF7E8]",
    iconColor: "text-[#C28A35]",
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

// ===================== STAT CARD =====================

function StatCard({ stat }) {
  const Icon = stat.icon;

  return (
    <div className="group rounded-2xl border border-[#DDE7E5] bg-white p-5 transition-all duration-300 hover:-translate-y-1 hover:border-[#A8D9D1] hover:shadow-lg hover:shadow-[#172B2A]/5">
      <div className="flex items-center justify-between">
        <div className={`rounded-xl p-3 ${stat.iconBg} ${stat.iconColor}`}>
          <Icon size={21} strokeWidth={1.9} />
        </div>

        <ArrowUpRight
          size={18}
          className="text-[#A3B5B1] transition group-hover:text-[#0D9488]"
        />
      </div>

      <p className="mt-5 text-sm font-medium text-[#647875]">
        {stat.title}
      </p>

      <p className="mt-2 text-3xl font-bold tracking-tight text-[#172B2A]">
        {stat.value}
      </p>

      <p className="mt-2 text-xs text-[#94A3A0]">
        {stat.description}
      </p>
    </div>
  );
}

// ===================== RECENT DOCUMENTS =====================

function RecentDocuments() {
  return (
    <section className="overflow-hidden rounded-2xl border border-[#DDE7E5] bg-white">
      <div className="flex flex-col gap-3 border-b border-[#EDF2F0] px-5 py-5 sm:flex-row sm:items-center sm:justify-between sm:px-6">
        <div>
          <h2 className="font-semibold text-[#172B2A]">
            Recent Documents
          </h2>
          <p className="mt-1 text-sm text-[#82918D]">
            Your latest uploaded files
          </p>
        </div>

        <Link
          to="/documents"
          className="inline-flex items-center gap-2 text-sm font-semibold text-[#0D9488] transition hover:text-[#0F766E]"
        >
          View all
          <ArrowUpRight size={16} />
        </Link>
      </div>

      <div className="divide-y divide-[#EDF2F0]">
        {documents.map((doc) => (
          <div
            key={doc.name}
            className="flex items-center justify-between gap-3 px-5 py-4 transition hover:bg-[#F8FAF9] sm:gap-4 sm:px-6"
          >
            <div className="flex min-w-0 items-center gap-3 sm:gap-4">
              <div className="shrink-0 rounded-xl bg-[#FFF1EF] p-3 text-[#D97767]">
                <FileText size={21} strokeWidth={1.8} />
              </div>

              <div className="min-w-0">
                <p className="truncate text-sm font-semibold text-[#263B37]">
                  {doc.name}
                </p>

                <p className="mt-1 break-words text-xs text-[#94A3A0]">
                {doc.type} · {doc.size} · {doc.date}
                </p>
                            </div>
            </div>

            <div className="flex shrink-0 items-center">
              <span
                className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1.5 text-[11px] font-semibold sm:px-3 sm:text-xs ${
                  doc.status === "Completed"
                    ? "bg-[#E6F5F2] text-[#0F766E]"
                    : "bg-[#FFF7E8] text-[#B7791F]"
                }`}
              >
                {doc.status === "Completed" ? (
                  <CheckCircle2 size={13} />
                ) : (
                  <Clock size={13} />
                )}
                {doc.status}
              </span>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

// ===================== DASHBOARD PAGE =====================

export default function DashboardPage() {
  return (
    <div className="min-h-screen bg-[#F8FAF9]">
      <Sidebar />

      <main className="min-h-screen md:ml-64">
        <Navbar />

    <div className="mx-auto w-full max-w-[1440px] space-y-6 overflow-hidden p-4 sm:space-y-8 sm:p-6 lg:p-8">
          {/* WELCOME HEADER */}

          <section className="relative isolate overflow-hidden rounded-3xl bg-[#172B2A] p-6 text-white shadow-xl shadow-[#172B2A]/10 sm:p-8 lg:p-10">
            {/* Decorative elements */}
            <div className="pointer-events-none absolute -right-16 -top-24 -z-10 h-72 w-72 rounded-full border border-white/10" />
            <div className="pointer-events-none absolute -right-5 -top-12 -z-10 h-52 w-52 rounded-full border border-white/10" />
            <div className="pointer-events-none absolute -bottom-32 right-1/4 -z-10 h-64 w-64 rounded-full bg-[#0D9488]/20 blur-3xl" />

            <div className="relative flex min-w-0 flex-col justify-between gap-6 md:flex-row md:items-center lg:gap-8"><div className="max-w-2xl">
                <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-[#5EEAD4]/20 bg-[#5EEAD4]/10 px-3.5 py-2 text-xs font-semibold text-[#99F6E4]">
                  <Sparkles size={14} />
                  AI-POWERED WORKSPACE
                </div>

                <h1 className="text-2xl font-bold tracking-tight sm:text-3xl lg:text-4xl"> Welcome back, Jihad!
                </h1>

                <p className="mt-4 max-w-xl text-sm leading-7 text-[#C1D3CF] sm:text-base">
                  Turn your documents into knowledge. Upload, analyze,
                  and discover valuable insights with the power of AI.
                </p>

                <div className="mt-7 flex flex-wrap items-center gap-3">
                  <Link
                    to="/upload"
                    className="inline-flex items-center gap-2 rounded-xl bg-[#0D9488] px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-[#0D9488]/20 transition hover:bg-[#0F766E]"
                  >
                    <Plus size={18} />
                    Upload Document
                  </Link>

                  <Link
                    to="/documents"
                    className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/5 px-5 py-3 text-sm font-semibold text-white transition hover:bg-white/10"
                  >
                    Explore Documents
                    <ArrowUpRight size={16} />
                  </Link>
                </div>
              </div>

              <div className="hidden shrink-0 items-center justify-center md:flex">
                <div className="flex h-36 w-36 items-center justify-center rounded-[2rem] border border-[#5EEAD4]/20 bg-[#5EEAD4]/10 shadow-2xl shadow-black/10">
                  <Brain
                    size={76}
                    strokeWidth={1.2}
                    className="text-[#5EEAD4]"
                  />
                </div>
              </div>
            </div>
          </section>

          {/* WORKSPACE OVERVIEW */}

          <section>
            <div className="mb-5 flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
              <div>
                <h2 className="text-lg font-bold tracking-tight text-[#172B2A]">
                  Workspace Overview
                </h2>
                <p className="mt-1 text-sm text-[#82918D]">
                  Track your document analysis activity.
                </p>
              </div>

              <span className="inline-flex items-center gap-1.5 text-xs font-medium text-[#0D9488]">
                <TrendingUp size={14} />
                Your workspace activity
              </span>
            </div>

            <div className="grid min-w-0 grid-cols-1 gap-3 min-[480px]:grid-cols-2 xl:grid-cols-4 sm:gap-4">
                 {stats.map((stat) => (
                <StatCard key={stat.title} stat={stat} />
              ))}
            </div>
          </section>

          {/* DOCUMENTS + INSIGHTS */}

          <section className="grid min-w-0 grid-cols-1 items-start gap-5 xl:grid-cols-[minmax(0,1fr)_320px] lg:gap-6">
             <RecentDocuments />

            {/* AI INSIGHTS */}

            <div className="space-y-5">
              <div className="rounded-2xl border border-[#BFE8DF] bg-[#EAF8F5] p-5">
                <div className="flex items-center gap-2">
                  <div className="rounded-lg bg-white p-2 text-[#0D9488] shadow-sm">
                    <Lightbulb size={19} />
                  </div>

                  <h3 className="font-semibold text-[#174D46]">
                    AI Workspace Insight
                  </h3>
                </div>

                <p className="mt-4 text-sm leading-6 text-[#426B65]">
                  You have successfully analyzed 18 documents.
                  Keep your workspace organized and use AI Assistant
                  to explore your documents faster.
                </p>

                <Link
                  to="/assistant"
                  className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-[#0D766E] transition hover:text-[#115E59]"
                >
                  Open AI Assistant
                  <ArrowUpRight size={15} />
                </Link>
              </div>

              {/* QUICK ACTIONS */}

              <div className="rounded-2xl border border-[#DDE7E5] bg-white p-5">
                <h3 className="font-semibold text-[#172B2A]">
                  Quick Actions
                </h3>

                <p className="mt-1 text-xs text-[#94A3A0]">
                  Get started with Briefio AI
                </p>

                <div className="mt-5 space-y-3">
                  <Link
                    to="/upload"
                    className="group flex items-center gap-3 rounded-xl border border-[#EDF2F0] p-3 transition hover:border-[#A8D9D1] hover:bg-[#F8FAF9]"
                  >
                    <div className="rounded-lg bg-[#E6F5F2] p-2.5 text-[#0D9488]">
                      <Upload size={18} />
                    </div>

                    <div className="min-w-0 flex-1">
                      <p className="text-sm font-semibold text-[#263B37]">
                        Upload a document
                      </p>
                      <p className="mt-0.5 text-xs text-[#94A3A0]">
                        Analyze a new PDF file
                      </p>
                    </div>

                    <ArrowUpRight
                      size={16}
                      className="text-[#A3B5B1] transition group-hover:text-[#0D9488]"
                    />
                  </Link>

                  <Link
                    to="/assistant"
                    className="group flex items-center gap-3 rounded-xl border border-[#EDF2F0] p-3 transition hover:border-[#A8D9D1] hover:bg-[#F8FAF9]"
                  >
                    <div className="rounded-lg bg-[#CCFBF1] p-2.5 text-[#0F766E]">
                      <MessageCircle size={18} />
                    </div>

                    <div className="min-w-0 flex-1">
                      <p className="text-sm font-semibold text-[#263B37]">
                        Ask AI Assistant
                      </p>
                      <p className="mt-0.5 text-xs text-[#94A3A0]">
                        Get answers from your documents
                      </p>
                    </div>

                    <ArrowUpRight
                      size={16}
                      className="text-[#A3B5B1] transition group-hover:text-[#0D9488]"
                    />
                  </Link>
                </div>
              </div>
            </div>
          </section>

          {/* BOTTOM CTA */}

          <section className="flex flex-col items-start justify-between gap-5 rounded-2xl border border-[#DDE7E5] bg-white p-6 sm:flex-row sm:items-center">
            <div className="flex items-center gap-4">
              <div className="shrink-0 rounded-xl bg-[#E6F5F2] p-3 text-[#0D9488]">
                <Sparkles size={23} />
              </div>

              <div>
                <h3 className="font-semibold text-[#172B2A]">
                  Ready to analyze a new document?
                </h3>

                <p className="mt-1 text-sm text-[#82918D]">
                  Let AI help you understand your next PDF.
                </p>
              </div>
            </div>

            <Link
              to="/upload"
              className="inline-flex shrink-0 items-center gap-2 rounded-xl bg-[#0D9488] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#0F766E]"
            >
              <Plus size={17} />
              Upload a file
            </Link>
          </section>

        </div>
      </main>
    </div>
  );
}
