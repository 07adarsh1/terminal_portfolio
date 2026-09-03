import Link from "next/link";
import { Terminal } from "lucide-react";

export default function NotFound() {
  return (
    <main className="min-h-screen bg-[#080808] text-[#F2F2F2] flex items-center justify-center p-4 font-mono">
      <div className="w-full max-w-md p-6 bg-[#0D0D0D] border border-[#242424] rounded-sm space-y-4 text-center">
        <div className="flex justify-center text-[#FB7185]">
          <Terminal className="w-8 h-8" />
        </div>
        <div className="text-xl font-bold text-[#FB7185]">404: RESOURCE NOT FOUND</div>
        <p className="text-xs text-[#A1A1A1] leading-relaxed">
          The requested route does not exist in the simulated filesystem.
        </p>
        <div className="pt-2">
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold rounded-sm border border-[#242424] bg-[#080808] text-[#C8FF00] hover:border-[#C8FF00] transition-colors"
          >
            [ RETURN TO TERMINAL ]
          </Link>
        </div>
      </div>
    </main>
  );
}
