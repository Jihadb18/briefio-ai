
import { Search, Bell, Plus } from "lucide-react";

export default function Navbar() {
  return (
    <header className="flex h-20 items-center justify-between border-b border-slate-200 bg-white px-8">
      <div>
        <p className="text-sm text-slate-500">Workspace / Dashboard</p>
        <h2 className="text-lg font-semibold text-slate-900">
          Overview
        </h2>
      </div>

      <div className="flex items-center gap-4">
        <div className="hidden items-center gap-2 rounded-xl border border-slate-200 px-4 py-2.5 md:flex">
          <Search size={17} className="text-slate-400" />

          <input
            type="text"
            placeholder="Search documents..."
            className="w-48 bg-transparent text-sm outline-none placeholder:text-slate-400"
          />
        </div>

        <button className="relative rounded-xl border border-slate-200 p-2.5 text-slate-500 hover:bg-slate-50">
          <Bell size={19} />

          <span className="absolute right-2 top-2 h-2 w-2 rounded-full bg-indigo-600" />
        </button>

        <button className="flex items-center gap-2 rounded-xl bg-indigo-600 px-4 py-2.5 text-sm font-medium text-white transition hover:bg-indigo-700">
          <Plus size={18} />
          <span className="hidden sm:inline">Upload Document</span>
        </button>
      </div>
    </header>
  );
}
