import { cn } from "@/lib/cn";
import type { ButtonHTMLAttributes } from "react";

type Variant = "primary" | "secondary" | "ghost" | "success" | "danger";
type Size = "sm" | "md" | "lg";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: Variant;
  size?: Size;
}

const styles: Record<Variant, string> = {
  primary:
    "bg-linear-to-r from-primary to-secondary text-white shadow-glow hover:brightness-110",
  secondary: "border border-line bg-elevated text-fg hover:bg-elevated/70",
  ghost: "text-muted hover:text-fg hover:bg-line",
  danger: "bg-danger/15 text-danger hover:bg-danger/25",
  success: "bg-success/15 text-success hover:bg-success/25",
};

const sizes: Record<Size, string> = {
  sm: "h-8 px-3 text-xs",
  md: "h-10 px-4 text-sm",
  lg: "h-12 px-6 text-base",
};

export const Button = ({
  variant = "primary",
  size = "md",
  className,

  ...rest
}: ButtonProps) => {
  return (
    <button
      className={cn(
        "inline-flex min-h-10 items-center justify-center gap-2 rounded-xl px-4 text-sm font-semibold cursor-pointer transition active:scale-98 disabled:opacity-50 disabled:cursor-not-allowed",
        styles[variant],
        sizes[size],
        className,
      )}
      {...rest}
    />
  );
};
