import { ShieldAlert, TriangleAlert, Lock } from "lucide-react";

export default function WarningScreen({ onContinue }: { onContinue: () => void }) {
  return (
    <div className="relative min-h-screen overflow-hidden bg-neutral-950 flex items-center justify-center p-4">
      <style>{`
        @keyframes stripes { from { background-position: 0 0; } to { background-position: 113px 0; } }
        @keyframes pulseGlow { 0%,100% { box-shadow: 0 0 0 0 rgba(239,68,68,.65), 0 0 60px rgba(239,68,68,.35);} 50% { box-shadow: 0 0 0 18px rgba(239,68,68,0), 0 0 110px rgba(239,68,68,.6);} }
        @keyframes blink { 0%,100% { opacity: 1 } 50% { opacity: .35 } }
        .hazard { background-image: repeating-linear-gradient(-45deg,#facc15 0 20px,#111 20px 40px); background-size: 113px 100%; animation: stripes 2.2s linear infinite; }
      `}</style>

      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(239,68,68,0.25),transparent_65%)]" />

      <div
        className="relative w-full max-w-3xl rounded-3xl bg-neutral-900 border-2 border-red-500 overflow-hidden"
        style={{ animation: "pulseGlow 2s ease-in-out infinite" }}
      >
        <div className="hazard h-5" />
        <div className="px-6 sm:px-12 py-10 text-center">
          <div className="flex items-center justify-center gap-2 text-white/70 text-sm font-semibold tracking-widest mb-6">
            <span className="inline-flex items-center justify-center w-7 h-7 rounded-md bg-[#0057ff] text-white font-extrabold">Bē</span>
            BEHANCE MESSAGES
          </div>

          <div className="mx-auto w-24 h-24 rounded-full bg-red-600 flex items-center justify-center mb-6" style={{ animation: "blink 1.2s ease-in-out infinite" }}>
            <TriangleAlert className="w-14 h-14 text-white" strokeWidth={2.4} />
          </div>

          <h1 className="text-yellow-300 font-black uppercase tracking-tight text-4xl sm:text-6xl leading-none">Warning</h1>

          <p className="mt-6 text-white font-extrabold text-2xl sm:text-4xl leading-tight">
            Financial transactions take place here.
          </p>
          <p className="mt-4 text-red-400 font-black uppercase text-xl sm:text-3xl leading-tight">
            All conversations must be kept strictly secret.
          </p>

          <div className="mt-6 flex flex-wrap items-center justify-center gap-3 text-sm text-neutral-300">
            <span className="inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-2"><Lock className="w-4 h-4" /> Do not share screenshots</span>
            <span className="inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-2"><ShieldAlert className="w-4 h-4" /> Do not forward messages</span>
          </div>

          <button
            onClick={onContinue}
            className="mt-10 w-full rounded-2xl bg-red-600 hover:bg-red-500 active:scale-[0.99] transition px-6 py-5 text-white font-bold text-base sm:text-xl shadow-lg shadow-red-900/50 border border-red-300/40 cursor-pointer"
          >
            I understand, and I will keep all conversations secret
          </button>
        </div>
        <div className="hazard h-5" />
      </div>
    </div>
  );
}
