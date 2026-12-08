
import { useState } from "react";
import { Link } from "react-router-dom";
import {
  Brain,
  Mail,
  Lock,
  Eye,
  EyeOff,
  ArrowRight,
  Sparkles,
} from "lucide-react";

export default function LoginPage() {
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(true);
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setLoading(true);

    setTimeout(() => {
      setLoading(false);
      alert("Authentication will be connected with Spring Boot.");
    }, 1000);
  };

  return (
    <div className="min-h-screen bg-[#F8FAF9] flex">
      {/* Left Side */}
      <div className="hidden lg:flex lg:w-1/2 bg-[#172B2A] p-12 xl:p-16 flex-col justify-between relative overflow-hidden">
        <div className="absolute w-96 h-96 bg-[#0D9488]/20 rounded-full blur-3xl -top-32 -right-20" />
        <div className="absolute w-96 h-96 bg-[#5EEAD4]/10 rounded-full blur-3xl -bottom-32 -left-20" />

        <Link to="/" className="relative flex items-center gap-3 w-fit">
          <div className="w-11 h-11 rounded-xl bg-[#0D9488] flex items-center justify-center">
            <Brain className="w-6 h-6 text-white" />
          </div>
          <span className="text-2xl font-bold text-white">
            Briefio<span className="text-[#5EEAD4]">.</span>
          </span>
        </Link>

        <div className="relative max-w-lg">
          <div className="w-14 h-14 rounded-2xl bg-[#0D9488]/20 flex items-center justify-center mb-8">
            <Sparkles className="w-7 h-7 text-[#5EEAD4]" />
          </div>

          <h1 className="text-4xl xl:text-5xl font-bold text-white leading-tight">
            Turn your documents into
            <span className="text-[#5EEAD4]"> knowledge.</span>
          </h1>

          <p className="text-[#B8C9C5] text-lg leading-8 mt-6">
            Understand, organize, and explore your documents
            with the power of artificial intelligence.
          </p>

          <div className="mt-10 flex items-center gap-3">
            <div className="flex -space-x-2">
              {["JD", "AM", "SK"].map((item) => (
                <div
                  key={item}
                  className="w-9 h-9 rounded-full border-2 border-[#172B2A] bg-[#D1FAE5] text-[#0F766E] flex items-center justify-center text-xs font-bold"
                >
                  {item}
                </div>
              ))}
            </div>
            <p className="text-sm text-[#B8C9C5]">
              Your smarter document workspace
            </p>
          </div>
        </div>

        <p className="relative text-sm text-[#94A3A0]">
          © 2026 Briefio AI. All rights reserved.
        </p>
      </div>

      {/* Right Side */}
      <div className="flex-1 flex items-center justify-center p-5 sm:p-8">
        <div className="w-full max-w-md">
          <Link
            to="/"
            className="lg:hidden flex items-center gap-2 mb-10 w-fit"
          >
            <div className="w-10 h-10 rounded-xl bg-[#172B2A] flex items-center justify-center">
              <Brain className="w-5 h-5 text-[#5EEAD4]" />
            </div>
            <span className="text-xl font-bold text-[#172B2A]">
              Briefio<span className="text-[#0D9488]">.</span>
            </span>
          </Link>

          <div className="mb-8">
            <p className="text-sm font-semibold text-[#0D9488] mb-3">
              WELCOME BACK
            </p>
            <h2 className="text-3xl font-bold text-[#172B2A]">
              Sign in to your account
            </h2>
            <p className="text-[#647875] mt-2">
              Enter your details to access your workspace.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label className="block text-sm font-semibold text-[#172B2A] mb-2">
                Email address
              </label>
              <div className="relative">
                <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-[#94A3A0]" />
                <input
                  type="email"
                  required
                  placeholder="you@example.com"
                  className="w-full h-12 pl-12 pr-4 rounded-xl border border-[#DDE7E5] bg-white outline-none focus:border-[#0D9488] focus:ring-4 focus:ring-[#0D9488]/10 transition"
                />
              </div>
            </div>

            <div>
              <div className="flex items-center justify-between mb-2">
                <label className="text-sm font-semibold text-[#172B2A]">
                  Password
                </label>
                <Link
                  to="/forgot-password"
                  className="text-sm font-semibold text-[#0D9488] hover:text-[#0F766E]"
                >
                  Forgot password?
                </Link>
              </div>

              <div className="relative">
                <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-[#94A3A0]" />
                <input
                  type={showPassword ? "text" : "password"}
                  required
                  placeholder="Enter your password"
                  className="w-full h-12 pl-12 pr-12 rounded-xl border border-[#DDE7E5] bg-white outline-none focus:border-[#0D9488] focus:ring-4 focus:ring-[#0D9488]/10 transition"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-[#94A3A0] hover:text-[#172B2A]"
                  aria-label={showPassword ? "Hide password" : "Show password"}
                >
                  {showPassword ? (
                    <EyeOff className="w-5 h-5" />
                  ) : (
                    <Eye className="w-5 h-5" />
                  )}
                </button>
              </div>
            </div>

            <label className="flex items-center gap-2.5 cursor-pointer w-fit">
              <input
                type="checkbox"
                checked={rememberMe}
                onChange={(e) => setRememberMe(e.target.checked)}
                className="w-4 h-4 accent-[#0D9488]"
              />
              <span className="text-sm text-[#647875]">
                Remember me
              </span>
            </label>

            <button
              type="submit"
              disabled={loading}
              className="w-full h-12 rounded-xl bg-[#0D9488] hover:bg-[#0F766E] disabled:opacity-70 text-white font-semibold flex items-center justify-center gap-2 transition shadow-lg shadow-[#0D9488]/15"
            >
              {loading ? "Signing in..." : "Sign in"}
              {!loading && <ArrowRight className="w-4 h-4" />}
            </button>
          </form>

          <p className="text-center text-sm text-[#647875] mt-8">
            Don't have an account?{" "}
            <Link
              to="/register"
              className="font-semibold text-[#0D9488] hover:text-[#0F766E]"
            >
              Create account
            </Link>
          </p>

          <p className="text-center text-xs text-[#94A3A0] mt-10">
            Secure access to your document workspace.
          </p>
        </div>
      </div>
    </div>
  );
}
