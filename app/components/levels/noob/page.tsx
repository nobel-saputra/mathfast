"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";

type Operation = {
  id: string;
  title: string;
  description: string;
  example: string;
  exampleColor: string;
  symbol: string;
  symbolBg: string;
  symbolColor: string;
  cardBg: string;
  ctaLabel: string;
  ctaColor: string;
  dark: boolean;
  badge?: string;
};

const operations: Operation[] = [
  {
    id: "addition",
    title: "Addition",
    description: "Master the art of joining numbers.",
    example: "1 + 1 = ?",
    exampleColor: "text-orange-500",
    symbol: "+",
    symbolBg: "bg-orange-400",
    cardBg: "bg-orange-100",
    symbolColor: "text-white",
    ctaLabel: "Start Learning",
    ctaColor: "text-orange-500 hover:text-orange-600",
    dark: false,
  },
  {
    id: "substraction",
    title: "Subtraction",
    description: "Find the difference between values.",
    example: "5 - 2 = ?",
    exampleColor: "text-blue-500",
    symbol: "−",
    symbolBg: "bg-blue-400",
    cardBg: "bg-blue-100",
    symbolColor: "text-white",
    ctaLabel: "Take Away",
    ctaColor: "text-blue-500 hover:text-blue-600",
    dark: false,
  },
  {
    id: "multiplication",
    title: "Multiplication",
    description: "Multiply your skills rapidly.",
    example: "3 × 4 = ?",
    exampleColor: "text-violet-500",
    symbol: "×",
    symbolBg: "bg-violet-400",
    cardBg: "bg-violet-100",
    symbolColor: "text-white",
    ctaLabel: "Grow Faster",
    ctaColor: "text-violet-500 hover:text-violet-600",
    dark: false,
  },
  {
    id: "division",
    title: "Division",
    description: "Learn to split things equally.",
    example: "8 ÷ 2 = ?",
    exampleColor: "text-emerald-500",
    symbol: "÷",
    symbolBg: "bg-emerald-400",
    cardBg: "bg-emerald-100",
    symbolColor: "text-white",
    ctaLabel: "Divide & Conquer",
    ctaColor: "text-emerald-500 hover:text-emerald-600",
    dark: false,
  },
  {
    id: "mixed",
    title: "Mixed Mode",
    description: "Test your versatility with a chaotic blend of all operations. Only for the brave!",
    example: "",
    exampleColor: "",
    symbol: "",
    symbolBg: "",
    cardBg: "",
    symbolColor: "",
    ctaLabel: "Enter Chaos 🚀",
    ctaColor: "",
    dark: true,
    badge: "⚡ EXTREME CHALLENGE",
  },
];

