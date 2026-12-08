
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
    <div className="min-h-screen bg-[#F8FAF9] flex items-center justify-center p-5 sm:p-8">
      <div className="w-full max-w-md">
        <Link to="/" className="flex items-center justify-center gap-2 mb-10">
          <div className="w-11 h-11 rounded-xl bg-[#172B2A] flex items-center justify-center">
            <Brain className="w-6 h-6 text-[#5EEAD4]" />
          </div>
          <span className="text-2xl font-bold text-[#172B2A]">
            Briefio<span className="text-[#0D9488]">.</span>
          </span>
        </Link>

        <div className="bg-white border border-[#DDE7E5] rounded-2xl p-6 sm:p-9 shadow-sm">
          <div className="w-14 h-14 rounded-2xl bg-[#E6F5F2] flex items-center justify-center mb-6">
            {submitted ? (
              <CheckCircle2 className="w-7 h-7 text-[#0D9488]" />
            ) : (
              <LockKeyhole className="w-7 h-7 text-[#0D9488]" />
            )}
          </div>

          {submitted ? (
            <>
              <h1 className="text-2xl font-bold text-[#172B2A]">
                Check your inbox
              </h1>
              <p className="text-sm text-[#647875] leading-6 mt-3">
                If an account exists for{" "}
                <span className="font-semibold text-[#172B2A]">{email}</span>,
                you will receive instructions to reset your password.
              </p>

              <button
                onClick={() => setSubmitted(false)}
                className="w-full h-12 rounded-xl bg-[#0D9488] hover:bg-[#0F766E] text-white font-semibold mt-7 transition"
              >
                Try another email
              </button>
            </>
          ) : (
            <>
              <p className="text-sm font-semibold text-[#0D9488] mb-3">
                ACCOUNT RECOVERY
              </p>

              <h1 className="text-2xl sm:text-3xl font-bold text-[#172B2A]">
                Forgot your password?
              </h1>

              <p className="text-[#647875] text-sm leading-6 mt-3">
                No worries. Enter the email address associated with your
                account and we'll send you instructions to reset your password.
              </p>

              <form onSubmit={handleSubmit} className="mt-7 space-y-5">
                <div>
                  <label className="block text-sm font-semibold text-[#172B2A] mb-2">
                    Email address
                  </label>

                  <div className="relative">
                    <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-[#94A3A0]" />
                    <input
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@example.com"
                      className="w-full h-12 pl-12 pr-4 rounded-xl border border-[#DDE7E5] bg-white outline-none focus:border-[#0D9488] focus:ring-4 focus:ring-[#0D9488]/10 transition"
                    />
                  </div>
                </div>

                <button
                  type="submit"
                  disabled={loading}
                  className="w-full h-12 rounded-xl bg-[#0D9488] hover:bg-[#0F766E] disabled:opacity-70 text-white font-semibold flex items-center justify-center gap-2 transition"
                >
                  {loading ? "Sending..." : "Send reset instructions"}
                  {!loading && <ArrowRight className="w-4 h-4" />}
                </button>
              </form>
            </>
          )}

          <Link
            to="/login"
            className="flex items-center justify-center gap-2 text-sm font-semibold text-[#647875] hover:text-[#0D9488] mt-7 transition"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to sign in
          </Link>
        </div>

        <p className="text-center text-xs text-[#94A3A0] mt-7">
          © 2026 Briefio AI. All rights reserved.
        </p>
      </div>
    </div>
  );
}
