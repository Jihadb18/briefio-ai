
import { useState } from "react";
import { Link } from "react-router-dom";
import {
  Brain,
  Mail,
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  LockKeyhole,
} from "lucide-react";

export default function ForgotPasswordPage() {
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setLoading(true);

    setTimeout(() => {
      setLoading(false);
      setSubmitted(true);
    }, 1000);
  };

  return (
    <div className="min-h-screen bg-[#F8FAF9] flex flex-col items-center justify-center px-5 py-10">

      {/* Logo */}
      <Link to="/" className="flex items-center gap-2 mb-10">
        <div className="w-10 h-10 rounded-xl bg-[#172B2A] flex items-center justify-center">
          <Brain className="w-5 h-5 text-[#5EEAD4]" />
        </div>
        <span className="text-2xl font-bold text-[#172B2A]">
          Briefio<span className="text-[#0D9488]">.</span>
        </span>
      </Link>

      {/* Form */}
      <div className="w-full max-w-[420px] bg-white border border-[#DDE7E5] rounded-2xl px-6 py-9 sm:px-9">

        <div className="w-12 h-12 rounded-xl bg-[#E6F5F2] flex items-center justify-center mb-7">
          {submitted ? (
            <CheckCircle2 className="w-6 h-6 text-[#0D9488]" />
          ) : (
            <LockKeyhole className="w-6 h-6 text-[#0D9488]" />
          )}
        </div>

        {submitted ? (
          <>
            <p className="text-xs font-bold tracking-wider text-[#0D9488] mb-3">
              EMAIL SENT
            </p>

            <h1 className="text-2xl font-bold text-[#172B2A]">
              Check your inbox
            </h1>

            <p className="text-sm text-[#647875] leading-6 mt-3">
              If an account exists for{" "}
              <span className="font-semibold text-[#172B2A]">
                {email}
              </span>
              , you will receive instructions to reset your password.
            </p>

            <button
              onClick={() => setSubmitted(false)}
              className="w-full h-12 mt-7 rounded-lg bg-[#0D9488] hover:bg-[#0F766E] text-white text-sm font-semibold transition"
            >
              Try another email
            </button>
          </>
        ) : (
          <>
            <p className="text-xs font-bold tracking-wider text-[#0D9488] mb-3">
              ACCOUNT RECOVERY
            </p>

            <h1 className="text-2xl font-bold text-[#172B2A]">
              Forgot your password?
            </h1>

            <p className="text-sm text-[#647875] leading-6 mt-3">
              Enter the email address associated with your account.
              We'll send you instructions to reset your password.
            </p>

            <form onSubmit={handleSubmit} className="mt-8 space-y-5">
              <div>
                <label
                  htmlFor="recovery-email"
                  className="block text-sm font-semibold text-[#172B2A] mb-2"
                >
                  Email address
                </label>

                <div className="relative">
                  <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-[#94A3A0]" />

                  <input
                    id="recovery-email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@example.com"
                    className="w-full h-[50px] pl-12 pr-4 rounded-lg border border-[#DDE7E5] bg-white text-sm text-[#172B2A] placeholder:text-[#94A3A0] outline-none focus:border-[#0D9488] focus:ring-4 focus:ring-[#0D9488]/10 transition"
                  />
                </div>
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full h-[50px] rounded-lg bg-[#0D9488] hover:bg-[#0F766E] disabled:opacity-70 text-white text-sm font-semibold flex items-center justify-center gap-2 transition"
              >
                {loading ? (
                  "Sending..."
                ) : (
                  <>
                    Send reset instructions
                    <ArrowRight className="w-4 h-4" />
                  </>
                )}
              </button>
            </form>
          </>
        )}

        <Link
          to="/login"
          className="flex items-center justify-center gap-2 mt-8 text-sm font-semibold text-[#647875] hover:text-[#0D9488] transition"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to sign in
        </Link>
      </div>

      <p className="text-xs text-[#94A3A0] mt-8">
        © 2026 Briefio AI. All rights reserved.
      </p>
    </div>
  );
}
