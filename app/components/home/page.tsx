"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";

type Level = {
  id: string;
  title: string;
  description: string;
  emoji?: string;
  image?: string;
  bgColor: string;
  borderColor: string;
  hoverBorder: string;
  iconBg: string;
  accentBar: string;
  dark: boolean;
  modalAccent: string;
  modalBtnBg: string;
  modalBtnShadow: string;
};

const levels: Level[] = [
  {
    id: "noob",
    title: "Noob",
    description: "Learning the ropes and basic counting.",
    image: "/noob.png",
    bgColor: "bg-white/80",
    borderColor: "border-white/80",
    hoverBorder: "hover:border-emerald-300",
    iconBg: "bg-emerald-100",
    accentBar: "bg-emerald-400",
    dark: false,
    modalAccent: "text-emerald-500",
    modalBtnBg: "bg-gradient-to-r from-emerald-400 to-emerald-600",
    modalBtnShadow: "shadow-emerald-300/50",
  },
  {
    id: "easy",
    title: "Easy",
    description: "A gentle start with basic arithmetic.",
    image: "/noob.png",
    bgColor: "bg-white/80",
    borderColor: "border-white/80",
    hoverBorder: "hover:border-yellow-300",
    iconBg: "bg-yellow-100",
    accentBar: "bg-yellow-400",
    dark: false,
    modalAccent: "text-yellow-500",
    modalBtnBg: "bg-gradient-to-r from-yellow-400 to-amber-500",
    modalBtnShadow: "shadow-yellow-300/50",
  },
  {
    id: "medium",
    title: "Medium",
    description: "Starting to get serious.",
    image: "/noob.png",
    bgColor: "bg-white/80",
    borderColor: "border-white/80",
    hoverBorder: "hover:border-red-300",
    iconBg: "bg-red-100",
    accentBar: "bg-red-400",
    dark: false,
    modalAccent: "text-red-500",
    modalBtnBg: "bg-gradient-to-r from-red-400 to-red-600",
    modalBtnShadow: "shadow-red-300/50",
  },
  {
    id: "hard",
    title: "Hard",
    description: "The real challenge begins here.",
    image: "/noob.png",
    bgColor: "bg-white/80",
    borderColor: "border-white/80",
    hoverBorder: "hover:border-violet-300",
    iconBg: "bg-violet-100",
    accentBar: "bg-violet-400",
    dark: false,
    modalAccent: "text-violet-500",
    modalBtnBg: "bg-gradient-to-r from-violet-500 to-purple-600",
    modalBtnShadow: "shadow-violet-300/50",
  },
  {
    id: "nightmare",
    title: "Nightmare",
    description: "True difficulty for the brave souls.",
    image: "/noob.png",
    bgColor: "bg-white/80",
    borderColor: "border-white/80",
    hoverBorder: "hover:border-pink-300",
    iconBg: "bg-pink-100",
    accentBar: "bg-pink-400",
    dark: false,
    modalAccent: "text-pink-500",
    modalBtnBg: "bg-gradient-to-r from-pink-500 to-rose-600",
    modalBtnShadow: "shadow-pink-300/50",
  },
  {
    id: "genius",
    title: "Only Genius",
    description: "Mathematical godhood awaits you.",
    image: "/noob.png",
    bgColor: "bg-zinc-900",
    borderColor: "border-orange-500/30",
    hoverBorder: "hover:border-orange-400",
    iconBg: "bg-orange-500/20",
    accentBar: "bg-gradient-to-r from-orange-400 to-red-500",
    dark: true,
    modalAccent: "text-orange-500",
    modalBtnBg: "bg-gradient-to-r from-orange-500 to-red-500",
    modalBtnShadow: "shadow-orange-300/50",
  },
];

