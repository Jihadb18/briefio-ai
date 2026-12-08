
import { useState } from "react";
import {
  Search,
  FileText,
  Sparkles,
  Upload,
  ShieldCheck,
  ChevronDown,
  MessageCircle,
  Mail,
  ArrowRight,
  CircleHelp,
  BookOpen,
  X,
} from "lucide-react";

import Sidebar from "../components/layout/Sidebar";
import Navbar from "../components/layout/Navbar";

const topics = [
  {
    icon: Upload,
    title: "Uploading Documents",
    description: "Learn how to upload and manage your files.",
    category: "Uploading Documents",
  },
  {
    icon: Sparkles,
    title: "AI Assistant",
    description: "Discover how to interact with your documents.",
    category: "AI Assistant",
  },
  {
    icon: FileText,
    title: "Document Management",
    description: "Organize, view and manage your documents.",
    category: "All",
  },
  {
    icon: ShieldCheck,
    title: "Account & Privacy",
    description: "Understand account and data settings.",
    category: "Account & Privacy",
  },
];

const faqs = [
  {
    category: "Getting Started",
    question: "What is Briefio AI?",
    answer:
      "Briefio AI is a document intelligence platform designed to help you understand your documents through summaries, key insights and AI-powered conversations.",
  },
  {
    category: "Uploading Documents",
    question: "Which file formats are supported?",
    answer:
      "The current MVP focuses on PDF documents. Additional formats such as DOCX may be supported in future versions.",
  },
  {
    category: "Uploading Documents",
    question: "What is the maximum file size?",
    answer:
      "The current frontend prototype accepts PDF files up to 10 MB.",
  },
  {
    category: "AI Assistant",
    question: "How can I ask questions about a document?",
    answer:
      "Open a document or visit the AI Assistant, select a document and enter your question in the chat box. AI responses will be available once the backend integration is complete.",
  },
  {
    category: "AI Assistant",
    question: "Can Briefio AI summarize my documents?",
    answer:
      "Document summarization is part of the planned AI functionality. The current interface is a frontend prototype.",
  },
  {
    category: "Account & Privacy",
    question: "Are my documents stored securely?",
    answer:
      "Secure document storage and account protection will be implemented as part of the backend. Avoid uploading sensitive documents to this frontend prototype.",
  },
];

