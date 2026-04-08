import { cn } from "@/lib/utils";

interface BadgeProps {
  children: React.ReactNode;
  variant?: "positive" | "negative" | "neutral" | "blue";
  className?: string;
}

export function Badge({ children, variant = "neutral", className }: BadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full px-2 py-0.5 text-xs font-medium",
        variant === "positive" && "bg-emerald-500/15 text-emerald-400",
        variant === "negative" && "bg-red-500/15 text-red-400",
        variant === "neutral" && "bg-zinc-700 text-zinc-300",
        variant === "blue" && "bg-blue-500/15 text-blue-400",
        className
      )}
    >
      {children}
    </span>
  );
}
