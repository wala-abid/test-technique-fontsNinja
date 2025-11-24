import Link from "next/link";

export default function NotFound() {
  return (
    <div className="min-h-screen bg-background flex items-center justify-center">
      <div className="container mx-auto px-4 py-8">
        <div className="bg-card rounded-4xl p-12 text-center max-w-2xl mx-auto">
          <h2 className="text-6xl font-bold mb-4 text-foreground">404</h2>
          <h3 className="text-2xl font-semibold mb-4 text-foreground">
            Page introuvable
          </h3>
          <p className="text-muted-foreground mb-8">
            La page que vous recherchez n&apos;existe pas ou a été déplacée.
          </p>
          <Link
            href="/"
            className="inline-block px-6 py-3 bg-primary text-white rounded-lg font-medium hover:opacity-90 transition-opacity"
          >
            Retour à l&apos;accueil
          </Link>
        </div>
      </div>
    </div>
  );
}
