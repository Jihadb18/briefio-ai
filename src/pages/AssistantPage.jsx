
import { useState } from "react";
import {
  Sparkles,
  FileText,
  Bot,
  User,
  Lightbulb,
  ListChecks,
  Search,
  ChevronDown,
  Paperclip,
  ArrowUp,
  Trash2,
} from "lucide-react";

import Sidebar from "../components/layout/Sidebar";
import Navbar from "../components/layout/Navbar";

const suggestions = [
  {
    icon: Lightbulb,
    title: "Summarize this document",
    description: "Get a short and clear overview",
    prompt: "Summarize this document in simple terms.",
  },
  {
    icon: ListChecks,
    title: "Extract key points",
    description: "Find the most important information",
    prompt: "Extract the key points from this document.",
  },
  {
    icon: Search,
    title: "Find specific information",
    description: "Search for important details",
    prompt: "What are the most important details in this document?",
  },
];

export default function AssistantPage() {
  const [selectedDocument] = useState("Annual Report.pdf");
  const [message, setMessage] = useState("");
  const [messages, setMessages] = useState([]);

  const handleSend = (text = message) => {
    if (!text.trim()) return;

    setMessages((prev) => [
      ...prev,
      { role: "user", content: text.trim() },
    ]);

    setMessage("");
  };

  return (
    <div className="min-h-screen min-w-0 bg-[#F8FAF9]">
      <Sidebar />

      <main className="min-h-screen min-w-0 md:ml-64">
        <Navbar />

        <div className="mx-auto flex w-full max-w-6xl min-w-0 flex-col overflow-hidden p-4 sm:gap-0 sm:p-6 lg:p-8">

          {/* Header */}

          <section className="mb-6 min-w-0 sm:mb-7">
            <div className="mb-2 flex items-center gap-2">
              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#CCFBF1] text-[#0D766E]">
                <Sparkles size={19} />
              </div>

              <span className="text-sm font-semibold text-[#0D766E]">
                Briefio AI
              </span>
            </div>

            <h1 className="text-2xl font-bold tracking-tight text-[#172B2A] sm:text-3xl">
              AI Document Assistant
            </h1>

            <p className="mt-2 max-w-xl text-sm leading-6 text-[#647875]">
              Ask questions and get insights from your documents.
            </p>
          </section>

          {/* Document Selector */}

          <section className="mb-5 flex min-w-0 flex-col justify-between gap-4 rounded-2xl border border-[#DDE7E5] bg-white p-4 sm:mb-6 sm:flex-row sm:flex-wrap sm:items-center">
            <div className="flex min-w-0 items-center gap-3">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#FEF2F2] text-[#DC6B6B]">
                <FileText size={21} />
              </div>

              <div className="min-w-0">
                <p className="text-xs font-semibold tracking-wide text-[#94A3A0]">
                  CURRENT DOCUMENT
                </p>

                <div className="mt-1 flex min-w-0 flex-wrap items-center gap-2">
                  <span className="max-w-full truncate text-sm font-semibold text-[#172B2A]">
                    {selectedDocument}
                  </span>

                  <span className="shrink-0 rounded-full bg-[#E6F5F2] px-2 py-0.5 text-xs font-medium text-[#0D766E]">
                    Ready
                  </span>
                </div>
              </div>
            </div>

            <button
              type="button"
              disabled
              title="Document selection will be available soon"
              className="flex w-full shrink-0 cursor-not-allowed items-center justify-center gap-2 rounded-xl border border-[#DDE7E5] px-4 py-2.5 text-sm font-medium text-[#647875] opacity-70 sm:w-auto"
            >
              Change document
              <ChevronDown size={16} />
            </button>
          </section>

          {/* Chat Container */}

          <section className="flex min-h-[560px] min-w-0 flex-col overflow-hidden rounded-2xl border border-[#DDE7E5] bg-white shadow-sm">

            {/* Chat Header */}

            <div className="flex min-w-0 flex-col gap-3 border-b border-[#EAF0EE] px-4 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-6">
              <div className="flex items-center gap-3">
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#172B2A] text-[#5EEAD4]">
                  <Bot size={20} />
                </div>

                <div>
                  <p className="text-sm font-semibold text-[#172B2A]">
                    Briefio Assistant
                  </p>

                  <p className="flex items-center gap-1.5 text-xs text-[#0D9488]">
                    <span className="h-1.5 w-1.5 rounded-full bg-[#0D9488]" />
                    Demo mode
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={() => setMessages([])}
                disabled={messages.length === 0}
                className="inline-flex w-fit items-center gap-2 rounded-lg px-3 py-2 text-xs font-medium text-[#94A3A0] transition hover:bg-red-50 hover:text-red-500 disabled:cursor-not-allowed disabled:opacity-40"
              >
                <Trash2 size={15} />
                Clear conversation
              </button>
            </div>

            {/* Messages */}

            <div className="flex min-h-[360px] min-w-0 flex-1 flex-col p-4 sm:p-6">
              {messages.length === 0 ? (
                <div className="m-auto w-full max-w-2xl py-8 text-center sm:py-10">
                  <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-2xl bg-[#CCFBF1] text-[#0D766E]">
                    <Sparkles size={30} />
                  </div>

                  <h2 className="text-lg font-bold text-[#172B2A] sm:text-xl">
                    What would you like to know?
                  </h2>

                  <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-[#647875]">
                    I'm ready to help you understand your document.
                    Choose a suggestion or ask your own question.
                  </p>

                  <div className="mt-7 grid min-w-0 grid-cols-1 gap-3 text-left sm:mt-8 sm:grid-cols-2 lg:grid-cols-3">
                    {suggestions.map((item) => {
                      const Icon = item.icon;

                      return (
                        <button
                          key={item.title}
                          type="button"
                          onClick={() => handleSend(item.prompt)}
                          className="min-w-0 rounded-xl border border-[#DDE7E5] p-4 text-left transition hover:border-[#0D9488] hover:bg-[#F3F8F6]"
                        >
                          <div className="mb-3 flex h-9 w-9 items-center justify-center rounded-lg bg-[#E6F5F2] text-[#0D766E]">
                            <Icon size={19} />
                          </div>

                          <p className="text-sm font-semibold text-[#172B2A]">
                            {item.title}
                          </p>

                          <p className="mt-1 text-xs leading-5 text-[#647875]">
                            {item.description}
                          </p>
                        </button>
                      );
                    })}
                  </div>
                </div>
              ) : (
                <div className="mx-auto flex w-full max-w-3xl min-w-0 flex-col gap-5 sm:gap-6">
                  {messages.map((item, index) => (
                    <div
                      key={index}
                      className={`flex min-w-0 items-start gap-2 sm:gap-3 ${
                        item.role === "user" ? "justify-end" : ""
                      }`}
                    >
                      {item.role === "assistant" && (
                        <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#172B2A] text-[#5EEAD4]">
                          <Bot size={18} />
                        </div>
                      )}

                      <div
                        className={`max-w-[85%] break-words rounded-2xl px-3 py-3 text-sm leading-6 sm:max-w-[80%] sm:px-4 ${
                          item.role === "user"
                            ? "bg-[#0D9488] text-white"
                            : "bg-[#F3F8F6] text-[#172B2A]"
                        }`}
                      >
                        {item.content}
                      </div>

                      {item.role === "user" && (
                        <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#CCFBF1] text-[#0D766E]">
                          <User size={17} />
                        </div>
                      )}
                    </div>
                  ))}

                  <p className="text-center text-xs leading-5 text-[#94A3A0]">
                    Your messages are displayed in demo mode. AI responses are not connected yet.
                  </p>
                </div>
              )}
            </div>

            {/* Input */}

            <div className="border-t border-[#EAF0EE] p-3 sm:p-5">
              <div className="mx-auto w-full max-w-3xl min-w-0">
                <div className="flex min-w-0 items-end gap-2 rounded-2xl border border-[#DDE7E5] bg-white p-2 transition focus-within:border-[#0D9488] focus-within:ring-2 focus-within:ring-[#CCFBF1] sm:gap-3 sm:p-3">
                  <button
                    type="button"
                    disabled
                    title="Attachments will be available soon"
                    className="shrink-0 cursor-not-allowed rounded-lg p-2 text-[#94A3A0] opacity-50"
                  >
                    <Paperclip size={19} />
                  </button>

                  <textarea
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    onKeyDown={(e) => {
                      if (e.key === "Enter" && !e.shiftKey) {
                        e.preventDefault();
                        handleSend();
                      }
                    }}
                    placeholder="Ask anything about your document..."
                    rows={1}
                    className="max-h-32 min-h-10 min-w-0 flex-1 resize-none bg-transparent py-2 text-sm text-[#172B2A] outline-none placeholder:text-[#94A3A0]"
                  />

                  <button
                    type="button"
                    onClick={() => handleSend()}
                    disabled={!message.trim()}
                    className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#0D9488] text-white transition hover:bg-[#0F766E] disabled:cursor-not-allowed disabled:opacity-40"
                    title="Send message"
                    aria-label="Send message"
                  >
                    <ArrowUp size={19} />
                  </button>
                </div>

                <p className="mt-3 text-center text-xs leading-5 text-[#94A3A0]">
                  AI responses are not enabled yet. Connect the backend to get answers.
                </p>
              </div>
            </div>
          </section>

          {/* Footer */}

          <p className="mt-5 pb-2 text-center text-xs text-[#94A3A0]">
            Briefio AI · Turn documents into knowledge.
          </p>
        </div>
      </main>
    </div>
  );
}
