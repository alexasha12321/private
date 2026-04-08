import { cn } from "@/lib/utils";

interface LoaderProps {
  size?: "sm" | "md" | "lg";
  className?: string;
  label?: string;
}

export function Loader({ size = "md", className, label }: LoaderProps) {
  return (
    <div className={cn("flex flex-col items-center justify-center gap-3", className)}>
      <div
        className={cn(
          "animate-spin rounded-full border-2 border-zinc-700 border-t-blue-500",
          size === "sm" && "h-4 w-4",
          size === "md" && "h-8 w-8",
          size === "lg" && "h-12 w-12"
        )}
      />
      {label && <p className="text-sm text-zinc-400">{label}</p>}
    </div>
  );
}

export function SkeletonCard() {
  return (
    <div className="rounded-xl border border-zinc-800 bg-zinc-900 p-4 animate-pulse">
      <div className="flex items-center justify-between mb-3">
        <div className="h-4 w-16 rounded bg-zinc-800" />
        <div className="h-4 w-12 rounded bg-zinc-800" />
      </div>
      <div className="h-7 w-28 rounded bg-zinc-800 mb-2" />
      <div className="h-4 w-20 rounded bg-zinc-800" />
    </div>
  );
}

export function SkeletonBlock({ className }: { className?: string }) {
  return (
    <div className={cn("rounded bg-zinc-800 animate-pulse", className)} />
  );
}
