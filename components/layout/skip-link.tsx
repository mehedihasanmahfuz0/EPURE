import Link from "next/link";

export function SkipLink() {
  return (
    <Link
      href="#main-content"
      className="fixed left-4 top-4 z-[100] -translate-y-24 rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-fg shadow-card transition-transform focus:translate-y-0"
    >
      Skip to content
    </Link>
  );
}