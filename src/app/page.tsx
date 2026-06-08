import Link from "next/link";

export default function LandingPage() {
  return (
    <div className="flex flex-col items-center justify-center text-center space-y-12 animate-fade-in transition-opacity duration-1000">
      <div className="space-y-4">
        <h1 className="text-3xl md:text-4xl font-light tracking-wide text-gray-200">
          You were not supposed to see this...
        </h1>
        <p className="text-gray-500 text-lg italic font-light tracking-wider">
          But now that you are here... open it.
        </p>
      </div>

      <Link
        href="/input"
        className="px-8 py-3 rounded border border-gray-700 bg-gray-900/50 hover:bg-gray-800/80 text-gray-300 hover:text-white transition-all duration-300 ease-in-out shadow-[0_0_15px_rgba(255,255,255,0.03)] hover:shadow-[0_0_25px_rgba(255,255,255,0.08)] tracking-widest text-sm uppercase"
      >
        Open the message
      </Link>
    </div>
  );
}
