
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
  Sparkles,
  Check,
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
            Your documents.
            <span className="text-[#5EEAD4]"> Your knowledge.</span>
          </h1>

          <p className="text-[#B8C9C5] text-lg leading-8 mt-6">
            Create your free workspace and discover a smarter
            way to understand and manage your documents.
          </p>

          <div className="mt-10 space-y-4">
            {[
              "Analyze documents with AI",
              "Get instant summaries and insights",
              "Chat with your documents",
            ].map((feature) => (
              <div key={feature} className="flex items-center gap-3">
                <div className="w-6 h-6 rounded-full bg-[#0D9488]/20 flex items-center justify-center">
                  <Check className="w-4 h-4 text-[#5EEAD4]" />
                </div>
                <span className="text-[#D5E4E0] text-sm">{feature}</span>
              </div>
            ))}
          </div>
        </div>

        <p className="relative text-sm text-[#94A3A0]">
          © 2026 Briefio AI. All rights reserved.
        </p>
      </div>

      {/* Right Side */}
      <div className="flex-1 flex items-center justify-center p-5 sm:p-8">
        <div className="w-full max-w-md py-6">
          <Link
            to="/"
            className="lg:hidden flex items-center gap-2 mb-8 w-fit"
          >
            <div className="w-10 h-10 rounded-xl bg-[#172B2A] flex items-center justify-center">
              <Brain className="w-5 h-5 text-[#5EEAD4]" />
            </div>
            <span className="text-xl font-bold text-[#172B2A]">
              Briefio<span className="text-[#0D9488]">.</span>
            </span>
          </Link>

          <div className="mb-7">
            <p className="text-sm font-semibold text-[#0D9488] mb-3">
              GET STARTED
            </p>
            <h2 className="text-3xl font-bold text-[#172B2A]">
              Create your account
            </h2>
            <p className="text-[#647875] mt-2">
              Start your smarter document workflow today.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            {/* Full Name */}
            <div>
              <label className="block text-sm font-semibold text-[#172B2A] mb-2">
                Full name
              </label>
              <div className="relative">
                <User className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-[#94A3A0]" />
                <input
                  name="fullName"
                  type="text"
                  required
                  minLength={2}
                  placeholder="John Doe"
                  className="w-full h-12 pl-12 pr-4 rounded-xl border border-[#DDE7E5] bg-white outline-none focus:border-[#0D9488] focus:ring-4 focus:ring-[#0D9488]/10 transition"
                />
              </div>
            </div>

            {/* Email */}
            <div>
              <label className="block text-sm font-semibold text-[#172B2A] mb-2">
                Email address
              </label>
              <div className="relative">
                <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-[#94A3A0]" />
                <input
                  name="email"
                  type="email"
                  required
                  placeholder="you@example.com"
                  className="w-full h-12 pl-12 pr-4 rounded-xl border border-[#DDE7E5] bg-white outline-none focus:border-[#0D9488] focus:ring-4 focus:ring-[#0D9488]/10 transition"
                />
              </div>
            </div>

            {/* Password */}
            <div>
              <label className="block text-sm font-semibold text-[#172B2A] mb-2">
                Password
              </label>
              <div className="relative">
                <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-[#94A3A0]" />
                <input
                  name="password"
                  type={showPassword ? "text" : "password"}
                  required
                  minLength={8}
                  placeholder="At least 8 characters"
                  className="w-full h-12 pl-12 pr-12 rounded-xl border border-[#DDE7E5] bg-white outline-none focus:border-[#0D9488] focus:ring-4 focus:ring-[#0D9488]/10 transition"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-[#94A3A0] hover:text-[#172B2A]"
                  aria-label={showPassword ? "Hide password" : "Show password"}
                >
                  {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                </button>
              </div>
            </div>

            {/* Confirm Password */}
            <div>
              <label className="block text-sm font-semibold text-[#172B2A] mb-2">
                Confirm password
              </label>
              <div className="relative">
                <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-[#94A3A0]" />
                <input
                  name="confirmPassword"
                  type={showConfirmPassword ? "text" : "password"}
                  required
                  minLength={8}
                  placeholder="Re-enter your password"
                  className="w-full h-12 pl-12 pr-12 rounded-xl border border-[#DDE7E5] bg-white outline-none focus:border-[#0D9488] focus:ring-4 focus:ring-[#0D9488]/10 transition"
                />
                <button
                  type="button"
                  onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-[#94A3A0] hover:text-[#172B2A]"
                  aria-label={
                    showConfirmPassword ? "Hide password" : "Show password"
                  }
                >
                  {showConfirmPassword ? (
                    <EyeOff size={20} />
                  ) : (
                    <Eye size={20} />
                  )}
                </button>
              </div>
            </div>

            {/* Terms */}
            <label className="flex items-start gap-2.5 cursor-pointer pt-1">
              <input
                type="checkbox"
                checked={acceptedTerms}
                onChange={(e) => setAcceptedTerms(e.target.checked)}
                className="w-4 h-4 mt-0.5 accent-[#0D9488] shrink-0"
              />
              <span className="text-sm text-[#647875] leading-5">
                I agree to the{" "}
                <Link to="/terms" className="text-[#0D9488] font-semibold">
                  Terms of Service
                </Link>{" "}
                and{" "}
                <Link to="/privacy" className="text-[#0D9488] font-semibold">
                  Privacy Policy
                </Link>
                .
              </span>
            </label>

            {error && (
              <div
                role="alert"
                className="rounded-xl bg-red-50 border border-red-100 px-4 py-3 text-sm text-red-600"
              >
                {error}
              </div>
            )}

            <button
              type="submit"
              disabled={loading}
              className="w-full h-12 rounded-xl bg-[#0D9488] hover:bg-[#0F766E] disabled:opacity-70 text-white font-semibold flex items-center justify-center gap-2 transition shadow-lg shadow-[#0D9488]/15"
            >
              {loading ? "Creating account..." : "Create account"}
              {!loading && <ArrowRight className="w-4 h-4" />}
            </button>
          </form>

          <p className="text-center text-sm text-[#647875] mt-6">
            Already have an account?{" "}
            <Link
              to="/login"
              className="font-semibold text-[#0D9488] hover:text-[#0F766E]"
            >
              Sign in
            </Link>
          </p>

          <p className="text-center text-xs text-[#94A3A0] mt-8">
            Your workspace, your knowledge, all in one place.
          </p>
        </div>
      </div>
    </div>
  );
}