export default function HelpPage() {
  const [search, setSearch] = useState("");
  const [activeFaq, setActiveFaq] = useState(null);
  const [activeCategory, setActiveCategory] = useState("All");

  const categories = [
    "All",
    ...new Set(faqs.map((faq) => faq.category)),
  ];

  const filteredFaqs = faqs.filter((faq) => {
    const matchesSearch =
      faq.question.toLowerCase().includes(search.toLowerCase()) ||
      faq.answer.toLowerCase().includes(search.toLowerCase());

    const matchesCategory =
      activeCategory === "All" || faq.category === activeCategory;

    return matchesSearch && matchesCategory;
  });

  return (
    <div className="min-h-screen min-w-0 bg-[#F8FAF9]">
      <Sidebar />

      <main className="min-h-screen min-w-0 md:ml-64">
        <Navbar />

        <div className="mx-auto w-full max-w-6xl min-w-0 space-y-8 overflow-hidden p-4 sm:space-y-10 sm:p-6 lg:p-8">

          {/* Hero */}

          <section className="relative min-w-0 overflow-hidden rounded-2xl bg-[#172B2A] px-5 py-8 text-white sm:px-8 sm:py-10">
            <div className="relative z-10 max-w-2xl">
              <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl bg-[#5EEAD4]/15 text-[#5EEAD4]">
                <CircleHelp size={24} />
              </div>

              <span className="text-sm font-semibold text-[#5EEAD4]">
                BRIEFIO SUPPORT
              </span>

              <h1 className="mt-2 text-2xl font-bold tracking-tight sm:text-3xl">
                How can we help you?
              </h1>

              <p className="mt-3 max-w-xl text-sm leading-6 text-[#C2D3CF]">
                Find answers, explore guides and learn how to get the most
                out of Briefio AI.
              </p>

              {/* Search */}

              <div className="mt-7 flex min-w-0 max-w-xl items-center gap-3 rounded-xl bg-white px-3 py-3 shadow-lg transition focus-within:ring-2 focus-within:ring-[#5EEAD4] sm:px-4">
                <Search size={19} className="shrink-0 text-[#0D9488]" />

                <input
                  value={search}
                  onChange={(e) => {
                    setSearch(e.target.value);
                    setActiveCategory("All");
                    setActiveFaq(null);
                  }}
                  placeholder="Search for answers..."
                  className="w-full min-w-0 bg-transparent text-sm text-[#172B2A] outline-none placeholder:text-[#94A3A0]"
                />

                {search && (
                  <button
                    type="button"
                    onClick={() => setSearch("")}
                    className="shrink-0 text-xs font-medium text-[#0D766E] hover:text-[#172B2A]"
                    aria-label="Clear search"
                  >
                    <X size={17} />
                  </button>
                )}
              </div>
            </div>

            {/* Decorative Shapes */}

            <div className="pointer-events-none absolute -right-12 -top-20 h-72 w-72 rounded-full border-[35px] border-[#5EEAD4]/10" />

            <div className="pointer-events-none absolute -bottom-28 right-36 h-64 w-64 rounded-full border-[30px] border-[#5EEAD4]/10" />

            <div className="pointer-events-none absolute bottom-8 right-12 hidden text-[#5EEAD4]/10 lg:block">
              <BookOpen size={130} strokeWidth={1} />
            </div>
          </section>

          {/* Topics */}

          <section className="min-w-0">
            <div className="mb-5">
              <h2 className="text-lg font-bold text-[#172B2A]">
                Popular Topics
              </h2>

              <p className="mt-1 text-sm text-[#647875]">
                Explore help articles by category.
              </p>
            </div>

            <div className="grid min-w-0 grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
              {topics.map((topic) => {
                const Icon = topic.icon;

                const isActive =
                  activeCategory === topic.category &&
                  topic.category !== "All";

                return (
                  <button
                    key={topic.title}
                    type="button"
                    onClick={() => {
                      setActiveCategory(topic.category);
                      setSearch("");
                      setActiveFaq(null);
                    }}
                    className={`min-w-0 rounded-2xl border bg-white p-4 text-left transition hover:-translate-y-1 hover:shadow-md sm:p-5 ${
                      isActive
                        ? "border-[#0D9488] bg-[#F3F8F6]"
                        : "border-[#DDE7E5] hover:border-[#0D9488]"
                    }`}
                  >
                    <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl bg-[#E6F5F2] text-[#0D766E]">
                      <Icon size={21} />
                    </div>

                    <h3 className="text-sm font-semibold text-[#172B2A]">
                      {topic.title}
                    </h3>

                    <p className="mt-2 text-xs leading-5 text-[#647875]">
                      {topic.description}
                    </p>
                  </button>
                );
              })}
            </div>
          </section>

          {/* FAQs */}

          <section className="min-w-0">
            <div className="mb-5">
              <h2 className="text-lg font-bold text-[#172B2A]">
                Frequently Asked Questions
              </h2>

              <p className="mt-1 text-sm text-[#647875]">
                Quick answers to common questions.
              </p>
            </div>

            {/* Category Filters */}

            <div className="mb-5 flex min-w-0 gap-2 overflow-x-auto pb-2">
              {categories.map((category) => (
                <button
                  key={category}
                  type="button"
                  onClick={() => {
                    setActiveCategory(category);
                    setActiveFaq(null);
                  }}
                  className={`shrink-0 whitespace-nowrap rounded-full px-4 py-2 text-xs font-medium transition ${
                    activeCategory === category
                      ? "bg-[#0D9488] text-white"
                      : "border border-[#DDE7E5] bg-white text-[#647875] hover:border-[#0D9488] hover:text-[#0D766E]"
                  }`}
                >
                  {category}
                </button>
              ))}
            </div>

            {/* FAQ List */}

            <div className="space-y-3">
              {filteredFaqs.length > 0 ? (
                filteredFaqs.map((faq) => {
                  const isOpen = activeFaq === faq.question;

                  return (
                    <div
                      key={faq.question}
                      className="min-w-0 overflow-hidden rounded-xl border border-[#DDE7E5] bg-white transition"
                    >
                      <button
                        type="button"
                        onClick={() =>
                          setActiveFaq(isOpen ? null : faq.question)
                        }
                        aria-expanded={isOpen}
                        className="flex w-full min-w-0 items-center justify-between gap-3 p-4 text-left sm:gap-4 sm:p-5"
                      >
                        <div className="min-w-0">
                          <span className="text-xs font-medium text-[#0D9488]">
                            {faq.category}
                          </span>

                          <p className="mt-1 break-words text-sm font-semibold text-[#172B2A]">
                            {faq.question}
                          </p>
                        </div>

                        <div
                          className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-lg transition ${
                            isOpen
                              ? "bg-[#E6F5F2] text-[#0D766E]"
                              : "bg-[#F3F8F6] text-[#94A3A0]"
                          }`}
                        >
                          <ChevronDown
                            size={18}
                            className={`transition-transform ${
                              isOpen ? "rotate-180" : ""
                            }`}
                          />
                        </div>
                      </button>

                      {isOpen && (
                        <div className="border-t border-[#EAF0EE] px-4 py-4 sm:px-5">
                          <p className="text-sm leading-6 text-[#647875]">
                            {faq.answer}
                          </p>
                        </div>
                      )}
                    </div>
                  );
                })
              ) : (
                <div className="rounded-2xl border border-dashed border-[#CBD8D4] bg-white px-4 py-12 text-center">
                  <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-xl bg-[#F3F8F6] text-[#94A3A0]">
                    <Search size={23} />
                  </div>

                  <p className="mt-3 text-sm font-semibold text-[#172B2A]">
                    No results found
                  </p>

                  <p className="mt-1 text-xs leading-5 text-[#94A3A0]">
                    Try another search or select a different category.
                  </p>

                  <button
                    type="button"
                    onClick={() => {
                      setSearch("");
                      setActiveCategory("All");
                      setActiveFaq(null);
                    }}
                    className="mt-4 text-xs font-semibold text-[#0D766E] hover:underline"
                  >
                    Clear filters
                  </button>
                </div>
              )}
            </div>
          </section>

          {/* Contact Support */}

          <section className="min-w-0 rounded-2xl border border-[#DDE7E5] bg-white p-5 sm:p-7">
            <div className="flex min-w-0 flex-col items-start justify-between gap-5 md:flex-row md:items-center">
              <div className="flex min-w-0 items-start gap-3 sm:gap-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#E6F5F2] text-[#0D766E]">
                  <MessageCircle size={23} />
                </div>

                <div className="min-w-0">
                  <h2 className="text-lg font-bold text-[#172B2A]">
                    Still need help?
                  </h2>

                  <p className="mt-1 max-w-lg text-sm leading-6 text-[#647875]">
                    Can't find what you're looking for? Get in touch with our
                    support team.
                  </p>
                </div>
              </div>

              <a
                href="mailto:support@briefio.ai"
                className="flex w-full shrink-0 items-center justify-center gap-2 rounded-xl bg-[#0D9488] px-5 py-3 text-sm font-medium text-white transition hover:bg-[#0F766E] sm:w-auto"
              >
                <Mail size={17} />
                Contact Support
                <ArrowRight size={16} />
              </a>
            </div>
          </section>

          {/* Footer */}

          <p className="pb-2 text-center text-xs text-[#94A3A0]">
            Briefio AI Help Center · We're here to help.
          </p>
        </div>
      </main>
    </div>
  );
}
