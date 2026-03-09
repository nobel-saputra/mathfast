"use client";

import { useState, useEffect, useCallback, useRef, Suspense } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import html2canvas from "html2canvas";

type Question = {
  a: number;
  b: number;
  operator: "+" | "−" | "×" | "÷";
  answer: number;
};

function generateQuestion(): Question {
  const operators: ("+" | "−" | "×" | "÷")[] = ["+", "−", "×", "÷"];
  const op = operators[Math.floor(Math.random() * operators.length)];

  let a: number, b: number, answer: number;

  switch (op) {
    case "+":
      // Noob: 1-15
      a = Math.floor(Math.random() * 15) + 1;
      b = Math.floor(Math.random() * 15) + 1;
      answer = a + b;
      break;
    case "−":
      // Noob: 1-15, a >= b
      a = Math.floor(Math.random() * 15) + 1;
      b = Math.floor(Math.random() * 15) + 1;
      if (b > a) [a, b] = [b, a];
      answer = a - b;
      break;
    case "×":
      // Noob: 1-10
      a = Math.floor(Math.random() * 10) + 1;
      b = Math.floor(Math.random() * 10) + 1;
      answer = a * b;
      break;
    case "÷":
      // Noob: divisor 1-5, answer 1-5
      b = Math.floor(Math.random() * 5) + 1;
      answer = Math.floor(Math.random() * 5) + 1;
      a = b * answer;
      break;
    default:
      a = 1; b = 1; answer = 2;
  }

  return { a, b, operator: op, answer };
}

function generateChoices(answer: number): number[] {
  const choices = new Set<number>([answer]);
  while (choices.size < 9) {
    const offset = Math.floor(Math.random() * 10) + 1;
    const wrong = Math.random() > 0.5 ? answer + offset : Math.max(1, answer - offset);
    choices.add(wrong);
  }
  return [...choices].sort(() => Math.random() - 0.5);
}

const INITIAL_QUESTION: Question = { a: 1, b: 1, operator: "+", answer: 2 };

type AnswerState = "idle" | "correct" | "wrong";

export default function Page() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-[#FAF9F6] flex items-center justify-center font-['Sora',sans-serif] text-[#1E293B] font-black text-2xl">Loading...</div>}>
      <GamePlay />
    </Suspense>
  );
}

