
import { useMemo, useState } from "react";
import {
  Star,
  Search,
  FileText,
  MoreVertical,
  Clock,
  FileSearch,
  ArrowUpRight,
  FolderHeart,
  X,
} from "lucide-react";

import { Link } from "react-router-dom";
import Sidebar from "../components/layout/Sidebar";
import Navbar from "../components/layout/Navbar";
import { mockDocuments } from "../data/mockDocuments";

export default function FavoritesPage() {
  const [favorites, setFavorites] = useState(
    mockDocuments.slice(0, 3).map((doc) => doc.id)
  );
  const [searchQuery, setSearchQuery] = useState("");
  const [sortBy, setSortBy] = useState("recent");

  const favoriteDocuments = useMemo(() => {
    let result = mockDocuments.filter(
      (doc) =>
        favorites.includes(doc.id) &&
        doc.name.toLowerCase().includes(searchQuery.toLowerCase())
    );

    if (sortBy === "name") {
      result = [...result].sort((a, b) =>
        a.name.localeCompare(b.name)
      );
    }

    if (sortBy === "recent") {
  result = [...result].sort(
    (a, b) =>
      new Date(b.updatedAt).getTime() -
      new Date(a.updatedAt).getTime()
  );
}

    return result;
  }, [favorites, searchQuery, sortBy]);

  const removeFavorite = (id) => {
    setFavorites((current) => current.filter((item) => item !== id));
  };

  return (
    <div className="min-h-screen bg-[#F8FAF9]">
      <Sidebar />

      <main className="min-h-screen min-w-0 md:ml-64">
        <Navbar />

        <div className="mx-auto w-full max-w-7xl space-y-7 p-4 sm:p-6 lg:p-8">
          {/* Header */}
          <div>
            <div className="mb-2 flex items-center gap-2 text-sm text-[#94A3A0]">
              <span>Workspace</span>
              <span>/</span>
              <span className="text-[#0D9488]">Favorites</span>
            </div>

            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
              <div>
                <h1 className="text-2xl font-bold tracking-tight text-[#172B2A] sm:text-3xl">
                  Favorite Documents
                </h1>
                <p className="mt-2 text-sm text-[#647875] sm:text-base">
                  Quickly access the documents that matter most to you.
                </p>
              </div>

              <div className="flex w-fit items-center gap-2 rounded-xl bg-[#E6F5F2] px-4 py-2.5 text-sm font-semibold text-[#0D766E]">
                <Star size={17} fill="currentColor" />
                {favorites.length} Favorites
              </div>
            </div>
          </div>

          {/* Search and Sort */}
          <div className="flex flex-col gap-3 sm:flex-row">
            <div className="relative flex-1">
              <Search
                size={18}
                className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#94A3A0]"
              />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search favorite documents..."
                className="w-full rounded-xl border border-[#DDE7E5] bg-white py-3 pl-11 pr-4 text-sm outline-none transition focus:border-[#0D9488] focus:ring-2 focus:ring-[#0D9488]/10"
              />
            </div>

            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="rounded-xl border border-[#DDE7E5] bg-white px-4 py-3 text-sm text-[#647875] outline-none focus:border-[#0D9488]"
            >
              <option value="recent">Recently updated</option>
              <option value="name">Name: A to Z</option>
            </select>
          </div>

          {/* Documents Grid */}
          {favoriteDocuments.length > 0 ? (
            <div className="grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-3">
              {favoriteDocuments.map((doc) => (
                <div
                  key={doc.id}
                  className="group rounded-2xl border border-[#DDE7E5] bg-white p-5 shadow-sm transition duration-200 hover:-translate-y-1 hover:border-[#B6DCD5] hover:shadow-md"
                >
                  <div className="flex items-start justify-between">
                    <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#E6F5F2] text-[#0D9488]">
                      <FileText size={23} />
                    </div>

                    <button
                      type="button"
                      onClick={() => removeFavorite(doc.id)}
                      aria-label="Remove from favorites"
                      title="Remove from favorites"
                      className="rounded-lg p-2 text-amber-500 transition hover:bg-amber-50"
                    >
                      <Star size={19} fill="currentColor" />
                    </button>
                  </div>

                  <h3 className="mt-5 truncate font-bold text-[#172B2A]">
                    {doc.name}
                  </h3>

                  <div className="mt-3 flex flex-wrap items-center gap-3 text-xs text-[#94A3A0]">
                    <span className="flex items-center gap-1">
                      <Clock size={13} />
                      {doc.updatedAt}
                    </span>
                    <span className="flex items-center gap-1">
                      <FileSearch size={13} />
                      PDF Document
                    </span>
                  </div>

                  <div className="mt-5 flex items-center justify-between border-t border-[#E8EFEC] pt-4">
                    <span className="rounded-lg bg-[#F3F8F6] px-2.5 py-1 text-xs font-medium text-[#647875]">
                      Favorite
                    </span>

                    <Link
                      to={`/documents/${doc.id}`}
                      className="flex items-center gap-1.5 text-sm font-semibold text-[#0D9488] transition hover:text-[#0F766E]"
                    >
                      Open document
                      <ArrowUpRight size={16} />
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="rounded-2xl border border-dashed border-[#C9DAD5] bg-white px-5 py-16 text-center">
              <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-[#E6F5F2] text-[#0D9488]">
                {searchQuery ? <Search size={27} /> : <FolderHeart size={29} />}
              </div>

              <h3 className="mt-5 text-lg font-bold text-[#172B2A]">
                {searchQuery ? "No matching documents" : "No favorite documents"}
              </h3>

              <p className="mx-auto mt-2 max-w-sm text-sm text-[#94A3A0]">
                {searchQuery
                  ? "Try another search term."
                  : "Your favorite documents will appear here when you add them."}
              </p>

              <div className="mt-5 flex flex-wrap justify-center gap-3">
                {searchQuery && (
                  <button
                    onClick={() => setSearchQuery("")}
                    className="flex items-center gap-2 rounded-xl border border-[#DDE7E5] px-4 py-2.5 text-sm font-semibold text-[#647875] hover:bg-[#F3F8F6]"
                  >
                    <X size={16} />
                    Clear search
                  </button>
                )}

                <Link
                  to="/documents"
                  className="rounded-xl bg-[#0D9488] px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-[#0F766E]"
                >
                  Browse documents
                </Link>
              </div>
            </div>
          )}

          <div className="rounded-xl border border-[#DDE7E5] bg-white p-4 text-xs text-[#94A3A0]">
            <div className="flex items-center gap-2">
              <Star size={15} className="text-[#0D9488]" />
              Favorites are currently stored in temporary frontend state.
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
