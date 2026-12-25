"use client";

import React, { useEffect } from "react";
import { Button } from "@/components/ui/button";
import { RefreshCw, AlertTriangle } from "lucide-react";

export default function ErrorBoundary({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error("Application error boundary triggered:", error);
  }, [error]);

  return (
    <div className="min-h-[75vh] flex flex-col items-center justify-center text-center px-4 bg-stone-950 text-stone-100 space-y-6">
      <div className="w-16 h-16 rounded-2xl bg-rose-500/10 border border-rose-500/30 flex items-center justify-center text-rose-400 font-serif">
        <AlertTriangle className="w-8 h-8" />
      </div>
      <h1 className="text-3xl font-serif font-bold text-stone-100">Something Went Wrong</h1>
      <p className="text-stone-400 text-sm max-w-md font-light">
        A temporary error occurred while processing your request. Please try refreshing the view.
      </p>
      <Button onClick={() => reset()} variant="secondary" className="rounded-full gap-2">
        <RefreshCw className="w-4 h-4" />
        <span>Try Again</span>
      </Button>
    </div>
  );
}
