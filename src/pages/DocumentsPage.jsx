
import { useMemo, useState } from "react";
import {
  Search,
  FileText,
  Grid2X2,
  List,
  SlidersHorizontal,
  MoreHorizontal,
  Trash2,
  Eye,
  Plus,
  FileCheck2,
  Clock3,
  File,
  X,
  FolderOpen,
} from "lucide-react";

import Sidebar from "../components/layout/Sidebar";
import Navbar from "../components/layout/Navbar";
import { Link } from "react-router-dom";
import { mockDocuments } from "../data/mockDocuments";

const initialDocuments = mockDocuments;

const filters = ["All Documents", "Completed", "Processing", "Failed"];

// ===================== STATUS BADGE =====================

function StatusBadge({ status }) {
  const styles = {
    Completed: "bg-[#E6F5F2] text-[#0F766E]",
    Processing: "bg-amber-50 text-amber-700",
    Failed: "bg-rose-50 text-rose-600",
  };

  return (
    <span
      className={`inline-flex shrink-0 items-center gap-2 rounded-full px-3 py-1.5 text-xs font-semibold ${
        styles[status] || "bg-slate-100 text-slate-600"
      }`}
    >
      <span className="h-1.5 w-1.5 rounded-full bg-current" />
      {status}
    </span>
  );
}

// ===================== DOCUMENT CARD =====================

