import { cn } from "@/lib/utils";

interface BadgeProps {
  children: React.ReactNode;
  className?: string;
  variant?: "primary" | "secondary" | "outline";
}

export function Badge({ children, className, variant = "primary" }: BadgeProps) {
  const styles = {
    primary: "bg-primary-100 text-primary-800",
    secondary: "bg-secondary-300 text-ink",
    outline: "border border-ink/15 text-ink/70",
  } as const;

  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full px-3 py-1 text-xs font-semibold uppercase tracking-wide",
        styles[variant],
        className
      )}
    >
      {children}
    </span>
  );
}
