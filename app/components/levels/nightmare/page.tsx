import Link from "next/link";

export default function Page() {
  return (
    <div className="min-h-screen bg-[#F2EFE9] flex flex-col items-center justify-center p-8 text-center text-zinc-900">
      <h1 className="text-4xl font-black mb-4 tracking-tight">Coming Soon!</h1>
      <p className="text-stone-500 mb-8 max-w-sm">
        This difficulty level is being forged in the fiery depths of mathematics. Check back later!
      </p>
      <Link 
        href="/" 
        className="px-6 py-3 rounded-full bg-orange-500 text-white font-bold hover:bg-orange-600 transition-colors shadow-lg shadow-orange-500/30"
      >
        ← Back Home
      </Link>
    </div>
  );
}
