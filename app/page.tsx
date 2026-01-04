"use client";

import { useState } from "react";
import { Sparkles, Zap, CircleCheck, Globe } from "lucide-react";
import { toast, Toaster } from "sonner";

import { UploadCard } from "./components/UploadCard";
import { ImagePreview } from "./components/ImagePreview";
import { ActionButtons } from "./components/ActionButtons";
import { FeatureCard } from "./components/FeatureCard";
import { Footer } from "./components/Footer";
import { ProgressBar } from "./components/ProgressBar";

type AppState = "idle" | "uploading" | "processing" | "complete";

function App() {
  const [state, setState] = useState<AppState>("idle");
  const [originalImage, setOriginalImage] = useState<string | null>(null);
  const [processedImage, setProcessedImage] = useState<string | null>(null);
  const [file, setFile] = useState<File | null>(null);

  /* ============================
     FILE SELECT
     ============================ */
  const handleFileSelect = (file: File) => {
    setState("uploading");
    setFile(file);

    const reader = new FileReader();
    reader.onload = (e) => {
      setOriginalImage(e.target?.result as string);
      toast.success("Image uploaded successfully!");
    };
    reader.readAsDataURL(file);
  };

  /* ============================
     CALL REMOVE.BG API
     ============================ */
  const handleUploadComplete = async () => {
    if (!file) {
      toast.error("No file selected");
      return;
    }

    setState("processing");

    try {
      const formData = new FormData();
      formData.append("image", file);

      const res = await fetch("/api/remove-bg", {
        method: "POST",
        body: formData,
      });

      if (!res.ok) {
        const error = await res.json();
        throw new Error(error?.error || "Failed to remove background");
      }

      const blob = await res.blob();
      const imageUrl = URL.createObjectURL(blob);

      setProcessedImage(imageUrl);
      setState("complete");
      toast.success("Background removed successfully!");
    } catch (error: any) {
      console.error(error);
      toast.error(error.message || "Something went wrong");
      setState("idle");
    }
  };

  /* ============================
     DOWNLOAD IMAGE
     ============================ */
  const handleDownload = () => {
    if (!processedImage) return;

    const link = document.createElement("a");
    link.href = processedImage;
    link.download = "background-removed.png";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);

    toast.success("Image downloaded!");
  };

  /* ============================
     RESET
     ============================ */
  const handleUploadAnother = () => {
    setState("idle");
    setOriginalImage(null);
    setProcessedImage(null);
    setFile(null);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
      <Toaster position="top-center" richColors />

      {/* Header */}
      <header className="bg-white border-b border-gray-200">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center">
              <Sparkles className="w-6 h-6 text-white" />
            </div>
            <span className="text-gray-900 font-semibold">BgRemover</span>
          </div>
        </div>
      </header>

      <main className="container mx-auto px-4 py-12 md:py-20">
        {/* HERO */}
        {state === "idle" && (
          <>
            <div className="text-center mb-12 max-w-3xl mx-auto">
              <h1 className="mb-4 bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                Remove Image Background Instantly
              </h1>
              <p className="text-gray-600 text-lg mb-2">
                Upload an image and get a transparent background in seconds
              </p>
              <p className="text-sm text-gray-500">
                PNG with transparent background
              </p>
            </div>

            <div className="max-w-2xl mx-auto mb-20">
              <UploadCard onFileSelect={handleFileSelect} />
            </div>
          </>
        )}

        {/* UPLOADING */}
        {state === "uploading" && (
          <div className="max-w-2xl mx-auto text-center py-12">
            <h2 className="mb-8">Uploading your image...</h2>
            <ProgressBar onComplete={handleUploadComplete} />
          </div>
        )}

        {/* PROCESSING / COMPLETE */}
        {(state === "processing" || state === "complete") && (
          <>
            <div className="text-center mb-8">
              <h2 className="mb-2">
                {state === "processing"
                  ? "Processing your image..."
                  : "All done!"}
              </h2>
              <p className="text-gray-600">
                {state === "processing"
                  ? "Our AI is removing the background"
                  : "Your image is ready to download"}
              </p>
            </div>

            <ImagePreview
              originalImage={originalImage}
              processedImage={processedImage}
              isProcessing={state === "processing"}
            />

            {state === "complete" && (
              <ActionButtons
                onDownload={handleDownload}
                onUploadAnother={handleUploadAnother}
                disabled={false}
              />
            )}
          </>
        )}

        {/* FEATURES */}
        {state === "idle" && (
          <>
            <div className="text-center mb-10">
              <h2 className="mb-2">Why Choose BgRemover?</h2>
              <p className="text-gray-600">
                Powerful features, simple to use
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto">
              <FeatureCard
                icon={Sparkles}
                title="AI Powered"
                description="Advanced AI technology for precise background removal"
              />
              <FeatureCard
                icon={CircleCheck}
                title="High Quality Output"
                description="Get professional results with transparent PNG files"
              />
              <FeatureCard
                icon={Zap}
                title="Free & Fast"
                description="Process your images in seconds"
              />
              <FeatureCard
                icon={Globe}
                title="Works on Mobile & Web"
                description="Use on any device, anywhere"
              />
            </div>
          </>
        )}
      </main>

      <Footer />
    </div>
  );
}

export default App;
