import { cn } from "@/lib/cn";

export function SkipLink() {
  return (
    <a
      href="#main-content"
      className={cn(
        "fixed left-4 top-4 z-[100] -translate-y-24 rounded-md bg-maroon-900 px-5 py-3 text-sm font-medium text-gold-300 shadow-lg transition-transform",
        "focus:translate-y-0 focus:outline-none focus:ring-2 focus:ring-gold-500 focus:ring-offset-2 focus:ring-offset-ivory-100"
      )}
    >
      Skip to main content
    </a>
  );
}