function GamePlay() {
  const router = useRouter();
  const [mounted, setMounted] = useState(false);
  const [question, setQuestion] = useState<Question>(INITIAL_QUESTION);
  const [choices, setChoices] = useState<number[]>([]);
  const [selected, setSelected] = useState<number | null>(null);
  const [answerState, setAnswerState] = useState<AnswerState>("idle");
  const [hintUsed, setHintUsed] = useState(false);
  const [, setHintChoice] = useState<number | null>(null);
  const [score, setScore] = useState(0);
  const [streak, setStreak] = useState(0);
  const [showResult, setShowResult] = useState(false);
  const [showGameOver, setShowGameOver] = useState(false);
  const [highScore, setHighScore] = useState(0);
  const [highStreak, setHighStreak] = useState(0);
  const [isNewHighScore, setIsNewHighScore] = useState(false);
  const [timeLeft, setTimeLeft] = useState<number | null>(null);
  const [initialTime, setInitialTime] = useState<number | null>(null);
  const [hintEliminatedChoices, setHintEliminatedChoices] = useState<number[]>([]);
  const modalRef = useRef<HTMLDivElement>(null);
  const searchParams = useSearchParams();

  const loadQuestion = useCallback((q: Question) => {
    setQuestion(q);
    setChoices(generateChoices(q.answer));
    setSelected(null);
    setAnswerState("idle");
    setHintUsed(false);
    setHintChoice(null);
    setShowResult(false);
  }, []);

  useEffect(() => {
    const timer = setTimeout(() => {
      setMounted(true);

      const savedHighScore = localStorage.getItem("math_noob_mixed_highscore");
      if (savedHighScore) setHighScore(parseInt(savedHighScore, 10));

      const savedHighStreak = localStorage.getItem("math_noob_mixed_highstreak");
      if (savedHighStreak) setHighStreak(parseInt(savedHighStreak, 10));

      const timeParam = searchParams.get("time");
      if (timeParam && timeParam !== "∞" && timeParam !== "nolimit") {
        const t = parseInt(timeParam, 10);
        setInitialTime(t);
        setTimeLeft(t);
      }

      loadQuestion(generateQuestion());
    }, 0);
    return () => clearTimeout(timer);
  }, [loadQuestion, searchParams]);

  const handleAnswer = useCallback(
    (choice: number) => {
      if (answerState !== "idle" || showGameOver) return;

      setSelected(choice);
      const { answer } = question;
      if (choice === answer) {
        setAnswerState("correct");
        setScore((s) => s + 1);
        setStreak((s) => s + 1);
        setTimeout(() => {
          setAnswerState("idle");
          loadQuestion(generateQuestion());
          if (initialTime !== null) setTimeLeft(initialTime);
        }, 1200);
      } else {
        const finalStreak = streak;
        setAnswerState("wrong");
        setStreak(0);
        setShowResult(true);
        setTimeout(() => {
          setScore((currentScore) => {
            if (currentScore > highScore) {
              setHighScore(currentScore);
              setIsNewHighScore(true);
              localStorage.setItem("math_noob_mixed_highscore", currentScore.toString());
            } else {
              setIsNewHighScore(false);
            }
            return currentScore;
          });
          if (finalStreak > highStreak) {
            setHighStreak(finalStreak);
            localStorage.setItem("math_noob_mixed_highstreak", finalStreak.toString());
          }
          setShowGameOver(true);
        }, 1000);
      }
    },
    [answerState, highScore, highStreak, initialTime, loadQuestion, question, showGameOver, streak]
  );

  useEffect(() => {
    if (timeLeft === null || showGameOver || answerState !== "idle") return;
    if (timeLeft <= 0) {
      setTimeout(() => handleAnswer(-1), 0);
      return;
    }
    const timer = setInterval(() => {
      setTimeLeft((prev) => (prev !== null ? prev - 1 : null));
    }, 1000);
    return () => clearInterval(timer);
  }, [timeLeft, showGameOver, answerState, handleAnswer]);

  const handlePlayAgain = () => {
    setScore(0);
    setStreak(0);
    setIsNewHighScore(false);
    setShowGameOver(false);
    if (initialTime !== null) setTimeLeft(initialTime);
    loadQuestion(generateQuestion());
  };

  const handleScreenshot = async () => {
    if (!modalRef.current) return;
    try {
      const canvas = await html2canvas(modalRef.current, {
        backgroundColor: "#ffffff",
        scale: 2,
        logging: false,
        useCORS: true,
      });
      const image = canvas.toDataURL("image/png");
      const link = document.createElement("a");
      link.href = image;
      link.download = `math-result-${score}-pts.png`;
      link.click();
    } catch (err) {
      console.error("Screenshot failed:", err);
    }
  };

  const handleReset = () => {
    setScore(0);
    setStreak(0);
    setAnswerState("idle");
    setHintUsed(false);
    setHintEliminatedChoices([]);
    if (initialTime !== null) setTimeLeft(initialTime);
    loadQuestion(generateQuestion());
  };

  const handleHint = () => {
    if (hintUsed || answerState !== "idle") return;
    setHintUsed(true);
    const wrongs = choices.filter((c) => c !== question.answer);
    const eliminated = wrongs.slice(0, 3);
    setHintChoice(null);
    setHintEliminatedChoices(eliminated);
  };

  const getCardStyle = (choice: number): string => {
    const isEliminated = hintUsed && hintEliminatedChoices.includes(choice);
    if (answerState === "idle") {
      if (isEliminated) return "opacity-30 cursor-not-allowed bg-white border-2 border-zinc-100 scale-95";
      return "bg-white border-2 border-zinc-100 hover:border-orange-300 hover:shadow-lg hover:-translate-y-1 hover:scale-[1.03] cursor-pointer active:scale-[0.97]";
    }
    if (choice === question.answer) return "bg-emerald-50 border-2 border-emerald-400 scale-[1.03] shadow-lg shadow-emerald-100";
    if (choice === selected) return "bg-red-50 border-2 border-red-400 scale-[0.97]";
    return "bg-white border-2 border-zinc-100 opacity-50";
  };

  const getNumberColor = (choice: number): string => {
    if (answerState === "idle") return "text-zinc-900";
    if (choice === question.answer) return "text-emerald-600";
    if (choice === selected) return "text-red-500";
    return "text-zinc-400";
  };

  return (
    <div className="min-h-screen bg-[#F5F1EB] flex flex-col">
      {/* Header */}
      <header className={`flex items-center justify-between px-4 sm:px-8 py-4 sm:py-5 transition-all duration-700 ${mounted ? "opacity-100 translate-y-0" : "opacity-0 -translate-y-4"}`}>
        <div className="flex items-center gap-2 sm:gap-2.5">
          <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-linear-to-br from-orange-400 to-red-500 flex items-center justify-center shadow-md shadow-orange-300/40">
            <span className="text-white text-base sm:text-lg">⭐</span>
          </div>
          <span className="text-lg sm:text-xl font-extrabold text-zinc-900 tracking-tight">Mathasik</span>
        </div>

        <div className="flex items-center gap-2 sm:gap-4">
          {streak >= 2 && <div className="hidden xs:flex items-center gap-1.5 bg-orange-100 text-orange-600 text-[10px] sm:text-xs font-bold px-2 sm:px-3 py-1 sm:py-1.5 rounded-full animate-pulse">🔥 {streak}</div>}
          <div className="text-xs sm:text-sm font-bold text-zinc-600 bg-white/70 px-3 sm:px-4 py-1.5 sm:py-2 rounded-full border border-zinc-100">
            <span className="hidden sm:inline">Score: </span>
            <span className="text-orange-500">{score}</span>
          </div>
          <button onClick={() => router.push("/components/levels/noob")} className="px-3 sm:px-5 py-1.5 sm:py-2.5 rounded-full bg-orange-500 hover:bg-orange-400 text-white text-xs sm:text-sm font-bold shadow-md shadow-orange-300/40 hover:shadow-lg transition-all duration-200 hover:-translate-y-0.5 active:translate-y-0 whitespace-nowrap">
            Quit
          </button>
        </div>
      </header>

      {/* Main */}
      <main className="flex-1 flex flex-col items-center px-6 pb-6 gap-6">
        {/* Timer */}
        {initialTime !== null && timeLeft !== null && (
          <div
            className="w-full max-w-md mt-2 sm:mt-4 flex flex-col items-center gap-2 sm:gap-3 transition-all duration-700 delay-100"
            style={{
              opacity: mounted ? 1 : 0,
              transform: mounted ? "translateY(0)" : "translateY(-10px)",
            }}>
            <div className={`text-3xl sm:text-4xl font-black tabular-nums transition-all duration-300 ${timeLeft <= 5 ? "text-red-500 animate-pulse scale-110" : "text-zinc-700"}`} style={{ fontFamily: "'Poppins', sans-serif" }}>
              {timeLeft}s
            </div>
            <div className="w-full h-2 sm:h-3 bg-white/20 rounded-full overflow-hidden border-2 border-white/10">
              <div className={`h-full transition-all duration-1000 ease-linear ${timeLeft <= 5 ? "bg-red-500" : "bg-linear-to-r from-orange-400 to-red-500"}`} style={{ width: `${(timeLeft / initialTime) * 100}%` }} />
            </div>
          </div>
        )}

        {/* Problem Card */}
        <div className={`w-full max-w-2xl bg-white rounded-3xl shadow-sm border border-zinc-100 px-6 sm:px-10 py-8 sm:py-10 text-center transition-all duration-700 delay-100 ${mounted ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"}`}>
          <p className="text-[10px] sm:text-xs font-bold uppercase tracking-[0.2em] text-stone-400 mb-4 sm:mb-5">Solve the Problem</p>
          <div
            key={`${question.a}-${question.operator}-${question.b}`}
            className="text-4xl sm:text-6xl md:text-8xl font-black text-zinc-900 tracking-tight leading-none"
            style={{
              fontFamily: "'Poppins', sans-serif",
              animation: "popIn 0.35s cubic-bezier(0.34,1.56,0.64,1)",
            }}>
            {question.a} {question.operator} {question.b} = ?
          </div>
          {showResult && <div className={`mt-4 sm:mt-5 text-xs sm:text-sm font-bold transition-all duration-300 ${answerState === "correct" ? "text-emerald-500" : "text-red-500"}`}>{answerState === "correct" ? "✓ Correct! " + (hintUsed ? "" : "+10 pts") : `✗ The answer was ${question.answer}`}</div>}
        </div>

        {/* Answer Grid */}
        <div className={`w-full max-w-2xl grid grid-cols-3 gap-3 sm:gap-4 transition-all duration-700 delay-200 ${mounted ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"}`}>
          {choices.map((choice, i) => (
            <button key={`${choice}-${i}`} onClick={() => handleAnswer(choice)} disabled={answerState !== "idle" || (hintUsed && hintEliminatedChoices.includes(choice))} style={{ animationDelay: `${i * 40}ms` }} className={["rounded-2xl h-24 sm:h-32 md:h-36 flex items-center justify-center", "transition-all duration-250 ease-out focus:outline-none shadow-sm", getCardStyle(choice)].join(" ")}>
              <span className={`text-2xl sm:text-4xl md:text-5xl font-black transition-colors duration-300 ${getNumberColor(choice)}`} style={{ fontFamily: "'Sora', sans-serif" }}>
                {choice}
              </span>
            </button>
          ))}
        </div>

        {/* Bottom Controls */}
        <div className={`flex items-center gap-6 sm:gap-10 mt-2 transition-all duration-700 delay-300 ${mounted ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"}`}>
          {[
            { label: "BACK", icon: "←", action: () => router.push("/levels/noob") },
            { label: "RESET", icon: "↺", action: handleReset },
            {
              label: "HINT",
              icon: "💡",
              action: handleHint,
              disabled: hintUsed || answerState !== "idle",
            },
          ].map(({ label, icon, action, disabled }) => (
            <button key={label} onClick={action} disabled={disabled} className={["flex flex-col items-center gap-1.5 sm:gap-2 group transition-all duration-200", disabled ? "opacity-30 cursor-not-allowed" : "cursor-pointer"].join(" ")}>
              <div className={["w-10 h-10 sm:w-12 sm:h-12 rounded-full border-2 flex items-center justify-center text-base sm:text-lg", "transition-all duration-200", disabled ? "border-orange-200 text-orange-300 bg-white" : "border-orange-300 text-orange-500 bg-white hover:bg-orange-50 hover:border-orange-400 hover:scale-110 group-active:scale-95"].join(" ")}>{icon}</div>
              <span className="text-[8px] sm:text-[10px] font-bold tracking-widest text-orange-400 uppercase">{label}</span>
            </button>
          ))}
        </div>
      </main>

      {/* ─── Game Over Modal ───────────────────────────────────────────────────── */}
      {showGameOver && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-5 sm:p-8 bg-black/40 backdrop-blur-sm" style={{ animation: "fadeIn 0.25s ease" }}>
          <div className="w-full max-w-lg max-h-full overflow-y-auto rounded-4xl sm:rounded-[2.5rem] shadow-2xl flex flex-col" style={{ backgroundColor: "#FAF9F6", animation: "scaleIn 0.3s cubic-bezier(0.34,1.56,0.64,1)" }}>
            {/* Screenshot Target */}
            <div ref={modalRef} className="flex flex-col items-center px-6 sm:px-8 pt-10 sm:pt-12 pb-4 sm:pb-6 rounded-t-4xl sm:rounded-t-[2.5rem]" style={{ backgroundColor: "#FAF9F6" }}>
              {/* Title */}
              <h2 className="text-4xl sm:text-5xl font-black mb-2 sm:mb-3" style={{ color: "#E87C24", fontFamily: "'Poppins', sans-serif" }}>
                Well Done!
              </h2>
              <p className="text-base sm:text-lg font-medium mb-8 sm:mb-12" style={{ color: "#64748B" }}>
                You completed the challenge
              </p>

              {/* Trophy */}
              <div className="relative mb-10 sm:mb-14">
                <div className="w-32 h-32 sm:w-44 sm:h-44 rounded-[1.75rem] sm:rounded-[2.25rem] flex items-center justify-center" style={{ backgroundColor: "#FFFFFF", boxShadow: "0 1px 3px 0 rgba(0, 0, 0, 0.1), 0 1px 2px 0 rgba(0, 0, 0, 0.06)", border: "1px solid rgba(244, 244, 245, 0.5)" }}>
                  <div className="text-5xl sm:text-7xl">🏆</div>
                </div>
                {isNewHighScore && (
                  <div className="absolute -bottom-4 left-1/2 -translate-x-1/2 px-5 py-1.5 rounded-2xl text-xs sm:text-sm font-bold whitespace-nowrap" style={{ backgroundColor: "#E87C24", color: "#FFFFFF", boxShadow: "0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05)" }}>
                    New High Score!
                  </div>
                )}
              </div>

              {/* Score Cards */}
              <div className="w-full flex flex-col sm:flex-row gap-3 sm:gap-4 mb-4 sm:mb-6">
                {/* Total Score */}
                <div className="flex-1 rounded-3xl py-5 sm:py-7 px-5 sm:px-6 text-center flex flex-col justify-center items-center" style={{ backgroundColor: "#E87C24", boxShadow: "0 10px 15px -3px rgba(232, 124, 36, 0.2)" }}>
                  <p className="text-[9px] sm:text-[10px] font-bold uppercase tracking-widest mb-1" style={{ color: "rgba(255, 255, 255, 0.8)" }}>
                    Total Score
                  </p>
                  <div className="text-4xl sm:text-5xl font-black flex items-baseline gap-1" style={{ color: "#FFFFFF", fontFamily: "'Poppins', sans-serif" }}>
                    {score}
                    <span className="text-lg sm:text-xl opacity-90">pts</span>
                  </div>
                </div>

                {/* Stats */}
                <div className="flex-1 sm:flex-[1.5] rounded-3xl p-5 sm:p-6 flex flex-col justify-center gap-3 sm:gap-4" style={{ backgroundColor: "#FFFFFF", boxShadow: "0 1px 3px 0 rgba(0, 0, 0, 0.1), 0 1px 2px 0 rgba(0, 0, 0, 0.06)", border: "1px solid rgba(244, 244, 245, 0.5)" }}>
                  <div className="flex items-center gap-3">
                    <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-full flex items-center justify-center text-lg sm:text-xl shrink-0" style={{ backgroundColor: "#FFF7ED", color: "#F97316", boxShadow: "inset 0 2px 4px 0 rgba(0, 0, 0, 0.06)" }}>
                      ⚡
                    </div>
                    <div>
                      <div className="flex items-baseline gap-2">
                        <p className="text-[9px] sm:text-[10px] font-bold uppercase tracking-widest leading-none" style={{ color: "#94A3B8" }}>
                          Last Streak
                        </p>
                        <p className="text-lg sm:text-xl font-bold leading-none" style={{ color: "#18181B" }}>
                          {streak}
                        </p>
                      </div>
                      <div className="flex items-baseline gap-2 mt-1">
                        <p className="text-[7px] sm:text-[8px] font-bold uppercase tracking-widest leading-none" style={{ color: "#CBD5E1" }}>
                          Best
                        </p>
                        <p className="text-[10px] sm:text-xs font-bold leading-none" style={{ color: "#64748B" }}>
                          {highStreak}
                        </p>
                      </div>
                    </div>
                  </div>
                  <div className="w-full h-px" style={{ backgroundColor: "#F4F4F5" }} />
                  <div className="flex items-center gap-3">
                    <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-full flex items-center justify-center text-lg shrink-0" style={{ backgroundColor: "#FFF7ED", color: "#F97316", boxShadow: "inset 0 2px 4px 0 rgba(0, 0, 0, 0.06)" }}>
                      🎓
                    </div>
                    <div>
                      <p className="text-[9px] sm:text-[10px] font-bold uppercase tracking-widest mb-0.5" style={{ color: "#94A3B8" }}>
                        Difficulty
                      </p>
                      <p className="text-lg sm:text-xl font-bold leading-none" style={{ color: "#18181B" }}>
                        Noob
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Action Buttons (Excluded from screenshot) */}
            <div className="w-full flex flex-col gap-3 px-6 sm:px-8 pb-8 sm:pb-10 rounded-b-4xl sm:rounded-b-[2.5rem]" style={{ backgroundColor: "#FAF9F6" }}>
              <button onClick={handleScreenshot} className="w-full py-3.5 rounded-2xl font-bold text-base flex items-center justify-center gap-2 text-white transition-all duration-200 hover:brightness-105 active:scale-[0.98] shadow-lg" style={{ backgroundColor: "#E87C24" }}>
                <span className="text-lg">📸</span> Take Screenshot
              </button>
              <button onClick={handlePlayAgain} className="w-full py-3.5 rounded-2xl font-bold text-base flex items-center justify-center gap-2 text-white transition-all duration-200 hover:brightness-105 active:scale-[0.98] shadow-lg" style={{ backgroundColor: "#E87C24" }}>
                <span className="text-lg">↺</span> Play Again
              </button>
              <button onClick={() => router.push("/components/levels/noob")} className="w-full py-3.5 rounded-2xl font-bold text-base flex items-center justify-center gap-2 transition-all duration-200 hover:brightness-105 active:scale-[0.98]" style={{ backgroundColor: "#F3E8D9", color: "#A87C4F" }}>
                <span className="text-lg">☰</span> Back to Arithmetics
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Keyframe animations */}
      <style>{`
        @keyframes popIn {
          from { transform: scale(0.85); opacity: 0; }
          to   { transform: scale(1);    opacity: 1; }
        }
        @keyframes fadeIn {
          from { opacity: 0; }
          to   { opacity: 1; }
        }
        @keyframes scaleIn {
          from { transform: scale(0.93); opacity: 0; }
          to   { transform: scale(1);    opacity: 1; }
        }
      `}</style>
    </div>
  );
}
