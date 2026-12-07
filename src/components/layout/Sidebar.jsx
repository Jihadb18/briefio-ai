
import {
  LayoutDashboard,
  Files,
  Sparkles,
  Settings,
  HelpCircle,
  LogOut,
  Brain,
} from "lucide-react";

const menuItems = [
  { label: "Dashboard", icon: LayoutDashboard, active: true },
  { label: "My Documents", icon: Files },
  { label: "AI Assistant", icon: Sparkles },
];

export default function Sidebar() {
  return (
    <aside className="fixed left-0 top-0 z-40 flex h-screen w-64 flex-col border-r border-slate-200 bg-white px-5 py-6">
      {/* Logo */}
      <div className="mb-10 flex items-center gap-3 px-2">
        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-600 text-white">
          <Brain size={23} />
        </div>

        <div>
          <h1 className="text-xl font-bold tracking-tight text-slate-900">
            Briefio<span className="text-indigo-600">.</span>
          </h1>
          <p className="text-xs text-slate-500">AI Document Intelligence</p>
        </div>
      </div>

      {/* Navigation */}
      <p className="mb-4 px-3 text-xs font-semibold uppercase tracking-wider text-slate-400">
        Workspace
      </p>

      <nav className="space-y-2">
        {menuItems.map((item) => {
          const Icon = item.icon;

          return (
            <button
              key={item.label}
              className={`flex w-full items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium transition ${
                item.active
                  ? "bg-indigo-50 text-indigo-600"
                  : "text-slate-500 hover:bg-slate-50 hover:text-slate-900"
              }`}
            >
              <Icon size={19} />
              {item.label}
            </button>
          );
        })}
      </nav>

      {/* Bottom */}
      <div className="mt-auto space-y-2">
        <button className="flex w-full items-center gap-3 rounded-xl px-4 py-3 text-sm text-slate-500 hover:bg-slate-50">
          <HelpCircle size={19} />
          Help Center
        </button>

        <button className="flex w-full items-center gap-3 rounded-xl px-4 py-3 text-sm text-slate-500 hover:bg-slate-50">
          <Settings size={19} />
          Settings
        </button>

        <div className="mt-4 border-t border-slate-200 pt-4">
          <div className="flex items-center gap-3 rounded-xl p-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-indigo-100 font-semibold text-indigo-600">
              JB
            </div>

            <div>
              <p className="text-sm font-semibold text-slate-800">
                Jihad Belarbi
              </p>
              <p className="text-xs text-slate-500">Free Plan</p>
            </div>

            <LogOut size={17} className="ml-auto text-slate-400" />
          </div>
        </div>
      </div>
    </aside>
  );
}
