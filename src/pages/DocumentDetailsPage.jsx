
import { useState } from "react";
import {
  FileText,
  Sparkles,
  MessageSquare,
  Download,
  ChevronLeft,
  Clock,
  CheckCircle2,
  Lightbulb,
  Send,
  Bot,
  User,
  Copy,
  ShieldCheck,
} from "lucide-react";

import Sidebar from "../components/layout/Sidebar";
import Navbar from "../components/layout/Navbar";
import { useParams, useNavigate } from "react-router-dom";
import { mockDocuments } from "../data/mockDocuments";

const documentSummary =
  "This document presents important information and key details. It highlights the main topics, important points, and information that can help you better understand its content.";

const documentInsights = [
  "The document contains important information related to its main subject.",
  "Review the key details to identify the most relevant information.",
  "Organizing the information can help improve understanding.",
  "Use the extracted information to support better decisions.",
];

function StatusBadge({ status }) {
  const styles = {
    Completed: "bg-[#E6F5F2] text-[#0F766E]",
    Processing: "bg-amber-50 text-amber-700",
    Failed: "bg-rose-50 text-rose-600",
  };

  const Icon = status === "Completed" ? CheckCircle2 : Clock;

  return (
    <span
      className={`inline-flex shrink-0 items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-semibold ${
        styles[status] || "bg-slate-100 text-slate-600"
      }`}
    >
      <Icon size={13} />
      {status}
    </span>
  );
}

