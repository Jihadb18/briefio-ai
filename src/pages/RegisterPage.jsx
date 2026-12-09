
import { useState } from "react";
import { Link } from "react-router-dom";
import {
  Brain,
  User,
  Mail,
  Lock,
  Eye,
  EyeOff,
  ArrowRight,
} from "lucide-react";

export default function RegisterPage() {
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [acceptedTerms, setAcceptedTerms] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    setError("");

    const formData = new FormData(e.currentTarget);
    const password = formData.get("password");
    const confirmPassword = formData.get("confirmPassword");

    if (password !== confirmPassword) {
      setError("Passwords do not match.");
      return;
    }

    if (!acceptedTerms) {
      setError("Please accept the Terms and Conditions.");
      return;
    }

    setLoading(true);

    setTimeout(() => {
      setLoading(false);
      alert("Registration will be connected with Spring Boot.");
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
            Your documents.
            <br />
            Your <span className="text-[#5EEAD4]">knowledge.</span>
          </h1>

          <p className="mt-6 max-w-md text-base leading-8 text-[#B8C9C5]">
            Create your workspace and discover a smarter way
            to understand, organize, and explore your documents.
          </p>

        </div>

        {/* Footer */}
        <p className="text-xs text-[#94A3A0]">
          © 2026 Briefio AI. All rights reserved.
        </p>

      </section>

      {/* RIGHT SIDE */}
      <section className="flex min-h-screen flex-col justify-center bg-white px-6 py-10 sm:px-12 lg:px-14 xl:px-20">

        <div className="mx-auto w-full max-w-[420px]">

          {/* Mobile Logo */}
          <Link
            to="/"
            className="mb-9 flex w-fit items-center gap-2.5 lg:hidden"
          >
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#172B2A]">
              <Brain className="h-5 w-5 text-[#5EEAD4]" />
            </div>

            <span className="text-xl font-bold text-[#172B2A]">
              Briefio<span className="text-[#0D9488]">.</span>
            </span>
          </Link>

          {/* Heading */}
          <div className="mb-7">
            <p className="mb-3 text-sm font-semibold tracking-wide text-[#0D9488]">
              GET STARTED
            </p>

            <h2 className="text-3xl font-bold tracking-tight text-[#172B2A] sm:text-[34px]">
              Create your account
            </h2>

            <p className="mt-3 text-sm leading-6 text-[#647875]">
              Join Briefio and make your document workflow smarter.
            </p>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-4">

            {/* Full Name */}
            <div>
              <label
                htmlFor="fullName"
                className="mb-2 block text-sm font-semibold text-[#172B2A]"
              >
                Full name
              </label>

              <div className="relative">
                <User className="absolute left-4 top-1/2 h-[18px] w-[18px] -translate-y-1/2 text-[#94A3A0]" />

                <input
                  id="fullName"
                  name="fullName"
                  type="text"
                  autoComplete="name"
                  required
                  minLength={2}
                  placeholder="John Doe"
                  className="h-[50px] w-full rounded-lg border border-[#DDE7E5] bg-white pl-11 pr-4 text-sm text-[#172B2A] outline-none transition placeholder:text-[#A0AEAA] hover:border-[#B8C9C5] focus:border-[#0D9488] focus:ring-4 focus:ring-[#0D9488]/10"
                />
              </div>
            </div>

            {/* Email */}
            <div>
              <label
                htmlFor="email"
                className="mb-2 block text-sm font-semibold text-[#172B2A]"
              >
                Email address
              </label>

              <div className="relative">
                <Mail className="absolute left-4 top-1/2 h-[18px] w-[18px] -translate-y-1/2 text-[#94A3A0]" />

                <input
                  id="email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  required
                  placeholder="you@example.com"
                  className="h-[50px] w-full rounded-lg border border-[#DDE7E5] bg-white pl-11 pr-4 text-sm text-[#172B2A] outline-none transition placeholder:text-[#A0AEAA] hover:border-[#B8C9C5] focus:border-[#0D9488] focus:ring-4 focus:ring-[#0D9488]/10"
                />
              </div>
            </div>

            {/* Password */}
            <div>
              <label
                htmlFor="password"
                className="mb-2 block text-sm font-semibold text-[#172B2A]"
              >
                Password
              </label>

              <div className="relative">
                <Lock className="absolute left-4 top-1/2 h-[18px] w-[18px] -translate-y-1/2 text-[#94A3A0]" />

                <input
                  id="password"
                  name="password"
                  type={showPassword ? "text" : "password"}
                  autoComplete="new-password"
                  required
                  minLength={8}
                  placeholder="At least 8 characters"
                  className="h-[50px] w-full rounded-lg border border-[#DDE7E5] bg-white pl-11 pr-12 text-sm text-[#172B2A] outline-none transition placeholder:text-[#A0AEAA] hover:border-[#B8C9C5] focus:border-[#0D9488] focus:ring-4 focus:ring-[#0D9488]/10"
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

            {/* Confirm Password */}
            <div>
              <label
                htmlFor="confirmPassword"
                className="mb-2 block text-sm font-semibold text-[#172B2A]"
              >
                Confirm password
              </label>

              <div className="relative">
                <Lock className="absolute left-4 top-1/2 h-[18px] w-[18px] -translate-y-1/2 text-[#94A3A0]" />

                <input
                  id="confirmPassword"
                  name="confirmPassword"
                  type={showConfirmPassword ? "text" : "password"}
                  autoComplete="new-password"
                  required
                  minLength={8}
                  placeholder="Re-enter your password"
                  className="h-[50px] w-full rounded-lg border border-[#DDE7E5] bg-white pl-11 pr-12 text-sm text-[#172B2A] outline-none transition placeholder:text-[#A0AEAA] hover:border-[#B8C9C5] focus:border-[#0D9488] focus:ring-4 focus:ring-[#0D9488]/10"
                />

                <button
                  type="button"
                  onClick={() =>
                    setShowConfirmPassword((prev) => !prev)
                  }
                  aria-label={
                    showConfirmPassword ? "Hide password" : "Show password"
                  }
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-[#94A3A0] transition hover:text-[#172B2A]"
                >
                  {showConfirmPassword ? (
                    <EyeOff className="h-[18px] w-[18px]" />
                  ) : (
                    <Eye className="h-[18px] w-[18px]" />
                  )}
                </button>
              </div>
            </div>

            {/* Terms */}
            <label className="flex cursor-pointer items-start gap-2.5 pt-1">
              <input
                type="checkbox"
                checked={acceptedTerms}
                onChange={(e) => setAcceptedTerms(e.target.checked)}
                className="mt-0.5 h-4 w-4 shrink-0 accent-[#0D9488]"
              />

              <span className="text-sm leading-5 text-[#647875]">
                I agree to the Terms of Service and Privacy Policy.
              </span>
            </label>

            {/* Error */}
            {error && (
              <div
                role="alert"
                className="rounded-lg border border-red-100 bg-red-50 px-4 py-3 text-sm text-red-600"
              >
                {error}
              </div>
            )}

            {/* Submit */}
            <button
              type="submit"
              disabled={loading}
              className="group flex h-[50px] w-full items-center justify-center gap-2 rounded-lg bg-[#0D9488] text-sm font-semibold text-white transition hover:bg-[#0F766E] disabled:cursor-not-allowed disabled:opacity-70"
            >
              {loading ? (
                "Creating account..."
              ) : (
                <>
                  Create account
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </>
              )}
            </button>

          </form>

          {/* Login Link */}
          <p className="mt-7 text-center text-sm text-[#647875]">
            Already have an account?{" "}
            <Link
              to="/login"
              className="font-semibold text-[#0D9488] transition hover:text-[#0F766E]"
            >
              Sign in
            </Link>
          </p>

          {/* Footer */}
          <p className="mt-9 text-center text-xs text-[#94A3A0]">
            Your workspace, your knowledge, all in one place.
          </p>

        </div>

      </section>
    </div>
  );
}
