"use client";

import { useSearchParams, useRouter } from "next/navigation";
import { Suspense } from "react";

const emotions = [
  "I miss them",
  "I never got closure",
  "I wish I had said more",
  "I still think about them",
  "It's complicated"
];

function EmotionContent() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const name = searchParams.get("name") || "";

  const handleSelect = (emotion: string) => {
    router.push(`/result?name=${encodeURIComponent(name)}&emotion=${encodeURIComponent(emotion)}`);
  };

  return (
    <div className="flex flex-col items-center justify-center w-full animate-fade-in transition-opacity duration-700">
      <h2 className="text-xl md:text-2xl font-light mb-10 tracking-wider text-gray-300">
        Choose one:
      </h2>
      <div className="flex flex-col space-y-4 w-full max-w-sm">
        {emotions.map((emotion) => (
          <button
            key={emotion}
            onClick={() => handleSelect(emotion)}
            className="w-full px-6 py-4 rounded border border-gray-800 bg-black/50 hover:bg-gray-900/80 text-gray-400 hover:text-gray-200 transition-all tracking-wide text-sm shadow-[0_0_10px_rgba(255,255,255,0.01)] hover:shadow-[0_0_15px_rgba(255,255,255,0.05)]"
          >
            {emotion}
          </button>
        ))}
      </div>
    </div>
  );
}

export default function EmotionPage() {
  return (
    <Suspense fallback={<div className="animate-pulse text-gray-600 tracking-widest text-sm">Thinking...</div>}>
      <EmotionContent />
    </Suspense>
  );
}