export default function Mathasik() {
  const router = useRouter();
  const [mounted, setMounted] = useState(false);
  const [modalLevel, setModalLevel] = useState<Level | null>(null);
  const [modalVisible, setModalVisible] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (modalLevel) {
      const t = setTimeout(() => setModalVisible(true), 10);
      return () => clearTimeout(t);
    }
  }, [modalLevel]);

  const openModal = (level: Level) => {
    setModalVisible(false);
    setModalLevel(level);
  };

  const closeModal = () => {
    setModalVisible(false);
    setTimeout(() => setModalLevel(null), 300);
  };

  return (
    <div className="min-h-screen bg-[#FFD45A] relative overflow-hidden">
      {/* Decorative blobs */}
      <div className="absolute -top-20 -right-20 w-72 h-72 rounded-full bg-yellow-200 opacity-40 blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 -left-15 w-64 h-64 rounded-full bg-red-200 opacity-30 blur-3xl pointer-events-none" />
      <div className="absolute top-1/2 left-[8%] w-48 h-48 rounded-full bg-emerald-200 opacity-25 blur-3xl pointer-events-none" />

      {/* Header */}
      <header className={`flex justify-center items-center px-10 pt-7 relative transition-all duration-700 ${mounted ? "opacity-100 translate-y-0" : "opacity-0 -translate-y-4"}`}>
        <div className="flex items-center gap-2.5">
          <div className="w-10 h-10 rounded-full bg-linear-to-br from-orange-400 to-red-500 flex items-center justify-center shadow-lg shadow-orange-300/50">
            <span className="text-lg">⭐</span>
          </div>
          <span className="text-2xl font-extrabold text-zinc-900 tracking-tight">Calculex</span>
        </div>
        <button className="absolute right-10 top-7 w-10 h-10 rounded-full border-2 border-orange-400/40 flex items-center justify-center text-orange-500 font-bold text-base hover:bg-orange-100/60 transition-colors duration-200">?</button>
      </header>

      {/* Hero */}
      <div className="text-center px-5 pt-12 pb-10">
        <h1 className={`text-5xl md:text-6xl font-extrabold tracking-tight leading-tight mb-4 transition-all duration-700 delay-100 ${mounted ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"}`}>
          <span className="text-zinc-900">Welcome to </span>
          <span className="text-orange-500">Mathasik</span>
        </h1>
        <p className={`text-base md:text-lg text-[#212529] max-w-md mx-auto leading-relaxed transition-all duration-700 delay-200 ${mounted ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"}`}>Sharpen your brain with arithmetic practice every day :)</p>
      </div>

      {/* Level Section */}
      <div className="max-w-4xl mx-auto px-6 pb-20">
        <div className={`text-center mb-9 transition-all duration-700 delay-300 ${mounted ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"}`}>
          <h2 className="text-xl md:text-2xl font-bold text-zinc-900 tracking-tight">Choose Your Level</h2>
          <div className="w-12 h-1 bg-linear-to-r from-orange-400 to-red-500 rounded-full mx-auto mt-2.5" />
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {levels.map((level, i) => {
            const delayMs = 150 + i * 80;
            return (
              <button key={level.id} onClick={() => openModal(level)} style={{ transitionDelay: mounted ? "0ms" : `${delayMs}ms` }} className={["group relative text-left rounded-2xl p-6 border-2 backdrop-blur-sm", "transition-all duration-300 ease-out", "hover:-translate-y-2 hover:scale-[1.02] hover:shadow-xl", "active:scale-[0.98] active:translate-y-0 active:duration-100", "focus:outline-none cursor-pointer", level.bgColor, level.borderColor, level.hoverBorder, "shadow-md", mounted ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"].join(" ")}>
                {/* Sparkles for genius card */}
                {level.dark && (
                  <div className="absolute top-4 right-4 flex gap-1">
                    {["✦", "✦", "✦"].map((s, j) => (
                      <span key={j} className="text-orange-400 text-sm animate-pulse" style={{ animationDelay: `${j * 300}ms` }}>
                        {s}
                      </span>
                    ))}
                  </div>
                )}

                {/* Icon — DIPERBESAR: w-32 h-32 (dari w-20 h-20) */}
                <div className="flex justify-center mb-5">
                  <div className={["w-32 h-32 flex items-center justify-center", "transition-transform duration-500 group-hover:scale-110 group-hover:-rotate-6"].join(" ")}>{level.image ? <Image src={level.image} alt={level.title} width={128} height={128} className="object-contain drop-shadow-md" /> : level.emoji}</div>
                </div>

                {/* Text */}
                <h3 className={`text-lg font-bold tracking-tight mb-1.5 ${level.dark ? "text-white" : "text-zinc-900"}`}>{level.title}</h3>
                <p className={`text-sm leading-relaxed ${level.dark ? "text-zinc-400" : "text-stone-500"}`}>{level.description}</p>

                {/* Bottom accent bar */}
                <div className={["mt-5 h-1 rounded-full", level.dark ? "bg-orange-500/20 group-hover:bg-orange-400/60" : "bg-black/5 group-hover:bg-black/10", "transition-all duration-300"].join(" ")} />
              </button>
            );
          })}
        </div>
      </div>

      {/* Modal Overlay */}
      {modalLevel && (
        <div onClick={closeModal} className={["fixed inset-0 z-50 flex items-center justify-center px-5", "bg-black/50 backdrop-blur-sm", "transition-all duration-300", modalVisible ? "opacity-100" : "opacity-0"].join(" ")}>
          {/* Modal Box */}
          <div onClick={(e) => e.stopPropagation()} className={["relative w-full max-w-md rounded-3xl p-8 shadow-2xl", "transition-all duration-300", modalVisible ? "opacity-100 scale-100 translate-y-0" : "opacity-0 scale-95 translate-y-6", modalLevel.dark ? "bg-zinc-900 border border-orange-500/20" : "bg-white border border-white"].join(" ")}>
            {/* Close button */}
            <button onClick={closeModal} className={["absolute top-4 right-4 w-8 h-8 rounded-full flex items-center justify-center", "text-sm font-bold transition-colors duration-200", modalLevel.dark ? "text-zinc-400 hover:bg-zinc-700 hover:text-white" : "text-stone-400 hover:bg-stone-100 hover:text-stone-700"].join(" ")}>
              ✕
            </button>

            {/* Modal Icon — tetap w-32 h-32 */}
            <div className="flex justify-center mb-5">
              <div className="w-32 h-32 flex items-center justify-center">{modalLevel.image ? <Image src={modalLevel.image} alt={modalLevel.title} width={128} height={128} className="object-contain drop-shadow-xl" /> : modalLevel.emoji}</div>
            </div>

            {/* Content */}
            <div className="text-center mb-7">
              <p className={`text-sm font-semibold uppercase tracking-widest mb-2 ${modalLevel.modalAccent}`}>Selected Mode</p>
              <h2 className={`text-2xl font-extrabold tracking-tight mb-4 ${modalLevel.dark ? "text-white" : "text-zinc-900"}`}>{modalLevel.title}</h2>
              <p className={`text-base leading-relaxed ${modalLevel.dark ? "text-zinc-300" : "text-stone-600"}`}>
                You are about to play arithmetic in <span className={`font-bold ${modalLevel.modalAccent}`}>{modalLevel.title} mode</span>. {modalLevel.description}
              </p>
            </div>

            {/* Divider */}
            <div className={`w-full h-px mb-7 ${modalLevel.dark ? "bg-zinc-700" : "bg-stone-100"}`} />

            {/* Actions */}
            <div className="flex gap-3">
              <button onClick={closeModal} className={["flex-1 py-3 rounded-2xl text-sm font-semibold transition-all duration-200", "hover:scale-[1.02] active:scale-[0.98]", modalLevel.dark ? "bg-zinc-700 text-zinc-200 hover:bg-zinc-600" : "bg-stone-100 text-stone-600 hover:bg-stone-200"].join(" ")}>
                Cancel
              </button>
              <button onClick={() => router.push(`/components/levels/${modalLevel.id}`)} className={["flex-2 py-3 rounded-2xl text-sm font-bold text-white transition-all duration-200", "shadow-lg hover:shadow-xl hover:scale-[1.02] hover:-translate-y-0.5 active:scale-[0.98]", modalLevel.modalBtnBg, modalLevel.modalBtnShadow].join(" ")}>
                Let&apos;s Play! →
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
