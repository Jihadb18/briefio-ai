
import { useMemo, useState } from "react";
import {
  Search,
  FileText,
  Grid2X2,
  List,
  SlidersHorizontal,
  MoreHorizontal,
  Download,
  Trash2,
  Eye,
  Plus,
  FileCheck2,
  Clock3,
  File,
  X,
} from "lucide-react";

import Sidebar from "../components/layout/Sidebar";
import Navbar from "../components/layout/Navbar";

const initialDocuments = [
  {
    id: 1,
    name: "Annual Business Report.pdf",
    date: "Dec 06, 2026",
    size: "2.4 MB",
    status: "Completed",
    pages: 24,
    category: "Business",
  },
  {
    id: 2,
    name: "Marketing Strategy 2026.pdf",
    date: "Dec 05, 2026",
    size: "1.8 MB",
    status: "Completed",
    pages: 18,
    category: "Marketing",
  },
  {
    id: 3,
    name: "Project Requirements.pdf",
    date: "Dec 04, 2026",
    size: "850 KB",
    status: "Processing",
    pages: 12,
    category: "Technology",
  },
  {
    id: 4,
    name: "Research Paper AI.pdf",
    date: "Dec 02, 2026",
    size: "3.1 MB",
    status: "Completed",
    pages: 36,
    category: "Research",
  },
  {
    id: 5,
    name: "Financial Analysis.pdf",
    date: "Nov 29, 2026",
    size: "1.2 MB",
    status: "Completed",
    pages: 15,
    category: "Finance",
  },
  {
    id: 6,
    name: "Product Documentation.pdf",
    date: "Nov 27, 2026",
    size: "2.7 MB",
    status: "Failed",
    pages: 42,
    category: "Technology",
  },
];

const filters = ["All Documents", "Completed", "Processing", "Failed"];

function StatusBadge({ status }) {
  const styles = {
    Completed: "bg-emerald-50 text-emerald-700",
    Processing: "bg-amber-50 text-amber-700",
    Failed: "bg-rose-50 text-rose-700",
  };

  return (
    <span
      className={`inline-flex items-center rounded-full px-3 py-1.5 text-xs font-medium ${styles[status]}`}
    >
      <span className="mr-2 h-1.5 w-1.5 rounded-full bg-current" />
      {status}
    </span>
  );
}

