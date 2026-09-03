export default function Loading() {
  return (
    <div className="min-h-screen bg-[#080808] flex items-center justify-center font-mono text-xs text-[#C8FF00]">
      <div className="flex items-center gap-2">
        <span className="w-2 h-2 rounded-full bg-[#C8FF00] animate-ping" />
        <span>INITIALIZING TERMINAL BUFFER...</span>
      </div>
    </div>
  );
}
