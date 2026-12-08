
import { useRef, useState } from "react";
import {
  Upload,
  FileText,
  X,
  CheckCircle2,
  AlertCircle,
  CloudUpload,
  ArrowLeft,
  Sparkles,
  Eye,
  ShieldCheck,
  FileCheck2,
} from "lucide-react";

import { useNavigate } from "react-router-dom";
import Sidebar from "../components/layout/Sidebar";
import Navbar from "../components/layout/Navbar";
import { mockDocuments } from "../data/mockDocuments";

const MAX_FILE_SIZE = 10 * 1024 * 1024;

function UploadPage() {
  const inputRef = useRef(null);
  const navigate = useNavigate();

  const [file, setFile] = useState(null);
  const [error, setError] = useState("");
  const [isDragging, setIsDragging] = useState(false);
  const [uploaded, setUploaded] = useState(false);
  const [uploadedDocument, setUploadedDocument] = useState(null);

  // Validate selected file
  const handleFile = (selectedFile) => {
    setError("");
    setUploaded(false);
    setUploadedDocument(null);

    if (!selectedFile) return;

    if (
      selectedFile.type !== "application/pdf" &&
      !selectedFile.name.toLowerCase().endsWith(".pdf")
    ) {
      setFile(null);
      setError("Only PDF files are supported. Please select a PDF file.");
      return;
    }

    if (selectedFile.size > MAX_FILE_SIZE) {
      setFile(null);
      setError("File size must be less than 10 MB.");
      return;
    }

    if (selectedFile.size === 0) {
      setFile(null);
      setError("This file is empty. Please select another PDF.");
      return;
    }

    setFile(selectedFile);
  };

  // Handle drag and drop
  const handleDrop = (event) => {
    event.preventDefault();
    setIsDragging(false);
    handleFile(event.dataTransfer.files[0]);
  };

  // Format file size
  const formatSize = (bytes) => {
    return (bytes / (1024 * 1024)).toFixed(2) + " MB";
  };

  // Add document to shared mock data
  const handleUpload = () => {
    if (!file || uploaded) return;

    const nextId =
      mockDocuments.reduce(
        (maxId, doc) => Math.max(maxId, Number(doc.id) || 0),
        0
      ) + 1;

    const newDocument = {
      id: nextId,
      name: file.name,
      date: new Date().toLocaleDateString("en-US", {
        month: "long",
        day: "2-digit",
        year: "numeric",
      }),
      size: formatSize(file.size),
      status: "Processing",
      pages: 1,
      category: "General",
    };

    mockDocuments.unshift(newDocument);

    setUploadedDocument(newDocument);
    setUploaded(true);
  };

  // Remove selected file
  const removeFile = () => {
    setFile(null);
    setError("");
    setUploaded(false);
    setUploadedDocument(null);

    if (inputRef.current) {
      inputRef.current.value = "";
    }
  };

  return (
    <div className="min-h-screen min-w-0 bg-[#F8FAF9]">
      <Sidebar />

      <main className="min-h-screen min-w-0 md:ml-64">
        <Navbar />

        <div className="mx-auto w-full max-w-5xl min-w-0 space-y-6 overflow-hidden p-4 sm:space-y-8 sm:p-6 lg:p-8">

          {/* Back Navigation */}

          <button
            type="button"
            onClick={() => navigate("/documents")}
            className="inline-flex items-center gap-2 text-sm font-medium text-[#647875] transition hover:text-[#0D9488]"
          >
            <ArrowLeft size={17} />
            Back to documents
          </button>

          {/* Page Header */}

          <section className="min-w-0">
            <div className="mb-3 inline-flex items-center gap-2 rounded-full bg-[#E6F5F2] px-3 py-1.5 text-xs font-bold tracking-wide text-[#0D9488]">
              <Sparkles size={14} />
              DOCUMENT ANALYSIS
            </div>

            <h1 className="text-2xl font-bold tracking-tight text-[#172B2A] sm:text-3xl">
              Upload your document
            </h1>

            <p className="mt-2 max-w-xl text-sm leading-6 text-[#647875]">
              Upload a PDF and let Briefio AI turn it into useful knowledge.
              Your document is the starting point of smarter insights.
            </p>
          </section>

          {/* Upload Card */}

          <section className="min-w-0 overflow-hidden rounded-2xl border border-[#DDE7E5] bg-white shadow-sm">

            {/* Card Header */}

            <div className="border-b border-[#EEF2F1] px-4 py-5 sm:px-6 md:px-8">
              <h2 className="font-bold text-[#172B2A]">
                Select a document
              </h2>

              <p className="mt-1 text-sm text-[#647875]">
                Choose a PDF file from your device.
              </p>
            </div>

            <div className="min-w-0 p-4 sm:p-6 md:p-8">

              {/* Drop Zone */}

              <div
                onDragOver={(event) => {
                  event.preventDefault();
                  setIsDragging(true);
                }}
                onDragLeave={(event) => {
                  if (!event.currentTarget.contains(event.relatedTarget)) {
                    setIsDragging(false);
                  }
                }}
                onDrop={handleDrop}
                onClick={() => !file && inputRef.current?.click()}
                className={`flex min-h-[260px] flex-col items-center justify-center rounded-2xl border-2 border-dashed px-4 py-8 text-center transition-all duration-200 sm:min-h-[290px] sm:px-6 sm:py-10 ${
                  isDragging
                    ? "scale-[1.01] border-[#0D9488] bg-[#E6F5F2]"
                    : file
                    ? "border-[#B9DDD6] bg-[#F8FAF9]"
                    : "cursor-pointer border-[#CBDDD8] bg-[#F8FAF9] hover:border-[#0D9488] hover:bg-[#F0F9F7]"
                }`}
              >
                <input
                  ref={inputRef}
                  type="file"
                  accept=".pdf,application/pdf"
                  className="hidden"
                  onChange={(event) => {
                    handleFile(event.target.files[0]);
                    event.target.value = "";
                  }}
                />

                <div
                  className={`mb-5 flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl transition ${
                    isDragging
                      ? "bg-[#0D9488] text-white"
                      : "bg-[#E6F5F2] text-[#0D9488]"
                  }`}
                >
                  <CloudUpload size={31} />
                </div>

                <h2 className="text-base font-bold text-[#172B2A] sm:text-lg">
                  {isDragging
                    ? "Drop your file here"
                    : "Drag and drop your PDF here"}
                </h2>

                <p className="mt-2 text-sm text-[#647875]">
                  or click below to browse your files
                </p>

                <button
                  type="button"
                  onClick={(event) => {
                    event.stopPropagation();
                    inputRef.current?.click();
                  }}
                  className="mt-6 inline-flex items-center justify-center gap-2 rounded-xl bg-[#0D9488] px-5 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-[#0F766E] hover:shadow-md sm:px-6"
                >
                  <Upload size={17} />
                  Browse files
                </button>

                <div className="mt-6 flex flex-wrap items-center justify-center gap-x-3 gap-y-2 text-xs font-medium text-[#94A3A0]">
                  <span className="flex items-center gap-1.5">
                    <FileCheck2 size={14} />
                    PDF only
                  </span>

                  <span className="hidden h-1 w-1 rounded-full bg-[#CBD5D1] sm:block" />

                  <span>Maximum size: 10 MB</span>
                </div>
              </div>

              {/* Error Message */}

              {error && (
                <div className="mt-5 flex min-w-0 items-start gap-3 rounded-xl border border-rose-200 bg-rose-50 p-3 text-sm text-rose-700 sm:p-4">
                  <AlertCircle size={19} className="mt-0.5 shrink-0" />

                  <div className="min-w-0">
                    <p className="font-semibold">Upload error</p>
                    <p className="mt-1 break-words text-rose-600">
                      {error}
                    </p>
                  </div>
                </div>
              )}

              {/* Selected File */}

              {file && (
                <div className="mt-6 min-w-0 rounded-2xl border border-[#DDE7E5] bg-white p-4 sm:p-5">
                  <div className="flex min-w-0 items-center gap-3 sm:gap-4">
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#E6F5F2] text-[#0D9488] sm:h-14 sm:w-14">
                      <FileText size={25} />
                    </div>

                    <div className="min-w-0 flex-1">
                      <p
                        className="truncate text-sm font-bold text-[#172B2A]"
                        title={file.name}
                      >
                        {file.name}
                      </p>

                      <p className="mt-1 text-xs text-[#647875]">
                        PDF Document · {formatSize(file.size)}
                      </p>

                      <p className="mt-2 flex items-center gap-1.5 text-xs font-medium text-[#0D9488]">
                        <CheckCircle2 size={14} />
                        File ready
                      </p>
                    </div>

                    {!uploaded && (
                      <button
                        type="button"
                        onClick={removeFile}
                        className="shrink-0 rounded-lg p-2 text-[#94A3A0] transition hover:bg-rose-50 hover:text-rose-500"
                        aria-label="Remove file"
                        title="Remove file"
                      >
                        <X size={19} />
                      </button>
                    )}
                  </div>

                  {/* Success Message */}

                  {uploaded && (
                    <div className="mt-5 flex items-start gap-3 rounded-xl border border-[#B9DDD6] bg-[#F0F9F7] p-3 sm:p-4">
                      <CheckCircle2
                        size={19}
                        className="mt-0.5 shrink-0 text-[#0D9488]"
                      />

                      <div className="min-w-0">
                        <p className="text-sm font-bold text-[#0F766E]">
                          Document added successfully!
                        </p>

                        <p className="mt-1 text-xs leading-5 text-[#647875]">
                          Your document is now available in your document library.
                        </p>
                      </div>
                    </div>
                  )}

                  {/* View Document */}

                  {uploaded && uploadedDocument && (
                    <button
                      type="button"
                      onClick={() =>
                        navigate(`/documents/${uploadedDocument.id}`)
                      }
                      className="mt-4 flex w-full items-center justify-center gap-2 rounded-xl bg-[#0D9488] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#0F766E]"
                    >
                      <Eye size={17} />
                      View document
                    </button>
                  )}
                </div>
              )}

              {/* Upload Actions */}

              <div className="mt-7 flex flex-col gap-4 border-t border-[#EEF2F1] pt-6 sm:flex-row sm:items-center sm:justify-between sm:gap-5">
                <div className="min-w-0">
                  <p className="text-sm font-bold text-[#172B2A]">
                    Ready to analyze?
                  </p>

                  <p className="mt-1 text-xs leading-5 text-[#94A3A0]">
                    Your document will be added to your library.
                  </p>
                </div>

                <button
                  type="button"
                  onClick={handleUpload}
                  disabled={!file || uploaded}
                  className="inline-flex w-full shrink-0 items-center justify-center gap-2 rounded-xl bg-[#0D9488] px-6 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-[#0F766E] disabled:cursor-not-allowed disabled:bg-[#E8EFED] disabled:text-[#94A3A0] disabled:shadow-none sm:w-auto"
                >
                  {uploaded ? (
                    <>
                      <CheckCircle2 size={17} />
                      Uploaded
                    </>
                  ) : (
                    <>
                      <Upload size={17} />
                      Upload document
                    </>
                  )}
                </button>
              </div>
            </div>
          </section>

          {/* Information Box */}

          <section className="flex min-w-0 items-start gap-3 rounded-2xl border border-[#B9DDD6] bg-[#F0F9F7] p-4 sm:gap-4 sm:p-5">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#CCFBF1] text-[#0D9488]">
              <Sparkles size={20} />
            </div>

            <div className="min-w-0">
              <h3 className="text-sm font-bold text-[#172B2A]">
                What happens next?
              </h3>

              <p className="mt-2 text-sm leading-6 text-[#647875]">
                Briefio AI is designed to extract text, generate a summary,
                identify key points and let you ask questions about your
                document. These AI features will be connected when the backend
                is implemented.
              </p>
            </div>
          </section>

          {/* Security Note */}

          <div className="flex flex-wrap items-center justify-center gap-2 pb-2 text-center text-xs text-[#94A3A0]">
            <ShieldCheck size={15} />
            PDF files only · Maximum file size 10 MB
          </div>
        </div>
      </main>
    </div>
  );
}

export default UploadPage;
