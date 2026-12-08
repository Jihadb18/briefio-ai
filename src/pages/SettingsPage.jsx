
import { useState } from "react";
import {
  User,
  Bell,
  Palette,
  Shield,
  Camera,
  Save,
  Moon,
  Sun,
  Mail,
  Lock,
  Trash2,
  Check,
} from "lucide-react";

import Sidebar from "../components/layout/Sidebar";
import Navbar from "../components/layout/Navbar";

export default function SettingsPage() {
  const [activeSection, setActiveSection] = useState("profile");
  const [darkMode, setDarkMode] = useState(false);
  const [emailNotifications, setEmailNotifications] = useState(true);
  const [processingNotifications, setProcessingNotifications] = useState(true);
  const [language, setLanguage] = useState("English");
  const [saved, setSaved] = useState(false);

  const [profile, setProfile] = useState({
    name: "Jihad Belarbi",
    email: "jihad@example.com",
    bio: "Software developer and technology enthusiast.",
  });

  const sections = [
    { id: "profile", label: "Profile", icon: User },
    { id: "account", label: "Account", icon: Shield },
    { id: "appearance", label: "Appearance", icon: Palette },
    { id: "notifications", label: "Notifications", icon: Bell },
  ];

  const updateProfile = (field, value) => {
    setProfile((prev) => ({ ...prev, [field]: value }));
    setSaved(false);
  };

  const handleSave = () => {
    setSaved(true);
  };

  const Toggle = ({ enabled, onChange }) => (
    <button
      type="button"
      role="switch"
      aria-checked={enabled}
      onClick={() => onChange(!enabled)}
      className={`relative h-6 w-11 shrink-0 rounded-full transition ${
        enabled ? "bg-[#0D9488]" : "bg-[#CBD5D1]"
      }`}
    >
      <span
        className={`absolute top-1 h-4 w-4 rounded-full bg-white shadow transition-all ${
          enabled ? "left-6" : "left-1"
        }`}
      />
    </button>
  );

  const SectionHeader = ({ title, description }) => (
    <div className="border-b border-[#EAF0EE] px-4 py-5 sm:p-6">
      <h2 className="text-base font-semibold text-[#172B2A] sm:text-lg">
        {title}
      </h2>
      <p className="mt-1 text-xs leading-5 text-[#647875] sm:text-sm">
        {description}
      </p>
    </div>
  );

  const InputField = ({ label, value, onChange, type = "text" }) => (
    <div className="min-w-0">
      <label className="mb-2 block text-sm font-medium text-[#344C49]">
        {label}
      </label>
      <input
        type={type}
        value={value}
        onChange={onChange}
        className="w-full min-w-0 rounded-xl border border-[#DDE7E5] bg-white px-3 py-3 text-sm text-[#172B2A] outline-none transition placeholder:text-[#94A3A0] focus:border-[#0D9488] focus:ring-2 focus:ring-[#CCFBF1] sm:px-4"
      />
    </div>
  );

  return (
    <div className="min-h-screen bg-[#F8FAF9]">
      <Sidebar />

      <main className="min-h-screen min-w-0 md:ml-64">
        <Navbar />

        <div className="mx-auto w-full max-w-6xl space-y-6 overflow-hidden px-4 py-5 sm:space-y-8 sm:px-6 sm:py-8 lg:px-8">
          {/* Page Header */}
          <div>
            <div className="mb-2 flex items-center gap-2">
              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#CCFBF1] text-[#0D766E]">
                <Shield size={19} />
              </div>
              <span className="text-sm font-semibold text-[#0D766E]">
                Preferences
              </span>
            </div>

            <h1 className="text-2xl font-bold tracking-tight text-[#172B2A] sm:text-3xl">
              Settings
            </h1>

            <p className="mt-1 text-sm leading-6 text-[#647875]">
              Manage your account and application preferences.
            </p>
          </div>

          <div className="grid min-w-0 gap-4 lg:grid-cols-[220px_minmax(0,1fr)] lg:gap-6 xl:grid-cols-[240px_minmax(0,1fr)]">
            {/* Settings Navigation */}
            <aside className="h-fit min-w-0 rounded-2xl border border-[#DDE7E5] bg-white p-2 sm:p-3">
              <p className="hidden px-3 py-3 text-xs font-semibold uppercase tracking-wider text-[#94A3A0] sm:block">
                Preferences
              </p>

              <nav className="grid grid-cols-2 gap-1 lg:grid-cols-1">
                {sections.map((section) => {
                  const Icon = section.icon;
                  const isActive = activeSection === section.id;

                  return (
                    <button
                      key={section.id}
                      type="button"
                      onClick={() => setActiveSection(section.id)}
                      className={`flex min-w-0 items-center gap-2 rounded-xl px-2.5 py-3 text-left text-xs font-medium transition sm:gap-3 sm:px-3 sm:text-sm ${
                        isActive
                          ? "bg-[#E6F5F2] text-[#0D766E]"
                          : "text-[#647875] hover:bg-[#F3F8F6] hover:text-[#172B2A]"
                      }`}
                    >
                      <Icon size={17} className="shrink-0 sm:h-[18px] sm:w-[18px]" />
                      <span className="min-w-0 truncate">{section.label}</span>
                      {isActive && (
                        <span className="ml-auto hidden h-1.5 w-1.5 shrink-0 rounded-full bg-[#0D9488] sm:block" />
                      )}
                    </button>
                  );
                })}
              </nav>
            </aside>

            {/* Settings Content */}
            <section className="min-w-0 overflow-hidden rounded-2xl border border-[#DDE7E5] bg-white shadow-sm">
              {/* PROFILE */}
              {activeSection === "profile" && (
                <>
                  <SectionHeader
                    title="Profile Information"
                    description="Update your personal information and public profile."
                  />

                  <div className="space-y-6 p-4 sm:p-6">
                    <div className="flex flex-wrap items-center gap-4 sm:gap-5">
                      <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-full bg-[#CCFBF1] text-xl font-bold text-[#0D766E] sm:h-20 sm:w-20 sm:text-2xl">
                        {profile.name
                          .split(" ")
                          .map((part) => part[0])
                          .join("")
                          .slice(0, 2)
                          .toUpperCase()}
                      </div>

                      <div className="min-w-0">
                        <button
                          disabled
                          className="flex items-center gap-2 rounded-lg border border-[#DDE7E5] px-3 py-2 text-sm font-medium text-[#647875] opacity-60"
                        >
                          <Camera size={16} />
                          Change avatar
                        </button>

                        <p className="mt-2 text-xs leading-5 text-[#94A3A0]">
                          Avatar upload will be available soon.
                        </p>
                      </div>
                    </div>

                    <div className="grid min-w-0 gap-5 md:grid-cols-2">
                      <InputField
                        label="Full name"
                        value={profile.name}
                        onChange={(e) => updateProfile("name", e.target.value)}
                      />

                      <InputField
                        label="Email address"
                        type="email"
                        value={profile.email}
                        onChange={(e) => updateProfile("email", e.target.value)}
                      />
                    </div>

                    <div>
                      <label className="mb-2 block text-sm font-medium text-[#344C49]">
                        Bio
                      </label>

                      <textarea
                        rows={3}
                        value={profile.bio}
                        onChange={(e) => updateProfile("bio", e.target.value)}
                        className="w-full resize-none rounded-xl border border-[#DDE7E5] px-3 py-3 text-sm text-[#172B2A] outline-none transition focus:border-[#0D9488] focus:ring-2 focus:ring-[#CCFBF1] sm:px-4"
                      />
                    </div>

                    <div className="flex flex-col gap-3 border-t border-[#EAF0EE] pt-5 sm:flex-row sm:flex-wrap sm:items-center sm:justify-between">
                      <p className="text-xs leading-5 text-[#94A3A0]">
                        {saved
                          ? "Changes saved in this demo session."
                          : "Your changes are not saved to a server yet."}
                      </p>

                      <button
                        type="button"
                        onClick={handleSave}
                        className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#0D9488] px-5 py-3 text-sm font-medium text-white transition hover:bg-[#0F766E] sm:w-auto sm:py-2.5"
                      >
                        {saved ? <Check size={17} /> : <Save size={17} />}
                        {saved ? "Saved" : "Save Changes"}
                      </button>
                    </div>
                  </div>
                </>
              )}

              {/* ACCOUNT */}
              {activeSection === "account" && (
                <>
                  <SectionHeader
                    title="Account Settings"
                    description="Manage your account security and subscription."
                  />

                  <div className="space-y-4 p-4 sm:space-y-5 sm:p-6">
                    <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-[#DDE7E5] p-3 sm:p-4">
                      <div className="flex min-w-0 items-center gap-3">
                        <div className="shrink-0 rounded-xl bg-[#E6F5F2] p-2.5 text-[#0D766E] sm:p-3">
                          <Mail size={19} />
                        </div>

                        <div className="min-w-0">
                          <p className="text-sm font-semibold text-[#172B2A]">
                            Email address
                          </p>
                          <p className="break-all text-xs text-[#647875]">
                            {profile.email}
                          </p>
                        </div>
                      </div>

                      <span className="shrink-0 rounded-full bg-[#E6F5F2] px-3 py-1 text-xs font-medium text-[#0D766E]">
                        Demo
                      </span>
                    </div>

                    <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-[#DDE7E5] p-3 sm:p-4">
                      <div className="flex min-w-0 items-center gap-3">
                        <div className="shrink-0 rounded-xl bg-[#F3F8F6] p-2.5 text-[#647875] sm:p-3">
                          <Lock size={19} />
                        </div>

                        <div className="min-w-0">
                          <p className="text-sm font-semibold text-[#172B2A]">
                            Password
                          </p>
                          <p className="text-xs text-[#647875]">
                            Manage your account password
                          </p>
                        </div>
                      </div>

                      <button
                        disabled
                        className="shrink-0 cursor-not-allowed text-sm font-medium text-[#0D9488] opacity-50"
                      >
                        Change
                      </button>
                    </div>

                    <div className="rounded-xl border border-[#DDE7E5] p-4 sm:p-5">
                      <div className="flex flex-wrap items-center justify-between gap-3">
                        <div>
                          <p className="text-sm font-semibold text-[#172B2A]">
                            Current Plan
                          </p>
                          <p className="mt-1 text-xs text-[#647875]">
                            Your current subscription
                          </p>
                        </div>

                        <span className="rounded-full bg-[#E6F5F2] px-3 py-1 text-xs font-semibold text-[#0D766E]">
                          Free Plan
                        </span>
                      </div>

                      <button
                        disabled
                        className="mt-4 w-full cursor-not-allowed rounded-xl border border-[#B8DDD5] px-4 py-2.5 text-sm font-medium text-[#0D766E] opacity-50 sm:w-auto"
                      >
                        Upgrade Plan
                      </button>
                    </div>

                    <div className="rounded-xl border border-red-100 bg-red-50/40 p-4 sm:p-5">
                      <div className="flex items-start gap-3">
                        <Trash2 size={19} className="mt-0.5 shrink-0 text-red-500" />
                        <div className="min-w-0">
                          <p className="text-sm font-semibold text-red-600">
                            Delete Account
                          </p>
                          <p className="mt-1 text-xs leading-5 text-[#647875]">
                            Permanently remove your account and data.
                          </p>
                        </div>
                      </div>

                      <button
                        disabled
                        className="mt-4 w-full cursor-not-allowed rounded-lg border border-red-200 px-4 py-2.5 text-sm font-medium text-red-600 opacity-50 sm:w-auto"
                      >
                        Delete Account
                      </button>
                    </div>
                  </div>
                </>
              )}

              {/* APPEARANCE */}
              {activeSection === "appearance" && (
                <>
                  <SectionHeader
                    title="Appearance"
                    description="Customize how Briefio looks on your device."
                  />

                  <div className="space-y-6 p-4 sm:p-6">
                    <div>
                      <p className="mb-4 text-sm font-semibold text-[#172B2A]">
                        Theme
                      </p>

                      <div className="grid gap-3 sm:grid-cols-2 sm:gap-4">
                        <button
                          type="button"
                          onClick={() => setDarkMode(false)}
                          className={`min-w-0 rounded-xl border-2 p-3 text-left transition sm:p-4 ${
                            !darkMode
                              ? "border-[#0D9488] bg-[#F3F8F6]"
                              : "border-[#DDE7E5] hover:border-[#B8CCC7]"
                          }`}
                        >
                          <div className="mb-3 flex h-20 items-center justify-center rounded-lg border border-[#DDE7E5] bg-white sm:h-24">
                            <Sun size={28} className="text-amber-500" />
                          </div>

                          <div className="flex items-center justify-between gap-2">
                            <p className="text-sm font-semibold text-[#172B2A]">
                              Light Mode
                            </p>
                            {!darkMode && (
                              <Check size={17} className="shrink-0 text-[#0D9488]" />
                            )}
                          </div>

                          <p className="mt-1 text-xs leading-5 text-[#647875]">
                            Clean and bright interface
                          </p>
                        </button>

                        <button
                          type="button"
                          onClick={() => setDarkMode(true)}
                          className={`min-w-0 rounded-xl border-2 p-3 text-left transition sm:p-4 ${
                            darkMode
                              ? "border-[#0D9488] bg-[#F3F8F6]"
                              : "border-[#DDE7E5] hover:border-[#B8CCC7]"
                          }`}
                        >
                          <div className="mb-3 flex h-20 items-center justify-center rounded-lg border border-[#344C49] bg-[#172B2A] sm:h-24">
                            <Moon size={28} className="text-[#5EEAD4]" />
                          </div>

                          <div className="flex items-center justify-between gap-2">
                            <p className="text-sm font-semibold text-[#172B2A]">
                              Dark Mode
                            </p>
                            {darkMode && (
                              <Check size={17} className="shrink-0 text-[#0D9488]" />
                            )}
                          </div>

                          <p className="mt-1 text-xs leading-5 text-[#647875]">
                            Comfortable in low light
                          </p>
                        </button>
                      </div>

                      <p className="mt-3 text-xs leading-5 text-[#94A3A0]">
                        Theme selection is a frontend preview for now.
                      </p>
                    </div>

                    <div className="border-t border-[#EAF0EE] pt-5">
                      <label className="mb-2 block text-sm font-semibold text-[#172B2A]">
                        Language
                      </label>

                      <select
                        value={language}
                        onChange={(e) => setLanguage(e.target.value)}
                        className="w-full rounded-xl border border-[#DDE7E5] bg-white px-4 py-3 text-sm text-[#172B2A] outline-none transition focus:border-[#0D9488] focus:ring-2 focus:ring-[#CCFBF1] sm:max-w-sm"
                      >
                        <option>English</option>
                        <option>French</option>
                        <option>Arabic</option>
                      </select>

                      <p className="mt-2 text-xs text-[#94A3A0]">
                        Language selection is not connected yet.
                      </p>
                    </div>
                  </div>
                </>
              )}

              {/* NOTIFICATIONS */}
              {activeSection === "notifications" && (
                <>
                  <SectionHeader
                    title="Notification Preferences"
                    description="Choose which notifications you want to receive."
                  />

                  <div className="divide-y divide-[#EAF0EE] px-4 sm:px-6">
                    <div className="flex items-center justify-between gap-4 py-5 sm:py-6">
                      <div className="min-w-0">
                        <p className="text-sm font-semibold text-[#172B2A]">
                          Email Notifications
                        </p>
                        <p className="mt-1 text-xs leading-5 text-[#647875]">
                          Receive important updates by email.
                        </p>
                      </div>

                      <Toggle
                        enabled={emailNotifications}
                        onChange={setEmailNotifications}
                      />
                    </div>

                    <div className="flex items-center justify-between gap-4 py-5 sm:py-6">
                      <div className="min-w-0">
                        <p className="text-sm font-semibold text-[#172B2A]">
                          Document Processing
                        </p>
                        <p className="mt-1 text-xs leading-5 text-[#647875]">
                          Get notified when document processing is complete.
                        </p>
                      </div>

                      <Toggle
                        enabled={processingNotifications}
                        onChange={setProcessingNotifications}
                      />
                    </div>
                  </div>
                </>
              )}
            </section>
          </div>

          <p className="pb-2 text-center text-xs text-[#94A3A0]">
            Briefio AI · Turn documents into knowledge.
          </p>
        </div>
      </main>
    </div>
  );
}
