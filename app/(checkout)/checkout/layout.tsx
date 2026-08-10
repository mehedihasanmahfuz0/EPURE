import Link from "next/link";

export default function CheckoutLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex min-h-screen flex-col bg-surface">
      <header className="border-b border-border bg-background">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6">
          <Link href="/" className="font-display text-xl font-bold tracking-tight text-ink">
            ÉPURE
          </Link>
          <Link
            href="/cart"
            className="text-sm font-medium text-ink-muted transition-colors hover:text-accent"
          >
            Back to bag
          </Link>
        </div>
      </header>
      <main className="flex-1">{children}</main>
      <footer className="border-t border-border bg-background">
        <p className="mx-auto max-w-6xl px-4 py-4 text-center text-xs text-ink-muted">
          Secure checkout · Powered by ÉPURE
        </p>
      </footer>
    </div>
  );
}