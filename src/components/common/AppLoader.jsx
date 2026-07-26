import { useState, useEffect } from 'react';

export default function AppLoader() {
  const [count, setCount] = useState(0);
  const [isClosing, setIsClosing] = useState(false);
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    const startTime = Date.now();
    const duration = 1800; // 1.8 seconds progress animation

    const interval = setInterval(() => {
      const elapsed = Date.now() - startTime;
      const progress = Math.min(100, Math.floor((elapsed / duration) * 100));

      setCount(progress);

      if (progress >= 100) {
        clearInterval(interval);
        setTimeout(() => {
          setIsClosing(true);
          setTimeout(() => setIsVisible(false), 800); // match split-curtain animation
        }, 200);
      }
    }, 16);

    return () => clearInterval(interval);
  }, []);

  if (!isVisible) return null;

  // SVG Circle Calculations
  const radius = 54;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (count / 100) * circumference;

  const statusText =
    count < 25
      ? 'Initializing E-Mart Core Engine...'
      : count < 55
      ? 'Loading Product Catalog & Inventory...'
      : count < 85
      ? 'Syncing Orders & Analytics State...'
      : 'System Ready! Launching Dashboard...';

  return (
    <div className="fixed inset-0 z-[99999] pointer-events-none flex flex-col justify-between overflow-hidden">
      {/* Top Half Curtain Panel - Slides UP on completion */}
      <div
        className={`w-full h-[50vh] bg-[#090d16] border-b border-slate-800/80 transition-transform duration-700 ease-[cubic-bezier(0.77,0,0.175,1)] ${
          isClosing ? '-translate-y-full' : 'translate-y-0'
        }`}
      />

      {/* Bottom Half Curtain Panel - Slides DOWN on completion */}
      <div
        className={`w-full h-[50vh] bg-[#090d16] border-t border-slate-800/80 transition-transform duration-700 ease-[cubic-bezier(0.77,0,0.175,1)] ${
          isClosing ? 'translate-y-full' : 'translate-y-0'
        }`}
      />

      {/* Center Ring & Percentage Display (Fades & Scales on exit) */}
      <div
        className={`absolute inset-0 flex flex-col items-center justify-center transition-all duration-500 ease-out z-10 ${
          isClosing ? 'opacity-0 scale-125' : 'opacity-100 scale-100'
        }`}
      >
        <div className="relative w-44 h-44 flex items-center justify-center bg-[#090d16] rounded-full p-2 border border-slate-800/60 shadow-2xl">
          {/* SVG Progress Ring */}
          <svg
            className="w-full h-full transform -rotate-90 overflow-visible"
            viewBox="0 0 120 120"
          >
            <circle
              cx="60"
              cy="60"
              r={radius}
              className="text-slate-800/90"
              strokeWidth="3.5"
              stroke="currentColor"
              fill="none"
            />

            <circle
              cx="60"
              cy="60"
              r={radius}
              className="text-indigo-500 dark:text-amber-400 drop-shadow-[0_0_16px_rgba(99,102,241,0.85)] dark:drop-shadow-[0_0_16px_rgba(251,191,36,0.85)] transition-all duration-200 ease-out"
              strokeWidth="3.5"
              strokeDasharray={circumference}
              strokeDashoffset={strokeDashoffset}
              strokeLinecap="round"
              stroke="currentColor"
              fill="none"
            />
          </svg>

          {/* Centered Counter */}
          <div className="absolute inset-0 flex items-center justify-center text-center font-mono">
            <span className="text-2xl sm:text-3xl font-black text-indigo-400 dark:text-amber-400 tracking-tight">
              {count}
              <span className="text-indigo-400 dark:text-amber-400 text-xl font-bold">%</span>
            </span>
          </div>
        </div>

        {/* Dynamic Loading Status Text Perfectly Centered BELOW the 1-100% Ring */}
        <div className="mt-6 text-center space-y-1.5 px-4 h-9 flex items-center justify-center">
          <div
            key={statusText}
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-slate-900/90 border border-slate-800/90 text-slate-200 text-xs font-semibold shadow-xl transition-all duration-300 animate-in fade-in slide-in-from-bottom-2"
          >
            <span className="w-2 h-2 rounded-full bg-indigo-500 dark:bg-amber-400 animate-ping shrink-0" />
            <span className="whitespace-nowrap">{statusText}</span>
          </div>
        </div>
      </div>
    </div>
  );
}
