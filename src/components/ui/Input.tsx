import { cn } from "@/lib/cn";
import { forwardRef, useId, type InputHTMLAttributes } from "react";

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
}

const Input = forwardRef<HTMLInputElement, InputProps>(
  ({ label, error, className, id, ...rest }, ref) => {
    const auto = useId();
    const inputId = id ?? auto;
    const errorId = `${inputId}-error`;

    return (
      <div>
        <label htmlFor={inputId} className="block text-muted text-sm">
          {label}
        </label>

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
        {error && (
          <p id={errorId} className="mt-1 block text-xs text-danger">
            {error}
          </p>
        )}
      </div>
    );
  },
);

export default Input;
Input.displayName = "Input";
