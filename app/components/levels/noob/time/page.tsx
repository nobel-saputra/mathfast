"use client";

import { useState, useEffect, Suspense } from "react";
import { useRouter, useSearchParams } from "next/navigation";

type TimeOption = {
  id: string;
  time: string;
  label: string;
  isNoLimit?: boolean;
};

const timeOptions: TimeOption[] = [
  { id: "5s", time: "5s", label: "EXPERT" },
  { id: "10s", time: "10s", label: "PRO" },
  { id: "15s", time: "15s", label: "HARD" },
  { id: "20s", time: "20s", label: "NORMAL" },
  { id: "30s", time: "30s", label: "EASY" },
  { id: "40s", time: "40s", label: "CASUAL" },
  { id: "50s", time: "50s", label: "NOVICE" },
  { id: "nolimit", time: "∞", label: "NO LIMIT", isNoLimit: true },
];

export default function ChooseTime() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-[#FAF9F6] flex items-center justify-center font-['Poppins',sans-serif] text-[#1E293B] font-black text-2xl">Loading...</div>}>
      <ChooseTimeContent />
    </Suspense>
  );
}

function ChooseTimeContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const op = searchParams.get("op") || "addition";
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setMounted(true);
  }, []);

  const handleSelectTime = (time: string) => {
    const timeValue = time.replace("s", "") === "∞" ? "nolimit" : time.replace("s", "");
    router.push(`/components/levels/noob/time/${op}?time=${timeValue}`);
  };

  if (!mounted) return null;

  return (
    <div className="min-h-screen bg-[#FAF9F6] relative overflow-hidden font-['Poppins',sans-serif]">
      {/* Background Ornaments */}
      <div className="absolute top-10 -left-10 opacity-5 -rotate-12 select-none pointer-events-none">
        <span className="text-[20rem] font-black text-orange-900">Σ</span>
      </div>
      <div className="absolute -bottom-20 -right-20 opacity-5 rotate-12 select-none pointer-events-none scale-150">
        <div className="grid grid-cols-2 gap-4">
          <div className="text-9xl font-black text-orange-900">+</div>
          <div className="text-9xl font-black text-orange-900">−</div>
          <div className="text-9xl font-black text-orange-900">×</div>
          <div className="text-9xl font-black text-orange-900">÷</div>
        </div>
      </div>

      <div className="max-w-5xl mx-auto px-6 py-8 relative z-10 flex flex-col min-h-screen">
        {/* Header */}
        <header className="flex items-center justify-between mb-16 animate-in fade-in slide-in-from-top-4 duration-700">
          <div className="flex items-center gap-2">
            <div style={{ backgroundColor: "#E87C24" }} className="w-10 h-10 rounded-xl flex items-center justify-center shadow-lg shadow-orange-500/20">
              <span className="text-white text-xl">📖</span>
            </div>
            <span className="text-2xl font-black text-[#1E293B] tracking-tight">Mathasik</span>
          </div>
          <button className="w-10 h-10 rounded-full border-2 border-[#F1F5F9] flex items-center justify-center text-[#64748B] hover:bg-white hover:border-orange-200 transition-all duration-300">
            <span className="text-xl">?</span>
          </button>
        </header>

        {/* Title Section */}
        <div className="mb-12 animate-in fade-in slide-in-from-left-4 duration-700 delay-150">
          <h1 className="text-5xl font-black text-[#1E293B] mb-4">Choose your time</h1>
          <p className="text-[#64748B] text-lg max-w-lg leading-relaxed font-medium">Pick how long you have to solve each math problem. Faster means more points!</p>
        </div>

        {/* Time Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-16 animate-in fade-in slide-in-from-bottom-6 duration-700 delay-300">
          {timeOptions.map((opt) => (
            <button
              key={opt.id}
              onClick={() => handleSelectTime(opt.time)}
              className={`
                relative h-36 rounded-[2.5rem] flex flex-col items-center justify-center transition-all duration-300 group
                bg-white border-2 border-[#F1F5F9] hover:border-[#E87C24] hover:shadow-2xl hover:shadow-orange-500/10 hover:scale-105 active:scale-95
                ${opt.isNoLimit ? "border-dashed" : ""}
              `}>
              <span className="text-4xl font-black mb-1 text-[#1E293B] group-hover:text-[#E87C24] transition-colors">{opt.time}</span>
              <span className="text-[10px] font-black tracking-widest uppercase text-[#94A3B8] group-hover:text-[#E87C24]/70 transition-colors">{opt.label}</span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