export default function ChooseArithmetic() {
  const router = useRouter();
  const [mounted, setMounted] = useState(false);
  const [modalOp, setModalOp] = useState<Operation | null>(null);
  const [modalVisible, setModalVisible] = useState(false);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setMounted(true);
  }, []);

  useEffect(() => {
    if (modalOp) {
      const t = setTimeout(() => setModalVisible(true), 10);
      return () => clearTimeout(t);
    }
  }, [modalOp]);

  const openModal = (op: Operation) => {
    setModalVisible(false);
    setModalOp(op);
  };

  const closeModal = () => {
    setModalVisible(false);
    setTimeout(() => setModalOp(null), 300);
  };

  const lightOps = operations.filter((o) => !o.dark);
  const mixedOp = operations.find((o) => o.dark)!;

  return (
    <div className="min-h-screen bg-[#F2EFE9] relative overflow-hidden">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <header className={`flex items-center justify-between px-8 py-5 transition-all duration-700 ${mounted ? "opacity-100 translate-y-0" : "opacity-0 -translate-y-4"}`}>
          <div className="flex items-center gap-2.5">
            <div className="w-10 h-10 rounded-xl bg-linear-to-br from-orange-400 to-red-500 flex items-center justify-center shadow-md shadow-orange-300/40">
              <span className="text-white font-black text-lg">#</span>
            </div>
            <span className="text-xl font-extrabold text-zinc-900 tracking-tight">Mathasik</span>
          </div>
          <div className="flex items-center gap-3">
            <button className="w-10 h-10 rounded-full bg-white/70 flex items-center justify-center text-stone-500 hover:bg-white hover:text-orange-500 transition-all duration-200 shadow-sm">⚙️</button>
            <button className="w-10 h-10 rounded-full bg-white/70 flex items-center justify-center text-stone-500 hover:bg-white transition-all duration-200 shadow-sm">👤</button>
          </div>
        </header>

        {/* Page Title */}
        <div className={`px-8 pt-4 pb-6 flex items-start justify-between transition-all duration-700 delay-100 ${mounted ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"}`}>
          <div>
            <div className="inline-flex items-center gap-1.5 bg-orange-100 text-orange-600 text-xs font-bold uppercase tracking-widest px-3 py-1.5 rounded-full mb-3">
              <span>🏅</span> Noob Difficulty
            </div>
            <h1 className="text-3xl md:text-4xl font-extrabold text-zinc-900 tracking-tight leading-tight mb-1.5">Choose Arithmetic</h1>
            <p className="text-stone-500 text-sm">Select your starting operation to begin the quest.</p>
          </div>
          <button onClick={() => router.push("/")} className="hidden sm:flex items-center gap-2 px-5 py-2.5 rounded-full border-2 border-zinc-200 bg-white/80 text-zinc-700 text-sm font-semibold hover:border-zinc-300 hover:bg-white transition-all duration-200 shadow-sm mt-2">
            ← Back to Levels
          </button>
        </div>

        {/* Cards Grid */}
        <div className="px-8 pb-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 mb-5">
            {lightOps.slice(0, 3).map((op, i) => (
              <button key={op.id} onClick={() => openModal(op)} style={{ transitionDelay: mounted ? "0ms" : `${120 + i * 70}ms` }} className={["group text-left rounded-2xl bg-white shadow-sm border-2 border-white/60", "hover:shadow-lg hover:-translate-y-1.5 hover:scale-[1.01] hover:border-zinc-100", "active:scale-[0.98] active:translate-y-0", "transition-all duration-300 ease-out focus:outline-none overflow-hidden", mounted ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"].join(" ")}>
                {/* Image area */}
                <div className={`${op.cardBg} h-36 flex items-center justify-center rounded-xl mx-3 mt-3`}>
                  <div className={`w-14 h-14 rounded-full ${op.symbolBg} flex items-center justify-center text-2xl font-black ${op.symbolColor} shadow-lg transition-transform duration-500 group-hover:scale-110 group-hover:rotate-12`}>{op.symbol}</div>
                </div>

                {/* Content */}
                <div className="px-4 pt-4 pb-5">
                  <h3 className="text-lg font-bold text-zinc-900 mb-1">{op.title}</h3>
                  <p className="text-sm text-stone-500 leading-relaxed mb-1.5">
                    {op.description} <span className={`font-semibold italic ${op.exampleColor}`}>{op.example}</span>
                  </p>
                  <div className={`flex items-center gap-1 text-sm font-bold mt-3 ${op.ctaColor} transition-colors duration-200`}>
                    {op.ctaLabel} <span className="group-hover:translate-x-1 transition-transform duration-200 inline-block">›</span>
                  </div>
                </div>
              </button>
            ))}
          </div>

          {/* Bottom row: Division + Mixed */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
            {/* Division card */}
            <button onClick={() => openModal(lightOps[3])} style={{ transitionDelay: mounted ? "0ms" : "430ms" }} className={["group text-left rounded-2xl bg-white shadow-sm border-2 border-white/60", "hover:shadow-lg hover:-translate-y-1.5 hover:scale-[1.01] hover:border-zinc-100", "active:scale-[0.98] active:translate-y-0", "transition-all duration-300 ease-out focus:outline-none overflow-hidden", mounted ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"].join(" ")}>
              <div className={`${lightOps[3].cardBg} h-36 flex items-center justify-center rounded-xl mx-3 mt-3`}>
                <div className={`w-14 h-14 rounded-full ${lightOps[3].symbolBg} flex items-center justify-center text-2xl font-black ${lightOps[3].symbolColor} shadow-lg transition-transform duration-500 group-hover:scale-110 group-hover:rotate-12`}>{lightOps[3].symbol}</div>
              </div>
              <div className="px-4 pt-4 pb-5">
                <h3 className="text-lg font-bold text-zinc-900 mb-1">{lightOps[3].title}</h3>
                <p className="text-sm text-stone-500 leading-relaxed mb-1.5">
                  {lightOps[3].description} <span className={`font-semibold italic ${lightOps[3].exampleColor}`}>{lightOps[3].example}</span>
                </p>
                <div className={`flex items-center gap-1 text-sm font-bold mt-3 ${lightOps[3].ctaColor} transition-colors duration-200`}>
                  {lightOps[3].ctaLabel} <span className="group-hover:translate-x-1 transition-transform duration-200 inline-block">›</span>
                </div>
              </div>
            </button>

            {/* Mixed Mode dark card — spans 2 cols */}
            <button onClick={() => openModal(mixedOp)} style={{ transitionDelay: mounted ? "0ms" : "500ms" }} className={["group sm:col-span-2 relative text-left rounded-2xl bg-zinc-900 shadow-lg border-2 border-zinc-800", "hover:shadow-2xl hover:-translate-y-1.5 hover:scale-[1.005] hover:border-zinc-700", "active:scale-[0.98] active:translate-y-0", "transition-all duration-300 ease-out focus:outline-none overflow-hidden", "flex items-center gap-6 px-8 py-8", mounted ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"].join(" ")}>
              {/* Text content */}
              <div className="flex-1">
                <div className="inline-flex items-center gap-1.5 bg-orange-500/20 text-orange-400 text-xs font-bold uppercase tracking-widest px-3 py-1.5 rounded-full mb-4">⚡ Extreme Challenge</div>
                <h3 className="text-2xl font-extrabold text-white tracking-tight mb-2">Mixed Mode</h3>
                <p className="text-zinc-400 text-sm leading-relaxed mb-6 max-w-xs">Test your versatility with a chaotic blend of all operations. Only for the brave!</p>
                <div className="inline-flex items-center gap-2 bg-orange-500 hover:bg-orange-400 text-white font-bold text-sm px-6 py-3 rounded-full shadow-lg shadow-orange-500/30 transition-all duration-200 group-hover:shadow-orange-500/50 group-hover:scale-105">Enter Chaos 🚀</div>
              </div>

              {/* Decorative symbol grid */}
              <div className="hidden sm:grid grid-cols-2 gap-3 pr-2 opacity-60">
                {["+", "−", "×", "÷"].map((sym, k) => (
                  <div key={k} className="w-12 h-12 rounded-xl bg-zinc-800 flex items-center justify-center text-orange-400 font-black text-xl" style={{ animationDelay: `${k * 200}ms` }}>
                    {sym}
                  </div>
                ))}
              </div>
            </button>
          </div>
        </div>

        {/* Footer */}
        <p className="text-center text-xs text-stone-400 pb-8">© 2024 Mathasik. Making arithmetic magical.</p>
      </div>

      {/* Modal Overlay */}
      {modalOp && (
        <div onClick={closeModal} className={["fixed inset-0 z-50 flex items-center justify-center px-5", "bg-black/50 backdrop-blur-sm", "transition-all duration-300", modalVisible ? "opacity-100" : "opacity-0"].join(" ")}>
          <div onClick={(e) => e.stopPropagation()} className={["relative w-full max-w-md rounded-3xl p-8 shadow-2xl border", "transition-all duration-300", modalVisible ? "opacity-100 scale-100 translate-y-0" : "opacity-0 scale-95 translate-y-6", modalOp.dark ? "bg-zinc-900 border-zinc-700" : "bg-white border-zinc-100"].join(" ")}>
            {/* Close */}
            <button onClick={closeModal} className={["absolute top-4 right-4 w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold transition-colors duration-200", modalOp.dark ? "text-zinc-400 hover:bg-zinc-700 hover:text-white" : "text-stone-400 hover:bg-stone-100"].join(" ")}>
              ✕
            </button>

            {/* Icon */}
            <div className="flex justify-center mb-5">
              {modalOp.dark ? (
                <div className="w-20 h-20 rounded-full bg-orange-500/20 flex items-center justify-center text-4xl">🚀</div>
              ) : (
                <div className={`w-20 h-20 rounded-full ${modalOp.cardBg} flex items-center justify-center`}>
                  <div className={`w-12 h-12 rounded-full ${modalOp.symbolBg} flex items-center justify-center text-xl font-black text-white`}>{modalOp.symbol}</div>
                </div>
              )}
            </div>

            {/* Text */}
            <div className="text-center mb-7">
              <p className={`text-xs font-bold uppercase tracking-widest mb-2 ${modalOp.dark ? "text-orange-400" : modalOp.exampleColor}`}>Selected Operation</p>
              <h2 className={`text-2xl font-extrabold tracking-tight mb-3 ${modalOp.dark ? "text-white" : "text-zinc-900"}`}>{modalOp.title}</h2>
              <p className={`text-sm leading-relaxed ${modalOp.dark ? "text-zinc-300" : "text-stone-600"}`}>
                You are about to play arithmetic in <span className={`font-bold ${modalOp.dark ? "text-orange-400" : modalOp.exampleColor}`}>{modalOp.title} mode</span>. {modalOp.description}
              </p>
            </div>

            <div className={`w-full h-px mb-7 ${modalOp.dark ? "bg-zinc-700" : "bg-stone-100"}`} />

            {/* Actions */}
            <div className="flex gap-3">
              <button onClick={closeModal} className={["flex-1 py-3 rounded-2xl text-sm font-semibold transition-all duration-200 hover:scale-[1.02] active:scale-[0.98]", modalOp.dark ? "bg-zinc-700 text-zinc-200 hover:bg-zinc-600" : "bg-stone-100 text-stone-600 hover:bg-stone-200"].join(" ")}>
                Cancel
              </button>
              <Link 
                href={`/components/levels/noob/time?op=${modalOp.id}`} 
                className={[
                  "flex-2 py-3 rounded-2xl text-sm font-bold text-white transition-all duration-200 shadow-lg flex items-center justify-center", 
                  "hover:shadow-xl hover:scale-[1.02] hover:-translate-y-0.5 active:scale-[0.98]", 
                  modalOp.dark 
                    ? "bg-linear-to-r from-orange-500 to-red-500 shadow-orange-400/30" 
                    : modalOp.id === "addition" 
                      ? "bg-linear-to-r from-orange-400 to-orange-600 shadow-orange-300/40" 
                      : modalOp.id === "subtraction" 
                        ? "bg-linear-to-r from-blue-400 to-blue-600 shadow-blue-300/40" 
                        : modalOp.id === "multiplication" 
                          ? "bg-linear-to-r from-violet-500 to-purple-600 shadow-violet-300/40" 
                          : "bg-linear-to-r from-emerald-400 to-emerald-600 shadow-emerald-300/40"
                ].join(" ")}
              >
                Let&apos;s Play! →
              </Link>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
