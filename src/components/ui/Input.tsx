import { cn } from "@/lib/cn";
import { forwardRef, type InputHTMLAttributes } from "react";

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
}

const Input = forwardRef<HTMLInputElement, InputProps>(
  ({ label, error, className, id, ...rest }, ref) => (
    <label className="block text-muted text-sm">
      {label}
      <input
        ref={ref}
        id={id}
        className={cn(
          "mt-1 min-h-10 w-full text-sm rounded-xl border border-line bg-bg-2 px-3 text-fg placeholder:text-muted focus:border-primary",
          error && "border-danger",
          className,
        )}
        {...rest}
      />
      {error && <span className="mt-1 block text-xs text-danger">{error}</span>}
    </label>
  ),
);

export default Input;
Input.displayName = "Input";
