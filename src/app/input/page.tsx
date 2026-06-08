"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function InputPage() {
  const [name, setName] = useState("");
  const router = useRouter();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (name.trim()) {
      router.push(`/emotion?name=${encodeURIComponent(name.trim())}`);
    }
  };

  return (
    <div className="flex flex-col items-center justify-center w-full animate-fade-in transition-opacity duration-700">
      <h2 className="text-2xl md:text-3xl font-light mb-10 tracking-wider text-gray-300 text-center">
        Whose name came to your mind first?
      </h2>
      <form onSubmit={handleSubmit} className="flex flex-col w-full space-y-8">
        <input
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Their name..."
          className="w-full bg-transparent border-b border-gray-700 pb-3 text-center text-xl text-gray-200 focus:outline-none focus:border-gray-400 transition-colors placeholder:text-gray-700"
          autoFocus
        />
        <button
          type="submit"
          disabled={!name.trim()}
          className="mx-auto px-8 py-3 rounded border border-gray-800 bg-black hover:bg-gray-900 text-gray-400 hover:text-gray-200 disabled:opacity-30 disabled:cursor-not-allowed transition-all tracking-widest text-sm uppercase shadow-[0_0_10px_rgba(255,255,255,0.02)]"
        >
          Continue
        </button>
      </form>
    </div>
  );
}
