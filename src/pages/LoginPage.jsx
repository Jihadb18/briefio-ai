
import { useState } from "react";
import { Link } from "react-router-dom";
import {
  Brain,
  Mail,
  Lock,
  Eye,
  EyeOff,
  ArrowRight,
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
    <div className="min-h-screen bg-white lg:grid lg:grid-cols-2">

      {/* LEFT SIDE */}
      <section className="relative hidden min-h-screen flex-col justify-between overflow-hidden bg-[#172B2A] p-12 lg:flex xl:p-16">

        {/* Logo */}
        <Link to="/" className="flex w-fit items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#0D9488]">
            <Brain className="h-6 w-6 text-white" />
          </div>

          <span className="text-2xl font-bold tracking-tight text-white">
            Briefio<span className="text-[#5EEAD4]">.</span>
          </span>
        </Link>

        {/* Main Content */}
        <div className="relative z-10 max-w-lg">

          <div className="mb-6 h-1 w-12 rounded-full bg-[#5EEAD4]" />

          <h1 className="text-4xl font-bold leading-[1.2] tracking-tight text-white xl:text-5xl">
            Turn your documents into{" "}
            <span className="text-[#5EEAD4]">knowledge.</span>
          </h1>

          <p className="mt-6 max-w-md text-base leading-8 text-[#B8C9C5]">
            Understand more. Work smarter.
            Explore your documents with the power of artificial intelligence.
          </p>

        </div>

        {/* Footer */}
        <p className="text-xs text-[#94A3A0]">
          © 2026 Briefio AI. All rights reserved.
        </p>

      </section>

      {/* RIGHT SIDE */}
      <section className="flex min-h-screen flex-col justify-center bg-white px-6 py-10 sm:px-12 lg:px-14 xl:px-24">

        <div className="mx-auto w-full max-w-[400px]">

          {/* Mobile Logo */}
          <Link
            to="/"
            className="mb-14 flex w-fit items-center gap-2.5 lg:hidden"
          >
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#172B2A]">
              <Brain className="h-5 w-5 text-[#5EEAD4]" />
            </div>

            <span className="text-xl font-bold text-[#172B2A]">
              Briefio<span className="text-[#0D9488]">.</span>
            </span>
          </Link>

          {/* Heading */}
          <div className="mb-9">
            <p className="mb-3 text-sm font-semibold tracking-wide text-[#0D9488]">
              WELCOME BACK
            </p>

            <h2 className="text-3xl font-bold tracking-tight text-[#172B2A] sm:text-[34px]">
              Sign in to your account
            </h2>

            <p className="mt-3 text-sm leading-6 text-[#647875]">
              Enter your details to access your workspace.
            </p>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-6">

            {/* Email */}
            <div>
              <label
                htmlFor="email"
                className="mb-2.5 block text-sm font-semibold text-[#172B2A]"
              >
                Email address
              </label>

              <div className="relative">
                <Mail className="absolute left-4 top-1/2 h-[18px] w-[18px] -translate-y-1/2 text-[#94A3A0]" />

                <input
                  id="email"
                  type="email"
                  name="email"
                  autoComplete="email"
                  required
                  placeholder="you@example.com"
                  className="h-[52px] w-full rounded-lg border border-[#DDE7E5] bg-white pl-11 pr-4 text-sm text-[#172B2A] outline-none transition placeholder:text-[#A0AEAA] hover:border-[#B8C9C5] focus:border-[#0D9488] focus:ring-4 focus:ring-[#0D9488]/10"
                />
              </div>
            </div>

            {/* Password */}
            <div>
              <div className="mb-2.5 flex items-center justify-between gap-3">
                <label
                  htmlFor="password"
                  className="text-sm font-semibold text-[#172B2A]"
                >
                  Password
                </label>

                <Link
                  to="/forgot-password"
                  className="text-sm font-medium text-[#0D9488] transition hover:text-[#0F766E]"
                >
                  Forgot password?
                </Link>
              </div>

              <div className="relative">
                <Lock className="absolute left-4 top-1/2 h-[18px] w-[18px] -translate-y-1/2 text-[#94A3A0]" />

                <input
                  id="password"
                  type={showPassword ? "text" : "password"}
                  name="password"
                  autoComplete="current-password"
                  required
                  placeholder="Enter your password"
                  className="h-[52px] w-full rounded-lg border border-[#DDE7E5] bg-white pl-11 pr-12 text-sm text-[#172B2A] outline-none transition placeholder:text-[#A0AEAA] hover:border-[#B8C9C5] focus:border-[#0D9488] focus:ring-4 focus:ring-[#0D9488]/10"
                />

                <button
                  type="button"
                  onClick={() => setShowPassword((prev) => !prev)}
                  aria-label={showPassword ? "Hide password" : "Show password"}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-[#94A3A0] transition hover:text-[#172B2A]"
                >
                  {showPassword ? (
                    <EyeOff className="h-[18px] w-[18px]" />
                  ) : (
                    <Eye className="h-[18px] w-[18px]" />
                  )}
                </button>
              </div>
            </div>

            {/* Remember Me */}
            <label className="flex w-fit cursor-pointer items-center gap-2.5">
              <input
                type="checkbox"
                checked={rememberMe}
                onChange={(e) => setRememberMe(e.target.checked)}
                className="h-4 w-4 accent-[#0D9488]"
              />

              <span className="text-sm text-[#647875]">
                Remember me
              </span>
            </label>

            {/* Submit */}
            <button
              type="submit"
              disabled={loading}
              className="group flex h-[52px] w-full items-center justify-center gap-2 rounded-lg bg-[#0D9488] text-sm font-semibold text-white transition hover:bg-[#0F766E] disabled:cursor-not-allowed disabled:opacity-70"
            >
              {loading ? (
                "Signing in..."
              ) : (
                <>
                  Sign in
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </>
              )}
            </button>

          </form>

          {/* Register */}
          <p className="mt-8 text-center text-sm text-[#647875]">
            Don't have an account?{" "}
            <Link
              to="/register"
              className="font-semibold text-[#0D9488] transition hover:text-[#0F766E]"
            >
              Create account
            </Link>
          </p>

          {/* Footer */}
          <p className="mt-12 text-center text-xs text-[#94A3A0]">
            Secure access to your document workspace.
          </p>

        </div>

      </section>
    </div>
  );
}
