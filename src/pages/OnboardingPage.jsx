
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  Brain,
  Upload,
  Sparkles,
  MessageSquare,
  ArrowRight,
  ArrowLeft,
  Check,
  FileText,
} from "lucide-react";

const steps = [
  {
    number: "01",
    title: "Upload your documents",
    description:
      "Bring your PDF documents into one organized workspace. Everything stays easy to access.",
    icon: Upload,
    color: "bg-blue-50 text-blue-600",
    visual: "upload",
  },
  {
    number: "02",
    title: "Let AI do the analysis",
    description:
      "Get clear summaries, important insights, and key information without reading every page.",
    icon: Sparkles,
    color: "bg-[#CCFBF1] text-[#0D9488]",
    visual: "analysis",
  },
  {
    number: "03",
    title: "Ask questions and explore",
    description:
      "Chat with your documents and get answers based on their content whenever you need them.",
    icon: MessageSquare,
    color: "bg-violet-50 text-violet-600",
    visual: "chat",
  },
];

export default function OnboardingPage() {
  const [currentStep, setCurrentStep] = useState(0);
  const navigate = useNavigate();

  const step = steps[currentStep];
  const Icon = step.icon;

  const handleContinue = () => {
    if (currentStep < steps.length - 1) {
      setCurrentStep((prev) => prev + 1);
    } else {
      navigate("/");
    }
  };

  return (
    <div className="min-h-screen bg-[#F8FAF9] flex flex-col">
      <header className="h-20 px-5 sm:px-8 lg:px-12 flex items-center justify-between border-b border-[#DDE7E5] bg-white">
        <Link to="/" className="flex items-center gap-2">
          <div className="w-10 h-10 rounded-xl bg-[#172B2A] flex items-center justify-center">
            <Brain className="w-5 h-5 text-[#5EEAD4]" />
          </div>
          <span className="text-xl font-bold text-[#172B2A]">
            Briefio<span className="text-[#0D9488]">.</span>
          </span>
        </Link>

        <button
          onClick={() => navigate("/")}
          className="text-sm font-semibold text-[#647875] hover:text-[#0D9488] transition"
        >
          Skip introduction
        </button>
      </header>

      <main className="flex-1 flex items-center justify-center p-5 sm:p-8">
        <div className="w-full max-w-5xl grid lg:grid-cols-2 gap-10 lg:gap-16 items-center">
          {/* Visual Preview */}
          <div className="order-2 lg:order-1">
            <div className="bg-white border border-[#DDE7E5] rounded-3xl p-5 sm:p-8 shadow-sm">
              <div className="flex items-center justify-between mb-8">
                <div>
                  <p className="text-xs font-semibold text-[#94A3A0] uppercase tracking-wider">
                    Your workspace
                  </p>
                  <h3 className="text-xl font-bold text-[#172B2A] mt-1">
                    Smart Documents
                  </h3>
                </div>
                <div className="w-10 h-10 rounded-xl bg-[#E6F5F2] flex items-center justify-center">
                  <Brain className="w-5 h-5 text-[#0D9488]" />
                </div>
              </div>

              {currentStep === 0 && (
                <div className="border-2 border-dashed border-[#8ED8CC] rounded-2xl bg-[#F3F8F6] p-8 sm:p-10 text-center">
                  <div className="w-16 h-16 rounded-2xl bg-white shadow-sm flex items-center justify-center mx-auto mb-4">
                    <Upload className="w-7 h-7 text-[#0D9488]" />
                  </div>
                  <p className="font-semibold text-[#172B2A]">
                    Drop your PDF here
                  </p>
                  <p className="text-sm text-[#94A3A0] mt-2">
                    or browse your files
                  </p>
                  <div className="mt-6 flex items-center justify-center gap-3 bg-white border border-[#DDE7E5] rounded-xl p-3 text-left">
                    <FileText className="w-8 h-8 text-[#0D9488]" />
                    <div>
                      <p className="text-sm font-semibold text-[#172B2A]">
                        Research.pdf
                      </p>
                      <p className="text-xs text-[#94A3A0]">2.4 MB</p>
                    </div>
                    <Check className="w-5 h-5 text-[#0D9488] ml-auto" />
                  </div>
                </div>
              )}

              {currentStep === 1 && (
                <div className="space-y-4">
                  <div className="flex items-center gap-3 p-4 rounded-xl bg-[#F3F8F6] border border-[#DDE7E5]">
                    <FileText className="w-9 h-9 text-[#0D9488]" />
                    <div className="min-w-0">
                      <p className="text-sm font-semibold text-[#172B2A]">
                        Research.pdf
                      </p>
                      <p className="text-xs text-[#94A3A0]">
                        Analysis completed
                      </p>
                    </div>
                    <Check className="w-5 h-5 text-[#0D9488] ml-auto" />
                  </div>

                  <div className="p-5 rounded-xl border border-[#DDE7E5] space-y-3">
                    <div className="flex items-center gap-2">
                      <Sparkles className="w-5 h-5 text-[#0D9488]" />
                      <p className="font-semibold text-sm text-[#172B2A]">
                        AI Summary
                      </p>
                    </div>
                    <div className="h-3 bg-[#E6F5F2] rounded-full w-full" />
                    <div className="h-3 bg-[#E6F5F2] rounded-full w-5/6" />
                    <div className="h-3 bg-[#E6F5F2] rounded-full w-4/6" />
                    <div className="pt-3 flex gap-2 flex-wrap">
                      <span className="text-xs bg-[#E6F5F2] text-[#0F766E] px-3 py-2 rounded-lg">
                        Key insights
                      </span>
                      <span className="text-xs bg-[#E6F5F2] text-[#0F766E] px-3 py-2 rounded-lg">
                        Main points
                      </span>
                    </div>
                  </div>
                </div>
              )}

              {currentStep === 2 && (
                <div className="space-y-4">
                  <div className="flex gap-3 justify-end">
                    <div className="max-w-[85%] bg-[#0D9488] text-white rounded-2xl rounded-tr-sm p-4 text-sm">
                      What are the main findings in this document?
                    </div>
                  </div>
                  <div className="flex gap-3">
                    <div className="w-9 h-9 rounded-xl bg-[#E6F5F2] flex items-center justify-center shrink-0">
                      <Brain className="w-5 h-5 text-[#0D9488]" />
                    </div>
                    <div className="max-w-[85%] bg-[#F3F8F6] rounded-2xl rounded-tl-sm p-4 text-sm text-[#647875] leading-6">
                      The document highlights three main findings:
                      <ul className="list-disc ml-4 mt-2 space-y-1">
                        <li>Key research outcomes</li>
                        <li>Important trends and patterns</li>
                        <li>Recommended next steps</li>
                      </ul>
                    </div>
                  </div>
                  <div className="flex items-center gap-2 border border-[#DDE7E5] rounded-xl p-3 text-sm text-[#94A3A0]">
                    Ask anything about your document...
                  </div>
                </div>
              )}
            </div>

            <p className="text-center text-xs text-[#94A3A0] mt-4">
              A smarter way to work with your documents.
            </p>
          </div>

          {/* Step Content */}
          <div className="order-1 lg:order-2">
            <div className="flex items-center gap-2 mb-7">
              {steps.map((item, index) => (
                <div
                  key={item.number}
                  className={`h-1.5 flex-1 rounded-full transition ${
                    index <= currentStep ? "bg-[#0D9488]" : "bg-[#DDE7E5]"
                  }`}
                />
              ))}
            </div>

            <p className="text-sm font-bold tracking-wider text-[#0D9488] mb-4">
              STEP 0{currentStep + 1} OF 03
            </p>

            <div className={`w-14 h-14 rounded-2xl flex items-center justify-center mb-6 ${step.color}`}>
              <Icon className="w-7 h-7" />
            </div>

            <h1 className="text-3xl sm:text-4xl font-bold text-[#172B2A] leading-tight">
              {step.title}
            </h1>

            <p className="text-[#647875] text-base sm:text-lg leading-8 mt-5">
              {step.description}
            </p>

            <div className="flex items-center gap-3 mt-10">
              {currentStep > 0 && (
                <button
                  onClick={() => setCurrentStep((prev) => prev - 1)}
                  className="h-12 px-5 rounded-xl border border-[#DDE7E5] text-[#647875] hover:bg-[#F3F8F6] flex items-center gap-2 font-semibold transition"
                >
                  <ArrowLeft className="w-4 h-4" />
                  Back
                </button>
              )}

              <button
                onClick={handleContinue}
                className="h-12 px-6 rounded-xl bg-[#0D9488] hover:bg-[#0F766E] text-white font-semibold flex items-center gap-2 transition"
              >
                {currentStep === steps.length - 1 ? "Get started" : "Continue"}
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>

            <p className="text-xs text-[#94A3A0] mt-7">
              You can explore these features anytime from your workspace.
            </p>
          </div>
        </div>
      </main>
    </div>
  );
}
