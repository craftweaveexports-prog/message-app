"use client";

import { useSearchParams, useRouter } from "next/navigation";
import { useEffect, useState, Suspense, useCallback, useRef } from "react";
import { generateEmotionalMessage } from "@/app/actions";

const loadingMessages = [
  "Looking through unfinished memories...",
  "Finding words that were never said...",
  "Reconstructing the message..."
];

function ResultContent() {
  const hasGenerated = useRef(false);
  const searchParams = useSearchParams();
  const router = useRouter();
  const [cooldown, setCooldown] = useState(0);

  const rawName = searchParams.get("name") || "";
  const name = rawName.trim() ? rawName : "Stranger";
  const emotion = searchParams.get("emotion") || "I still think about them";

  const [message, setMessage] = useState<string>("");
  const [error, setError] = useState<string>("");
  const [copied, setCopied] = useState(false);
  const [loadingStage, setLoadingStage] = useState(0);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    if (cooldown <= 0) return;

    const interval = setInterval(() => {
      setCooldown((prev) => prev - 1);
    }, 1000);

    return () => clearInterval(interval);
  }, [cooldown]);

  // Handle immersive loading text rotation
  useEffect(() => {
    if (!isLoading) return;

    const interval = setInterval(() => {
      setLoadingStage((prev) => (prev + 1) % loadingMessages.length);
    }, 2500); // Change message every 2.5 seconds

    return () => clearInterval(interval);
  }, [isLoading]);

  // Generate message via Server Action
  const fetchMessage = useCallback(async () => {
    setIsLoading(true);
    setError("");
    setMessage("");
    setLoadingStage(0);

    try {
      const result = await generateEmotionalMessage(name, emotion);
      setMessage(result);
    } catch (err: any) {
      setError(err.message || "Failed to reconstruct the message.");
    } finally {
      setIsLoading(false);
      setCooldown(15);
    }
  }, [name, emotion]);

  useEffect(() => {
    if (hasGenerated.current) return;

    hasGenerated.current = true;
    fetchMessage();
  }, []);

  const handleTryAgain = () => {
    fetchMessage();
  };

  const handleCopy = async () => {
    if (!message) return;
    try {
      await navigator.clipboard.writeText(message);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error("Failed to copy:", err);
    }
  };

  const handleShare = async () => {
    if (!message) return;
    if (navigator.share) {
      try {
        await navigator.share({
          title: "A message for you...",
          text: message,
          url: window.location.href, // Sharing the current URL
        });
      } catch (err) {
        console.error("Share failed:", err);
      }
    } else {
      handleCopy();
    }
  };

  if (isLoading) {
    return (
      <div className="flex flex-col items-center justify-center w-full animate-fade-in transition-opacity duration-1000 min-h-[60vh]">
        <p className="text-lg md:text-xl font-light text-gray-400 tracking-widest italic animate-pulse">
          {loadingMessages[loadingStage]}
        </p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex flex-col items-center justify-center w-full animate-fade-in transition-opacity duration-1000 min-h-[60vh] space-y-6">
        <p className="text-red-400 font-light mb-8 max-w-md text-center">{error}</p>
        <div className="flex gap-4">
          <button
            onClick={() => router.push('/input')}
            className="text-xs uppercase tracking-widest text-gray-500 hover:text-gray-300 transition-colors py-2 px-4"
          >
            Start Over
          </button>
          <button
            onClick={fetchMessage}
            className="text-xs uppercase tracking-widest text-gray-500 hover:text-gray-300 transition-colors py-2 px-4 border border-gray-800 rounded bg-black"
          >
            Try Again
          </button>
        </div>
      </div>
    );
  }


  return (
    <div className="flex flex-col items-center justify-center w-full animate-fade-in transition-opacity duration-1000 min-h-[60vh]">
      <div className="flex-1 flex items-center justify-center text-center px-4 w-full">
        <p className="text-xl md:text-2xl font-light text-gray-200 leading-relaxed tracking-wide italic max-w-2xl">
          &quot;{message}&quot;
        </p>
      </div>

      <div className="flex flex-col sm:flex-row items-center gap-6 mt-16 w-full max-w-sm justify-center">

        <button
          onClick={handleTryAgain}
          disabled={cooldown > 0}
          className={`text-xs uppercase tracking-widest transition-colors py-2 px-4 ${cooldown > 0
              ? "text-gray-700 cursor-not-allowed"
              : "text-gray-500 hover:text-gray-300"
            }`}
        >
          {cooldown > 0 ? `Wait ${cooldown}s` : "Try another"}
        </button>

        <button
          onClick={handleCopy}
          className="text-xs uppercase tracking-widest text-gray-500 hover:text-gray-300 transition-colors py-2 px-4"
        >
          {copied ? "Copied!" : "Copy message"}
        </button>

        <button
          onClick={handleShare}
          className="text-xs uppercase tracking-widest text-gray-400 hover:text-gray-200 transition-colors py-2 px-6 border border-gray-800 rounded bg-black hover:bg-gray-900 shadow-[0_0_10px_rgba(255,255,255,0.02)]"
        >
          Share
        </button>

      </div>

    </div>
  );
}

export default function ResultPage() {
  return (
    <Suspense fallback={<div className="flex flex-col items-center justify-center w-full min-h-[60vh]"><div className="animate-pulse text-gray-600 tracking-widest text-sm">Reconstructing...</div></div>}>
      <ResultContent />
    </Suspense>
  );
}
