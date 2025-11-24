"use client";

import Link from "next/link";
import { useEffect } from "react";

interface ErrorProps {
  error: Error & { digest?: string };
  reset: () => void;
}

export default function Error({ error, reset }: ErrorProps) {
  useEffect(() => {
    console.error("Application error:", error);
  }, [error]);

  return (
    <div className="min-h-screen bg-background flex items-center justify-center">
      <div className="container mx-auto px-4 py-8">
        <div className="bg-card rounded-4xl p-12 text-center max-w-2xl mx-auto">
          <h2 className="text-3xl font-bold mb-4 text-foreground">
            Oops! Une erreur est survenue
          </h2>
          <p className="text-muted-foreground mb-8">
            Impossible de charger les polices. Veuillez réessayer.
          </p>
          <div className="flex gap-4 justify-center">
            <button
              onClick={reset}
              className="px-6 py-3 bg-primary text-white rounded-lg font-medium hover:opacity-90 transition-opacity"
            >
              Réessayer
            </button>
            <Link
              href="/"
              className="px-6 py-3 bg-card text-muted-foreground rounded-lg font-medium hover:opacity-90 transition-colors"
            >
              Retour à l&apos;accueil
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