function DocumentCard({ document, onDelete }) {
  return (
    <article className="group relative rounded-2xl border border-slate-200 bg-white p-5 transition duration-300 hover:-translate-y-1 hover:border-indigo-200 hover:shadow-lg hover:shadow-slate-200/50">
      <div className="flex items-start justify-between">
        <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-rose-50 text-rose-500">
          <FileText size={24} />
        </div>

        <div className="relative">
          <button
            className="rounded-lg p-2 text-slate-400 transition hover:bg-slate-100 hover:text-slate-700"
            title="More actions"
          >
            <MoreHorizontal size={20} />
          </button>
        </div>
      </div>

      <div className="mt-5">
        <h3
          className="truncate text-sm font-semibold text-slate-900"
          title={document.name}
        >
          {document.name}
        </h3>

        <p className="mt-2 text-xs text-slate-400">
          {document.category} · {document.pages} pages
        </p>
      </div>

      <div className="mt-5 flex items-center justify-between border-t border-slate-100 pt-4">
        <div>
          <p className="text-xs font-medium text-slate-600">
            {document.size}
          </p>
          <p className="mt-1 text-xs text-slate-400">
            {document.date}
          </p>
        </div>

        <StatusBadge status={document.status} />
      </div>

      <div className="mt-4 flex gap-2">
        <button className="flex flex-1 items-center justify-center gap-2 rounded-lg bg-indigo-50 py-2.5 text-xs font-semibold text-indigo-600 transition hover:bg-indigo-100">
          <Eye size={15} />
          View
        </button>

        <button
          onClick={() => onDelete(document.id)}
          className="rounded-lg border border-slate-200 px-3 text-slate-400 transition hover:border-rose-200 hover:bg-rose-50 hover:text-rose-500"
          title="Delete document"
        >
          <Trash2 size={16} />
        </button>
      </div>
    </article>
  );
}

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

  return (
    <div className="min-h-screen bg-slate-50">
      <Sidebar />

      <main className="ml-64 min-h-screen">
        <Navbar />

        <div className="mx-auto max-w-7xl space-y-8 p-8">
          {/* Page Header */}
          <section className="flex flex-col justify-between gap-5 md:flex-row md:items-center">
            <div>
              <div className="flex items-center gap-2 text-sm text-slate-400">
                <span>Workspace</span>
                <span>/</span>
                <span className="font-medium text-slate-600">
                  My Documents
                </span>
              </div>

              <h1 className="mt-3 text-3xl font-bold tracking-tight text-slate-900">
                My Documents
              </h1>

              <p className="mt-2 text-sm text-slate-500">
                Manage and explore all your analyzed documents.
              </p>
            </div>

            <button className="flex items-center justify-center gap-2 rounded-xl bg-indigo-600 px-5 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-indigo-700">
              <Plus size={18} />
              Upload Document
            </button>
          </section>

          {/* Statistics */}
          <section className="grid gap-4 sm:grid-cols-3">
            <div className="flex items-center gap-4 rounded-2xl border border-slate-200 bg-white p-5">
              <div className="rounded-xl bg-indigo-50 p-3 text-indigo-600">
                <File size={22} />
              </div>
              <div>
                <p className="text-2xl font-bold text-slate-900">
                  {documents.length}
                </p>
                <p className="text-xs text-slate-500">
                  Total Documents
                </p>
              </div>
            </div>

            <div className="flex items-center gap-4 rounded-2xl border border-slate-200 bg-white p-5">
              <div className="rounded-xl bg-emerald-50 p-3 text-emerald-600">
                <FileCheck2 size={22} />
              </div>
              <div>
                <p className="text-2xl font-bold text-slate-900">
                  {completedCount}
                </p>
                <p className="text-xs text-slate-500">
                  Completed
                </p>
              </div>
            </div>

            <div className="flex items-center gap-4 rounded-2xl border border-slate-200 bg-white p-5">
              <div className="rounded-xl bg-amber-50 p-3 text-amber-600">
                <Clock3 size={22} />
              </div>
              <div>
                <p className="text-2xl font-bold text-slate-900">
                  {processingCount}
                </p>
                <p className="text-xs text-slate-500">
                  Processing
                </p>
              </div>
            </div>
          </section>

          {/* Document Library */}
          <section className="overflow-hidden rounded-2xl border border-slate-200 bg-white">
            <div className="border-b border-slate-100 p-6">
              <div className="flex flex-col justify-between gap-5 lg:flex-row lg:items-center">
                <div>
                  <h2 className="font-semibold text-slate-900">
                    Document Library
                  </h2>
                  <p className="mt-1 text-sm text-slate-500">
                    Browse and manage your files.
                  </p>
                </div>

                <div className="flex flex-col gap-3 sm:flex-row">
                  <div className="flex items-center gap-2 rounded-xl border border-slate-200 px-4 py-2.5">
                    <Search size={17} className="text-slate-400" />
                    <input
                      value={search}
                      onChange={(e) => setSearch(e.target.value)}
                      placeholder="Search documents..."
                      className="w-full min-w-0 bg-transparent text-sm outline-none placeholder:text-slate-400 sm:w-48"
                    />
                    {search && (
                      <button onClick={() => setSearch("")}>
                        <X size={15} className="text-slate-400" />
                      </button>
                    )}
                  </div>

                  <div className="flex items-center gap-2 rounded-xl border border-slate-200 px-3 py-2.5">
                    <SlidersHorizontal size={16} className="text-slate-400" />

                    <select
                      value={activeFilter}
                      onChange={(e) => setActiveFilter(e.target.value)}
                      className="bg-transparent text-sm text-slate-600 outline-none"
                    >
                      {filters.map((filter) => (
                        <option key={filter} value={filter}>
                          {filter}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="flex rounded-xl border border-slate-200 p-1">
                    <button
                      onClick={() => setViewMode("grid")}
                      className={`rounded-lg p-2 ${
                        viewMode === "grid"
                          ? "bg-indigo-50 text-indigo-600"
                          : "text-slate-400 hover:bg-slate-50"
                      }`}
                      title="Grid view"
                    >
                      <Grid2X2 size={18} />
                    </button>

                    <button
                      onClick={() => setViewMode("list")}
                      className={`rounded-lg p-2 ${
                        viewMode === "list"
                          ? "bg-indigo-50 text-indigo-600"
                          : "text-slate-400 hover:bg-slate-50"
                      }`}
                      title="List view"
                    >
                      <List size={18} />
                    </button>
                  </div>
                </div>
              </div>

              {/* Filter tabs */}
              <div className="mt-6 flex gap-5 overflow-x-auto">
                {filters.map((filter) => (
                  <button
                    key={filter}
                    onClick={() => setActiveFilter(filter)}
                    className={`whitespace-nowrap border-b-2 pb-3 text-sm font-medium transition ${
                      activeFilter === filter
                        ? "border-indigo-600 text-indigo-600"
                        : "border-transparent text-slate-500 hover:text-slate-800"
                    }`}
                  >
                    {filter}
                  </button>
                ))}
              </div>
            </div>

            {/* Documents */}
            <div className="p-6">
              {filteredDocuments.length > 0 ? (
                <div
                  className={
                    viewMode === "grid"
                      ? "grid gap-5 sm:grid-cols-2 xl:grid-cols-3"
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
                        className="flex flex-col justify-between gap-4 rounded-xl border border-slate-100 p-4 transition hover:bg-slate-50 sm:flex-row sm:items-center"
                      >
                        <div className="flex min-w-0 items-center gap-4">
                          <div className="rounded-xl bg-rose-50 p-3 text-rose-500">
                            <FileText size={22} />
                          </div>

                          <div className="min-w-0">
                            <p className="truncate text-sm font-semibold text-slate-800">
                              {doc.name}
                            </p>
                            <p className="mt-1 text-xs text-slate-400">
                              {doc.date} · {doc.size}
                            </p>
                          </div>
                        </div>

                        <div className="flex items-center justify-between gap-4 sm:justify-end">
                          <StatusBadge status={doc.status} />

                          <button
                            onClick={() => handleDelete(doc.id)}
                            className="rounded-lg p-2 text-slate-400 hover:bg-rose-50 hover:text-rose-500"
                          >
                            <Trash2 size={17} />
                          </button>
                        </div>
                      </div>
                    )
                  )}
                </div>
              ) : (
                <div className="flex flex-col items-center justify-center py-16 text-center">
                  <div className="rounded-2xl bg-slate-100 p-5 text-slate-400">
                    <Search size={28} />
                  </div>

                  <h3 className="mt-5 font-semibold text-slate-800">
                    No documents found
                  </h3>

                  <p className="mt-2 max-w-sm text-sm text-slate-500">
                    We couldn't find any documents matching your search or filter.
                  </p>

                  <button
                    onClick={() => {
                      setSearch("");
                      setActiveFilter("All Documents");
                    }}
                    className="mt-5 text-sm font-semibold text-indigo-600 hover:text-indigo-700"
                  >
                    Clear filters
                  </button>
                </div>
              )}
            </div>

            {/* Footer */}
            <div className="border-t border-slate-100 px-6 py-4">
              <p className="text-xs text-slate-400">
                Showing {filteredDocuments.length} of {documents.length} documents
              </p>
            </div>
          </section>
        </div>
      </main>
    </div>
  );
}
