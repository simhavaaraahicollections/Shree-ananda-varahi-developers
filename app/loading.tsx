import React from "react";
import { Loader2 } from "lucide-react";

export default function Loading() {
  return (
    <div className="min-h-[70vh] flex flex-col items-center justify-center space-y-4 bg-stone-950 text-stone-200">
      <div className="w-12 h-12 rounded-xl bg-amber-500/10 border border-amber-500/30 flex items-center justify-center text-amber-400 animate-pulse">
        <Loader2 className="w-6 h-6 animate-spin" />
      </div>
      <span className="text-xs font-serif tracking-widest text-amber-400 uppercase">
        Pinnacle Living Design Loading...
      </span>
    </div>
  );
}