function DocumentDetailsPage() {
  const { id } = useParams();
  const navigate = useNavigate();

  const document = mockDocuments.find(
    (item) => String(item.id) === id
  );

  const [activeTab, setActiveTab] = useState("summary");
  const [message, setMessage] = useState("");
  const [messages, setMessages] = useState([]);
  const [copied, setCopied] = useState(false);

  const handleSend = (e) => {
    e.preventDefault();

    if (!message.trim()) return;

    setMessages((prev) => [
      ...prev,
      {
        role: "user",
        content: message.trim(),
      },
    ]);

    setMessage("");
  };

  const handleCopySummary = async () => {
    try {
      await navigator.clipboard.writeText(documentSummary);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  if (!document) {
    return (
      <div className="min-h-screen bg-[#F8FAF9]">
        <Sidebar />

        <main className="min-h-screen min-w-0 md:ml-64">
          <Navbar />

          <div className="flex min-h-[70vh] flex-col items-center justify-center px-4 py-20 text-center sm:px-8">
            <div className="mb-5 flex h-20 w-20 items-center justify-center rounded-2xl bg-[#E6F5F2] text-[#0D9488]">
              <FileText size={38} />
            </div>

            <h2 className="text-xl font-bold text-[#172B2A]">
              Document not found
            </h2>

            <p className="mt-2 max-w-sm text-sm leading-6 text-[#647875]">
              This document doesn't exist or may have been deleted.
            </p>

            <button
              type="button"
              onClick={() => navigate("/documents")}
              className="mt-6 rounded-xl bg-[#0D9488] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#0F766E]"
            >
              Back to documents
            </button>
          </div>
        </main>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#F8FAF9]">
      <Sidebar />

      <main className="min-h-screen min-w-0 md:ml-64">
        <Navbar />

        <div className="mx-auto w-full max-w-[1600px] space-y-6 overflow-hidden px-4 py-5 sm:space-y-7 sm:px-6 sm:py-7 lg:px-8">
          {/* Back Navigation */}
          <button
            type="button"
            onClick={() => navigate("/documents")}
            className="flex items-center gap-2 text-sm font-medium text-[#647875] transition hover:text-[#0D9488]"
          >
            <ChevronLeft size={18} />
            Back to documents
          </button>

          {/* Document Header */}
          <section className="flex min-w-0 flex-col justify-between gap-4 lg:flex-row lg:items-center">
            <div className="flex min-w-0 items-center gap-3 sm:gap-4">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#E6F5F2] text-[#0D9488] sm:h-14 sm:w-14 sm:rounded-2xl">
                <FileText size={25} />
              </div>

              <div className="min-w-0">
                <h1 className="break-words text-lg font-bold text-[#172B2A] sm:text-xl">
                  {document.name}
                </h1>

                <div className="mt-2 flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-[#94A3A0]">
                  <span>{document.size}</span>
                  <span>•</span>
                  <span>{document.pages} pages</span>
                  <span>•</span>
                  <span>{document.date}</span>
                </div>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <StatusBadge status={document.status} />

              <button
                type="button"
                disabled
                title="Export will be available later"
                className="flex cursor-not-allowed items-center gap-2 rounded-xl border border-[#DDE7E5] bg-white px-4 py-2.5 text-sm font-medium text-[#94A3A0]"
              >
                <Download size={16} />
                Export
              </button>
            </div>
          </section>

          {/* Main Layout */}
          <div className="grid min-w-0 grid-cols-1 items-start gap-5 xl:grid-cols-2 xl:gap-6">
            {/* LEFT: PDF Viewer */}
            <section className="min-w-0 overflow-hidden rounded-2xl border border-[#DDE7E5] bg-white shadow-sm">
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#EEF2F1] px-4 py-4 sm:px-5">
                <div className="flex items-center gap-2">
                  <FileText size={18} className="shrink-0 text-[#0D9488]" />
                  <h2 className="text-sm font-bold text-[#172B2A] sm:text-base">
                    Document Preview
                  </h2>
                </div>

                <span className="rounded-lg bg-[#F3F8F6] px-2.5 py-1 text-xs font-medium text-[#647875]">
                  PDF Preview
                </span>
              </div>

              {/* Preview Placeholder */}
              <div className="flex min-h-[480px] flex-col items-center justify-center bg-[#F1F5F4] p-3 sm:min-h-[650px] sm:p-6">
                <div className="flex min-h-[440px] w-full max-w-[460px] flex-col rounded-md border border-[#E6ECEA] bg-white p-5 shadow-lg sm:min-h-[520px] sm:p-8 md:p-10">
                  <div className="mb-7 border-b border-[#EEF2F1] pb-5 sm:mb-8">
                    <div className="flex items-center gap-2">
                      <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-[#E6F5F2] text-[#0D9488]">
                        <Sparkles size={15} />
                      </div>

                      <p className="text-xs font-bold tracking-wider text-[#172B2A]">
                        BRIEFIO AI
                      </p>
                    </div>

                    <h3 className="mt-6 break-words text-xl font-bold leading-tight text-[#172B2A] sm:text-2xl">
                      {document.name.replace(/\.pdf$/i, "")}
                    </h3>

                    <p className="mt-3 text-xs text-[#94A3A0]">
                      Document Preview
                    </p>

                    <div className="mt-4 flex flex-wrap gap-2 text-xs text-[#94A3A0]">
                      <span>{document.size}</span>
                      <span>•</span>
                      <span>{document.pages} pages</span>
                    </div>
                  </div>

                  <div className="space-y-4">
                    <div className="h-2 w-full rounded bg-[#EEF2F1]" />
                    <div className="h-2 w-full rounded bg-[#EEF2F1]" />
                    <div className="h-2 w-4/5 rounded bg-[#EEF2F1]" />

                    <h4 className="pt-4 text-sm font-bold text-[#172B2A] sm:pt-5">
                      Document Overview
                    </h4>

                    <div className="h-2 w-full rounded bg-[#EEF2F1]" />
                    <div className="h-2 w-full rounded bg-[#EEF2F1]" />
                    <div className="h-2 w-5/6 rounded bg-[#EEF2F1]" />

                    <h4 className="pt-4 text-sm font-bold text-[#172B2A] sm:pt-5">
                      Important Information
                    </h4>

                    <div className="h-2 w-full rounded bg-[#EEF2F1]" />
                    <div className="h-2 w-11/12 rounded bg-[#EEF2F1]" />
                    <div className="h-2 w-4/5 rounded bg-[#EEF2F1]" />
                  </div>

                  <div className="mt-auto border-t border-[#EEF2F1] pt-4 text-center text-xs text-[#94A3A0]">
                    Page 1 of {document.pages}
                  </div>
                </div>

                <p className="mt-5 text-center text-xs leading-5 text-[#94A3A0]">
                  Preview placeholder · Real PDF viewer coming soon
                </p>
              </div>
            </section>

            {/* RIGHT: AI Analysis */}
            <section className="min-w-0 overflow-hidden rounded-2xl border border-[#DDE7E5] bg-white shadow-sm">
              {/* Analysis Header */}
              <div className="border-b border-[#EEF2F1] px-4 py-4 sm:px-5">
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#E6F5F2] text-[#0D9488]">
                    <Sparkles size={21} />
                  </div>

                  <div className="min-w-0">
                    <h2 className="font-bold text-[#172B2A]">
                      AI Analysis
                    </h2>

                    <p className="text-xs text-[#94A3A0]">
                      Document insights and analysis
                    </p>
                  </div>
                </div>
              </div>

              {/* Demo Notice */}
              <div className="border-b border-[#EEF2F1] bg-[#F0F9F7] px-4 py-3 sm:px-5">
                <p className="flex items-start gap-2 text-xs font-medium leading-5 text-[#0F766E]">
                  <Sparkles size={14} className="mt-0.5 shrink-0" />
                  Demo content · AI integration coming soon
                </p>
              </div>

              {/* Tabs */}
              <div className="flex gap-5 border-b border-[#EEF2F1] px-4 sm:gap-6 sm:px-5">
                {[
                  { id: "summary", label: "Summary" },
                  { id: "insights", label: "Key Insights" },
                ].map((tab) => (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setActiveTab(tab.id)}
                    className={`border-b-2 py-4 text-sm font-semibold transition ${
                      activeTab === tab.id
                        ? "border-[#0D9488] text-[#0D9488]"
                        : "border-transparent text-[#94A3A0] hover:text-[#475C58]"
                    }`}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>

              {/* Tab Content */}
              <div className="min-h-[300px] p-4 sm:p-6">
                {activeTab === "summary" && (
                  <div>
                    <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
                      <h3 className="flex items-center gap-2 font-bold text-[#172B2A]">
                        <Sparkles size={17} className="shrink-0 text-[#0D9488]" />
                        Executive Summary
                      </h3>

                      <button
                        type="button"
                        onClick={handleCopySummary}
                        className="flex items-center gap-2 rounded-lg p-2 text-[#94A3A0] transition hover:bg-[#E6F5F2] hover:text-[#0D9488]"
                        title="Copy summary"
                      >
                        {copied ? (
                          <CheckCircle2 size={16} />
                        ) : (
                          <Copy size={16} />
                        )}

                        <span className="text-xs font-medium">
                          {copied ? "Copied" : "Copy"}
                        </span>
                      </button>
                    </div>

                    <p className="text-sm leading-7 text-[#647875]">
                      {documentSummary}
                    </p>

                    <div className="mt-6 rounded-xl border border-[#B9DDD6] bg-[#F0F9F7] p-4 sm:mt-7">
                      <div className="mb-2 flex items-center gap-2 text-[#0D9488]">
                        <Lightbulb size={18} />
                        <span className="text-sm font-bold">
                          AI Recommendation
                        </span>
                      </div>

                      <p className="text-sm leading-6 text-[#647875]">
                        Review the important sections of this document and
                        focus on the information most relevant to your goals.
                      </p>
                    </div>
                  </div>
                )}

                {activeTab === "insights" && (
                  <div>
                    <h3 className="mb-5 flex items-center gap-2 font-bold text-[#172B2A]">
                      <Lightbulb size={18} className="shrink-0 text-[#0D9488]" />
                      Key Insights
                    </h3>

                    <div className="space-y-3 sm:space-y-4">
                      {documentInsights.map((insight, index) => (
                        <div
                          key={index}
                          className="flex gap-3 rounded-xl border border-[#EEF2F1] p-3 transition hover:border-[#B9DDD6] hover:bg-[#F8FAF9] sm:p-4"
                        >
                          <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-[#E6F5F2] text-xs font-bold text-[#0D9488]">
                            {index + 1}
                          </span>

                          <p className="min-w-0 text-sm leading-6 text-[#647875]">
                            {insight}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              {/* AI Chat */}
              <div className="border-t border-[#EEF2F1]">
                <div className="flex items-center gap-2 px-4 py-4 sm:px-5">
                  <MessageSquare size={18} className="shrink-0 text-[#0D9488]" />

                  <h3 className="text-sm font-bold text-[#172B2A] sm:text-base">
                    Chat with your document
                  </h3>
                </div>

                <div className="max-h-[260px] min-h-[130px] space-y-4 overflow-y-auto px-4 pb-4 sm:px-5">
                  {/* AI Welcome Message */}
                  <div className="flex items-start gap-2 sm:gap-3">
                    <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#E6F5F2] text-[#0D9488]">
                      <Bot size={17} />
                    </div>

                    <div className="min-w-0 max-w-[90%] rounded-xl rounded-tl-none bg-[#F3F8F6] p-3">
                      <p className="text-sm leading-6 text-[#647875]">
                        Hi! You can ask questions about this document here.
                        AI-powered answers will be available once the backend
                        is connected.
                      </p>
                    </div>
                  </div>

                  {/* User Messages */}
                  {messages.map((item, index) => (
                    <div
                      key={index}
                      className="flex items-start justify-end gap-2 sm:gap-3"
                    >
                      <div className="max-w-[85%] break-words rounded-xl rounded-tr-none bg-[#0D9488] p-3 text-white">
                        <p className="whitespace-pre-wrap text-sm leading-6">
                          {item.content}
                        </p>
                      </div>

                      <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#F3F8F6] text-[#647875]">
                        <User size={17} />
                      </div>
                    </div>
                  ))}
                </div>

                {/* Chat Input */}
                <form
                  onSubmit={handleSend}
                  className="flex items-center gap-2 border-t border-[#EEF2F1] p-3 sm:p-4"
                >
                  <input
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Ask something about this document..."
                    className="min-w-0 flex-1 rounded-xl border border-[#DDE7E5] bg-[#F8FAF9] px-3 py-3 text-sm text-[#172B2A] outline-none transition placeholder:text-[#94A3A0] focus:border-[#0D9488] focus:bg-white focus:ring-2 focus:ring-[#0D9488]/10 sm:px-4"
                  />

                  <button
                    type="submit"
                    disabled={!message.trim()}
                    aria-label="Send message"
                    className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#0D9488] text-white transition hover:bg-[#0F766E] disabled:cursor-not-allowed disabled:bg-[#E8EFED]"
                  >
                    <Send size={17} />
                  </button>
                </form>
              </div>
            </section>
          </div>

          {/* Disclaimer */}
          <div className="flex items-start gap-2 pb-2 text-xs leading-5 text-[#94A3A0]">
            <ShieldCheck size={14} className="mt-0.5 shrink-0" />

            <p>
              Demo content is currently displayed. AI-generated analysis and
              real PDF preview will be integrated with the backend.
            </p>
          </div>
        </div>
      </main>
    </div>
  );
}

export default DocumentDetailsPage;