function DocumentCard({ document, onDelete }) {
  return (
    <article className="group min-w-0 rounded-2xl border border-[#DDE7E5] bg-white p-4 transition-all duration-300 hover:-translate-y-1 hover:border-[#99D5CC] hover:shadow-lg hover:shadow-[#172B2A]/5 sm:p-5">
      <div className="flex items-start justify-between">
        <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#E6F5F2] text-[#0D9488]">
          <FileText size={23} />
        </div>

        <button
          type="button"
          className="rounded-lg p-2 text-[#94A3A0] transition hover:bg-[#F3F8F6] hover:text-[#172B2A]"
          title="More actions"
          aria-label={`More actions for ${document.name}`}
        >
          <MoreHorizontal size={20} />
        </button>
      </div>

      <div className="mt-5 min-w-0">
        <h3
          className="truncate text-sm font-bold text-[#172B2A]"
          title={document.name}
        >
          {document.name}
        </h3>

        <p className="mt-2 break-words text-xs text-[#647875]">
          {document.category} · {document.pages} pages
        </p>
      </div>

      <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-[#EEF2F1] pt-4">
        <div className="min-w-0">
          <p className="text-xs font-semibold text-[#475C58]">
            {document.size}
          </p>
          <p className="mt-1 text-xs text-[#94A3A0]">
            {document.date}
          </p>
        </div>

        <StatusBadge status={document.status} />
      </div>

      <div className="mt-4 flex items-center justify-between border-t border-[#EEF2F1] pt-4">
        <span className="text-xs font-medium text-[#94A3A0]">
          Document actions
        </span>

        <div className="flex items-center gap-2">
          <Link
            to={`/documents/${document.id}`}
            className="rounded-lg bg-[#E6F5F2] p-2 text-[#0D9488] transition hover:bg-[#CCFBF1]"
            title="View document"
            aria-label={`View ${document.name}`}
          >
            <Eye size={17} />
          </Link>

          <button
            type="button"
            onClick={() => onDelete(document.id)}
            className="rounded-lg p-2 text-[#94A3A0] transition hover:bg-rose-50 hover:text-rose-500"
            title="Delete document"
            aria-label={`Delete ${document.name}`}
          >
            <Trash2 size={17} />
          </button>
        </div>
      </div>
    </article>
  );
}

// ===================== OVERVIEW CARD =====================

function OverviewCard({ icon: Icon, value, label, iconStyle }) {
  return (
    <div className="flex min-w-0 items-center gap-3 rounded-2xl border border-[#DDE7E5] bg-white p-4 transition hover:shadow-md sm:gap-4 sm:p-5">
      <div className={`shrink-0 rounded-xl p-3 ${iconStyle}`}>
        <Icon size={22} />
      </div>

      <div className="min-w-0">
        <p className="text-2xl font-bold tracking-tight text-[#172B2A]">
          {value}
        </p>
        <p className="mt-1 text-xs font-medium text-[#647875]">
          {label}
        </p>
      </div>
    </div>
  );
}

// ===================== DOCUMENTS PAGE =====================

export default function DocumentsPage() {
  const [documents, setDocuments] = useState(initialDocuments);
  const [search, setSearch] = useState("");
  const [activeFilter, setActiveFilter] = useState("All Documents");
  const [viewMode, setViewMode] = useState("grid");

  const filteredDocuments = useMemo(() => {
    return documents.filter((doc) => {
      const matchesSearch = doc.name
        .toLowerCase()
        .includes(search.toLowerCase());

      const matchesFilter =
        activeFilter === "All Documents" ||
        doc.status === activeFilter;

      return matchesSearch && matchesFilter;
    });
  }, [documents, search, activeFilter]);

  const handleDelete = (id) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this document?"
    );

    if (confirmed) {
      setDocuments((current) =>
        current.filter((doc) => doc.id !== id)
      );
    }
  };

  const completedCount = documents.filter(
    (doc) => doc.status === "Completed"
  ).length;

  const processingCount = documents.filter(
    (doc) => doc.status === "Processing"
  ).length;

  const clearFilters = () => {
    setSearch("");
    setActiveFilter("All Documents");
  };

  return (
    <div className="min-h-screen min-w-0 bg-[#F8FAF9]">
      <Sidebar />

      <main className="min-h-screen min-w-0 md:ml-64">
        <Navbar />

        <div className="mx-auto w-full max-w-7xl min-w-0 space-y-6 overflow-hidden p-4 sm:space-y-8 sm:p-6 lg:p-8">

          {/* PAGE HEADER */}

          <section className="flex min-w-0 flex-col justify-between gap-5 md:flex-row md:items-center">
            <div className="min-w-0">
              <div className="flex items-center gap-2 text-xs text-[#94A3A0] sm:text-sm">
                <span>Workspace</span>
                <span>/</span>
                <span className="font-semibold text-[#0D9488]">
                  My Documents
                </span>
              </div>

              <h1 className="mt-3 text-2xl font-bold tracking-tight text-[#172B2A] sm:text-3xl">
                My Documents
              </h1>

              <p className="mt-2 text-sm leading-6 text-[#647875]">
                Manage, organize and explore your analyzed documents.
              </p>
            </div>

            <Link
              to="/upload"
              className="inline-flex w-full shrink-0 items-center justify-center gap-2 rounded-xl bg-[#0D9488] px-5 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-[#0F766E] hover:shadow-md sm:w-auto"
            >
              <Plus size={18} />
              Upload Document
            </Link>
          </section>

          {/* STATISTICS */}

          <section className="grid min-w-0 grid-cols-1 gap-3 min-[480px]:grid-cols-2 xl:grid-cols-3 sm:gap-4">
            <OverviewCard
              icon={File}
              value={documents.length}
              label="Total Documents"
              iconStyle="bg-[#E6F5F2] text-[#0D9488]"
            />

            <OverviewCard
              icon={FileCheck2}
              value={completedCount}
              label="Successfully Analyzed"
              iconStyle="bg-[#CCFBF1] text-[#0F766E]"
            />

            <OverviewCard
              icon={Clock3}
              value={processingCount}
              label="Currently Processing"
              iconStyle="bg-amber-50 text-amber-600"
            />
          </section>

          {/* DOCUMENT LIBRARY */}

          <section className="min-w-0 overflow-hidden rounded-2xl border border-[#DDE7E5] bg-white">

            {/* LIBRARY HEADER */}

            <div className="border-b border-[#EEF2F1] p-4 sm:p-6">
              <div className="flex min-w-0 flex-col justify-between gap-5 xl:flex-row xl:items-center">
                <div className="min-w-0">
                  <div className="flex items-center gap-2">
                    <FolderOpen size={19} className="shrink-0 text-[#0D9488]" />
                    <h2 className="font-bold text-[#172B2A]">
                      Document Library
                    </h2>
                  </div>

                  <p className="mt-1 text-sm text-[#647875]">
                    Browse and manage all your uploaded files.
                  </p>
                </div>

                {/* SEARCH AND CONTROLS */}

                <div className="flex min-w-0 flex-col gap-3 sm:flex-row sm:flex-wrap xl:flex-nowrap">

                  {/* SEARCH */}

                  <div className="flex min-w-0 flex-1 items-center gap-2 rounded-xl border border-[#DDE7E5] bg-[#F8FAF9] px-3 py-2.5 transition focus-within:border-[#0D9488] focus-within:ring-2 focus-within:ring-[#0D9488]/10 sm:min-w-[200px]">
                    <Search size={17} className="shrink-0 text-[#94A3A0]" />

                    <input
                      value={search}
                      onChange={(e) => setSearch(e.target.value)}
                      placeholder="Search documents..."
                      className="w-full min-w-0 bg-transparent text-sm text-[#172B2A] outline-none placeholder:text-[#94A3A0]"
                    />

                    {search && (
                      <button
                        type="button"
                        onClick={() => setSearch("")}
                        title="Clear search"
                        aria-label="Clear search"
                      >
                        <X
                          size={15}
                          className="text-[#94A3A0] hover:text-[#172B2A]"
                        />
                      </button>
                    )}
                  </div>

                  {/* FILTER SELECT */}

                  <div className="flex min-w-0 items-center gap-2 rounded-xl border border-[#DDE7E5] bg-white px-3 py-2.5">
                    <SlidersHorizontal
                      size={16}
                      className="shrink-0 text-[#0D9488]"
                    />

                    <select
                      value={activeFilter}
                      onChange={(e) => setActiveFilter(e.target.value)}
                      className="w-full min-w-0 bg-transparent text-sm font-medium text-[#475C58] outline-none"
                    >
                      {filters.map((filter) => (
                        <option key={filter} value={filter}>
                          {filter}
                        </option>
                      ))}
                    </select>
                  </div>

                  {/* VIEW MODE */}

                  <div className="flex w-fit rounded-xl border border-[#DDE7E5] bg-[#F8FAF9] p-1">
                    <button
                      type="button"
                      onClick={() => setViewMode("grid")}
                      aria-label="Grid view"
                      aria-pressed={viewMode === "grid"}
                      className={`rounded-lg p-2 transition ${
                        viewMode === "grid"
                          ? "bg-[#E6F5F2] text-[#0D9488] shadow-sm"
                          : "text-[#94A3A0] hover:bg-white hover:text-[#475C58]"
                      }`}
                      title="Grid view"
                    >
                      <Grid2X2 size={18} />
                    </button>

                    <button
                      type="button"
                      onClick={() => setViewMode("list")}
                      aria-label="List view"
                      aria-pressed={viewMode === "list"}
                      className={`rounded-lg p-2 transition ${
                        viewMode === "list"
                          ? "bg-[#E6F5F2] text-[#0D9488] shadow-sm"
                          : "text-[#94A3A0] hover:bg-white hover:text-[#475C58]"
                      }`}
                      title="List view"
                    >
                      <List size={18} />
                    </button>
                  </div>
                </div>
              </div>

              {/* FILTER TABS */}

              <div className="mt-6 flex gap-5 overflow-x-auto sm:mt-7 sm:gap-6">
                {filters.map((filter) => (
                  <button
                    key={filter}
                    type="button"
                    onClick={() => setActiveFilter(filter)}
                    className={`shrink-0 whitespace-nowrap border-b-2 pb-3 text-sm font-semibold transition ${
                      activeFilter === filter
                        ? "border-[#0D9488] text-[#0D9488]"
                        : "border-transparent text-[#94A3A0] hover:text-[#475C58]"
                    }`}
                  >
                    {filter}

                    {filter === "All Documents" && (
                      <span className="ml-2 text-xs">
                        ({documents.length})
                      </span>
                    )}
                  </button>
                ))}
              </div>
            </div>

            {/* DOCUMENTS */}

            <div className="min-w-0 p-4 sm:p-6">
              {filteredDocuments.length > 0 ? (
                <div
                  className={
                    viewMode === "grid"
                      ? "grid min-w-0 grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3"
                      : "space-y-3"
                  }
                >
                  {filteredDocuments.map((doc) =>
                    viewMode === "grid" ? (
                      <DocumentCard
                        key={doc.id}
                        document={doc}
                        onDelete={handleDelete}
                      />
                    ) : (
                      <div
                        key={doc.id}
                        className="flex min-w-0 flex-col justify-between gap-4 rounded-xl border border-[#EEF2F1] p-4 transition hover:border-[#B9DDD6] hover:bg-[#F8FAF9] sm:flex-row sm:items-center"
                      >
                        <div className="flex min-w-0 items-center gap-3 sm:gap-4">
                          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#E6F5F2] text-[#0D9488]">
                            <FileText size={21} />
                          </div>

                          <div className="min-w-0">
                            <p className="truncate text-sm font-bold text-[#172B2A]">
                              {doc.name}
                            </p>

                            <p className="mt-1 break-words text-xs text-[#94A3A0]">
                              {doc.category} · {doc.date} · {doc.size}
                            </p>
                          </div>
                        </div>

                        <div className="flex items-center justify-between gap-4 sm:justify-end">
                          <StatusBadge status={doc.status} />

                          <div className="flex shrink-0 items-center gap-2">
                            <Link
                              to={`/documents/${doc.id}`}
                              className="rounded-lg bg-[#E6F5F2] p-2 text-[#0D9488] transition hover:bg-[#CCFBF1]"
                              title="View document"
                              aria-label={`View ${doc.name}`}
                            >
                              <Eye size={17} />
                            </Link>

                            <button
                              type="button"
                              onClick={() => handleDelete(doc.id)}
                              className="rounded-lg p-2 text-[#94A3A0] transition hover:bg-rose-50 hover:text-rose-500"
                              title="Delete document"
                              aria-label={`Delete ${doc.name}`}
                            >
                              <Trash2 size={17} />
                            </button>
                          </div>
                        </div>
                      </div>
                    )
                  )}
                </div>
              ) : (
                <div className="flex flex-col items-center justify-center py-12 text-center sm:py-16">
                  <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-[#E6F5F2] text-[#0D9488]">
                    <Search size={27} />
                  </div>

                  <h3 className="mt-5 font-bold text-[#172B2A]">
                    No documents found
                  </h3>

                  <p className="mt-2 max-w-sm text-sm leading-6 text-[#647875]">
                    We couldn't find any documents matching your search or filter.
                    Try changing your search or clearing the filters.
                  </p>

                  <button
                    type="button"
                    onClick={clearFilters}
                    className="mt-5 rounded-lg bg-[#E6F5F2] px-4 py-2.5 text-sm font-semibold text-[#0D9488] transition hover:bg-[#CCFBF1]"
                  >
                    Clear filters
                  </button>
                </div>
              )}
            </div>

            {/* LIBRARY FOOTER */}

            <div className="flex flex-col justify-between gap-2 border-t border-[#EEF2F1] px-4 py-4 sm:flex-row sm:items-center sm:px-6">
              <p className="text-xs text-[#94A3A0]">
                Showing{" "}
                <span className="font-semibold text-[#475C58]">
                  {filteredDocuments.length}
                </span>{" "}
                of{" "}
                <span className="font-semibold text-[#475C58]">
                  {documents.length}
                </span>{" "}
                documents
              </p>

              <p className="text-xs text-[#94A3A0]">
                Briefio AI · Document Workspace
              </p>
            </div>
          </section>
        </div>
      </main>
    </div>
  );
}
