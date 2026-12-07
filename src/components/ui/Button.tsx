import { cn } from "@/lib/cn";
import type { ButtonHTMLAttributes } from "react";

type Variant = "primary" | "ghost" | "danger";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: Variant;
}

const styles: Record<Variant, string> = {
  primary:
    "bg-linear-to-r from-primary to-secondary text-white hover:shadow-glow",
  ghost: "bg-elevated text-fg hover:bg-line",
  danger: "bg-danger/15 text-danger hover:bg-danger/25",
};

export const Button = ({
  variant = "primary",
  className,
  ...rest
}: ButtonProps) => {
  return (
    <button
      className={cn(
        "inline-flex min-h-10 items-center justify-center gap-2 rounded-xl px-4 text-sm font-semibold transition active:scale-98 disabled:opacity-50",
        styles[variant],
        className,
      )}
      {...rest}
    />
  );
};
