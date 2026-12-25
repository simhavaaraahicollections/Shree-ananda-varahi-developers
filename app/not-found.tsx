import React from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { ArrowLeft, Home } from "lucide-react";

export default function NotFound() {
  return (
    <div className="min-h-[75vh] flex flex-col items-center justify-center text-center px-4 bg-stone-950 text-stone-100 space-y-6">
      <div className="w-16 h-16 rounded-2xl bg-amber-500/10 border border-amber-500/30 flex items-center justify-center text-amber-400 font-serif text-2xl font-bold">
        404
      </div>
      <h1 className="text-4xl font-serif font-bold text-stone-100">Resonance Not Found</h1>
      <p className="text-stone-400 text-sm max-w-md font-light leading-relaxed">
        The architectural page or project case study you are searching for does not exist or may have been relocated.
      </p>
      <Button asChild variant="secondary" className="rounded-full">
        <Link href="/" className="gap-2">
          <Home className="w-4 h-4" />
          <span>Return to Home</span>
        </Link>
      </Button>
    </div>
  );
}
