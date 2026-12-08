
import { useMemo, useState } from "react";
import {
  Search,
  Sparkles,
  FileText,
  ListChecks,
  Lightbulb,
  BriefcaseBusiness,
  Scale,
  Target,
  ClipboardList,
  Presentation,
  ArrowRight,
  Copy,
  Check,
  X,
  Clock,
  WandSparkles,
} from "lucide-react";

import Sidebar from "../components/layout/Sidebar";
import Navbar from "../components/layout/Navbar";

const templates = [
  {
    id: 1,
    title: "Document Summary",
    description: "Generate a concise summary of lengthy documents.",
    category: "Summarization",
    icon: FileText,
    color: "bg-teal-50 text-teal-600",
    prompt:
      "Summarize this document in a clear and concise way. Highlight the main topic, important information, and final conclusions.",
    popular: true,
  },
  {
    id: 2,
    title: "Key Points Extractor",
    description: "Identify the most important points and takeaways.",
    category: "Analysis",
    icon: ListChecks,
    color: "bg-blue-50 text-blue-600",
    prompt:
      "Extract the most important points from this document. Organize them into a structured bullet-point list.",
    popular: true,
  },
  {
    id: 3,
    title: "Action Items Generator",
    description: "Turn document information into actionable tasks.",
    category: "Productivity",
    icon: ClipboardList,
    color: "bg-amber-50 text-amber-600",
    prompt:
      "Identify all action items, tasks, responsibilities, and deadlines mentioned in this document. Present them in an organized checklist.",
    popular: true,
  },
  {
    id: 4,
    title: "SWOT Analysis",
    description: "Discover strengths, weaknesses, opportunities, and threats.",
    category: "Business",
    icon: Target,
    color: "bg-purple-50 text-purple-600",
    prompt:
      "Perform a SWOT analysis based on this document. Separate your findings into Strengths, Weaknesses, Opportunities, and Threats.",
    popular: false,
  },
  {
    id: 5,
    title: "Executive Report",
    description: "Create a professional executive-level report.",
    category: "Business",
    icon: BriefcaseBusiness,
    color: "bg-emerald-50 text-emerald-600",
    prompt:
      "Create a professional executive report based on this document. Include an executive summary, key findings, recommendations, and conclusions.",
    popular: false,
  },
  {
    id: 6,
    title: "Research Analysis",
    description: "Analyze research documents and their findings.",
    category: "Analysis",
    icon: Lightbulb,
    color: "bg-orange-50 text-orange-600",
    prompt:
      "Analyze this research document. Identify its objectives, methodology, major findings, limitations, and conclusions.",
    popular: false,
  },
  {
    id: 7,
    title: "Legal Document Review",
    description: "Highlight important clauses and obligations.",
    category: "Legal",
    icon: Scale,
    color: "bg-rose-50 text-rose-600",
    prompt:
      "Review this document and identify important clauses, obligations, dates, and potential areas that may require closer attention. Do not provide definitive legal advice.",
    popular: false,
  },
  {
    id: 8,
    title: "Presentation Outline",
    description: "Transform document content into presentation slides.",
    category: "Productivity",
    icon: Presentation,
    color: "bg-indigo-50 text-indigo-600",
    prompt:
      "Transform this document into a presentation outline. Suggest slide titles, key talking points, and a logical presentation flow.",
    popular: false,
  },
];

const categories = [
  "All",
  "Summarization",
  "Analysis",
  "Productivity",
  "Business",
  "Legal",
];

export default function TemplatesPage() {
  const [search, setSearch] = useState("");
  const [activeCategory, setActiveCategory] = useState("All");
  const [selectedTemplate, setSelectedTemplate] = useState(null);
  const [copied, setCopied] = useState(false);

  const filteredTemplates = useMemo(() => {
    return templates.filter((template) => {
      const matchesCategory =
        activeCategory === "All" ||
        template.category === activeCategory;

      const matchesSearch =
        template.title.toLowerCase().includes(search.toLowerCase()) ||
        template.description.toLowerCase().includes(search.toLowerCase());

      return matchesCategory && matchesSearch;
    });
  }, [search, activeCategory]);

  const handleCopy = async () => {
    if (!selectedTemplate) return;

    try {
      await navigator.clipboard.writeText(selectedTemplate.prompt);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#F8FAF9]">
      <Sidebar />

      <main className="min-w-0 md:ml-64">
        <Navbar />

        <div className="mx-auto w-full max-w-7xl space-y-7 p-4 sm:p-6 lg:p-8">
          {/* Header */}
          <div>
            <div className="mb-2 flex items-center gap-2 text-sm text-[#647875]">
              <Sparkles size={16} />
              <span>Workspace</span>
              <span>/</span>
              <span className="text-[#172B2A]">AI Templates</span>
            </div>

            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
              <div>
                <h1 className="text-2xl font-bold text-[#172B2A] sm:text-3xl">
                  AI Templates
                </h1>
                <p className="mt-2 max-w-2xl text-sm leading-6 text-[#647875]">
                  Explore ready-to-use prompts to get more value from your
                  documents and speed up your workflow.
                </p>
              </div>

              <div className="flex items-center gap-2 rounded-xl border border-[#DDE7E5] bg-white px-3 py-2.5 text-sm text-[#647875]">
                <WandSparkles size={17} className="text-[#0D9488]" />
                <span>{templates.length} available templates</span>
              </div>
            </div>
          </div>

          {/* Hero */}
          <div className="relative overflow-hidden rounded-3xl bg-[#172B2A] p-6 sm:p-8 lg:p-10">
            <div className="pointer-events-none absolute -right-12 -top-20 h-64 w-64 rounded-full bg-[#0D9488]/20 blur-3xl" />

            <div className="relative max-w-2xl">
              <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/10 px-3 py-1.5 text-xs font-medium text-[#5EEAD4]">
                <Sparkles size={14} />
                Work smarter with AI
              </div>

              <h2 className="text-2xl font-bold leading-tight text-white sm:text-3xl">
                The right prompt makes
                <span className="text-[#5EEAD4]"> all the difference.</span>
              </h2>

              <p className="mt-3 max-w-xl text-sm leading-6 text-white/65">
                Choose a template, customize your prompt, and use it with your
                documents to get more focused results.
              </p>

              <div className="mt-6 flex flex-wrap gap-5 text-xs text-white/65">
                <span className="flex items-center gap-2">
                  <Check size={15} className="text-[#5EEAD4]" />
                  Ready-to-use prompts
                </span>
                <span className="flex items-center gap-2">
                  <Check size={15} className="text-[#5EEAD4]" />
                  Multiple categories
                </span>
                <span className="flex items-center gap-2">
                  <Check size={15} className="text-[#5EEAD4]" />
                  Easy to customize
                </span>
              </div>
            </div>
          </div>

          {/* Search */}
          <div className="relative">
            <Search
              size={18}
              className="absolute left-4 top-1/2 -translate-y-1/2 text-[#94A3A0]"
            />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search templates..."
              className="w-full rounded-xl border border-[#DDE7E5] bg-white py-3.5 pl-11 pr-4 text-sm text-[#172B2A] outline-none transition placeholder:text-[#94A3A0] focus:border-[#0D9488] focus:ring-2 focus:ring-[#0D9488]/10"
            />
          </div>

          {/* Categories */}
          <div className="flex gap-2 overflow-x-auto pb-1">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setActiveCategory(category)}
                className={`shrink-0 rounded-xl px-4 py-2.5 text-sm font-semibold transition ${
                  activeCategory === category
                    ? "bg-[#0D9488] text-white shadow-sm"
                    : "border border-[#DDE7E5] bg-white text-[#647875] hover:bg-[#F3F8F6]"
                }`}
              >
                {category}
              </button>
            ))}
          </div>

          {/* Popular */}
          {activeCategory === "All" && search.trim() === "" && (
            <div>
              <div className="mb-4 flex items-center justify-between">
                <div>
                  <h2 className="text-lg font-bold text-[#172B2A]">
                    Popular templates
                  </h2>
                  <p className="mt-1 text-xs text-[#94A3A0]">
                    Frequently used templates to get started.
                  </p>
                </div>

                <span className="rounded-lg bg-[#E6F5F2] px-2.5 py-1 text-xs font-bold text-[#0D9488]">
                  Popular
                </span>
              </div>

              <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
                {templates
                  .filter((template) => template.popular)
                  .map((template) => {
                    const Icon = template.icon;

                    return (
                      <button
                        key={template.id}
                        onClick={() => setSelectedTemplate(template)}
                        className="group rounded-2xl border border-[#DDE7E5] bg-white p-5 text-left transition hover:-translate-y-1 hover:border-[#A7DCD2] hover:shadow-lg hover:shadow-[#0D9488]/5"
                      >
                        <div className="flex items-start justify-between">
                          <div
                            className={`flex h-11 w-11 items-center justify-center rounded-xl ${template.color}`}
                          >
                            <Icon size={21} />
                          </div>

                          <ArrowRight
                            size={18}
                            className="text-[#94A3A0] transition group-hover:translate-x-1 group-hover:text-[#0D9488]"
                          />
                        </div>

                        <h3 className="mt-5 text-base font-bold text-[#172B2A]">
                          {template.title}
                        </h3>

                        <p className="mt-2 min-h-10 text-sm leading-5 text-[#647875]">
                          {template.description}
                        </p>

                        <div className="mt-5 flex items-center justify-between">
                          <span className="rounded-lg bg-[#F3F8F6] px-2.5 py-1 text-xs font-medium text-[#647875]">
                            {template.category}
                          </span>

                          <span className="text-xs font-semibold text-[#0D9488]">
                            Use template
                          </span>
                        </div>
                      </button>
                    );
                  })}
              </div>
            </div>
          )}

          {/* All templates */}
          <div>
            <div className="mb-4 flex items-center justify-between">
              <div>
                <h2 className="text-lg font-bold text-[#172B2A]">
                  {activeCategory === "All"
                    ? "Explore all templates"
                    : `${activeCategory} templates`}
                </h2>
                <p className="mt-1 text-xs text-[#94A3A0]">
                  {filteredTemplates.length} templates found
                </p>
              </div>
            </div>

            {filteredTemplates.length > 0 ? (
              <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
                {filteredTemplates.map((template) => {
                  const Icon = template.icon;

                  return (
                    <button
                      key={template.id}
                      onClick={() => setSelectedTemplate(template)}
                      className="group rounded-2xl border border-[#DDE7E5] bg-white p-5 text-left transition hover:-translate-y-1 hover:border-[#A7DCD2] hover:shadow-lg hover:shadow-[#0D9488]/5"
                    >
                      <div className="flex items-start justify-between">
                        <div
                          className={`flex h-11 w-11 items-center justify-center rounded-xl ${template.color}`}
                        >
                          <Icon size={21} />
                        </div>

                        <ArrowRight
                          size={18}
                          className="text-[#94A3A0] transition group-hover:translate-x-1 group-hover:text-[#0D9488]"
                        />
                      </div>

                      <h3 className="mt-5 text-base font-bold text-[#172B2A]">
                        {template.title}
                      </h3>

                      <p className="mt-2 min-h-10 text-sm leading-5 text-[#647875]">
                        {template.description}
                      </p>

                      <div className="mt-5 flex items-center justify-between">
                        <span className="rounded-lg bg-[#F3F8F6] px-2.5 py-1 text-xs font-medium text-[#647875]">
                          {template.category}
                        </span>

                        <span className="text-xs font-semibold text-[#0D9488]">
                          Use template
                        </span>
                      </div>
                    </button>
                  );
                })}
              </div>
            ) : (
              <div className="rounded-2xl border border-dashed border-[#DDE7E5] bg-white px-5 py-16 text-center">
                <Search size={28} className="mx-auto text-[#94A3A0]" />
                <h3 className="mt-4 font-bold text-[#172B2A]">
                  No templates found
                </h3>
                <p className="mt-2 text-sm text-[#647875]">
                  Try another keyword or category.
                </p>
                <button
                  onClick={() => {
                    setSearch("");
                    setActiveCategory("All");
                  }}
                  className="mt-4 text-sm font-semibold text-[#0D9488] hover:underline"
                >
                  Clear filters
                </button>
              </div>
            )}
          </div>

          <div className="rounded-xl border border-[#DDE7E5] bg-[#F3F8F6] p-4 text-center text-xs text-[#647875]">
            Templates are currently prompt examples. AI execution will be
            connected when the backend is implemented.
          </div>
        </div>
      </main>

      {/* Template Preview Modal */}
      {selectedTemplate && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-[#172B2A]/50 p-4 backdrop-blur-sm"
          onClick={() => setSelectedTemplate(null)}
        >
          <div
            className="w-full max-w-xl rounded-2xl border border-[#DDE7E5] bg-white p-5 shadow-2xl sm:p-7"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4">
              <div className="flex items-start gap-3">
                <div
                  className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl ${selectedTemplate.color}`}
                >
                  <selectedTemplate.icon size={21} />
                </div>

                <div>
                  <h2 className="text-lg font-bold text-[#172B2A]">
                    {selectedTemplate.title}
                  </h2>
                  <p className="mt-1 text-xs text-[#647875]">
                    {selectedTemplate.category}
                  </p>
                </div>
              </div>

              <button
                onClick={() => setSelectedTemplate(null)}
                className="rounded-lg p-2 text-[#94A3A0] transition hover:bg-[#F3F8F6] hover:text-[#172B2A]"
                aria-label="Close modal"
              >
                <X size={19} />
              </button>
            </div>

            <div className="mt-6">
              <div className="mb-2 flex items-center justify-between">
                <h3 className="text-sm font-bold text-[#172B2A]">
                  Prompt preview
                </h3>
                <span className="text-xs text-[#94A3A0]">
                  <Clock size={12} className="mr-1 inline" />
                  Ready to use
                </span>
              </div>

              <div className="rounded-xl border border-[#DDE7E5] bg-[#F8FAF9] p-4">
                <p className="text-sm leading-7 text-[#647875]">
                  {selectedTemplate.prompt}
                </p>
              </div>
            </div>

            <div className="mt-6 flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
              <button
                onClick={() => setSelectedTemplate(null)}
                className="rounded-xl border border-[#DDE7E5] px-4 py-2.5 text-sm font-semibold text-[#647875] transition hover:bg-[#F3F8F6]"
              >
                Close
              </button>

              <button
                onClick={handleCopy}
                className="flex items-center justify-center gap-2 rounded-xl bg-[#0D9488] px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-[#0F766E]"
              >
                {copied ? <Check size={16} /> : <Copy size={16} />}
                {copied ? "Copied!" : "Copy prompt"}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
