import { cn } from "@/lib/cn";
import { Eye, EyeOff } from "lucide-react";
import { forwardRef, useId, useState, type InputHTMLAttributes } from "react";

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
  password?: boolean;
}

const Input = forwardRef<HTMLInputElement, InputProps>(
  ({ label, error, password, className, id, ...rest }, ref) => {
    const auto = useId();
    const inputId = id ?? auto;
    const errorId = `${inputId}-error`;
    const [showPassword, setShowPassword] = useState(true);

    return (
      <div>
        <label htmlFor={inputId} className="block text-muted text-sm">
          {label}
        </label>

        <div className={password ? "relative" : ""}>
          <input
            ref={ref}
            id={id}
            type={showPassword ? "text" : "password"}
            className={cn(
              "mt-1 min-h-10 w-full text-sm rounded-xl border border-line bg-bg-2 px-3 text-fg placeholder:text-muted focus:border-primary",
              error && "border-danger",
              password && "pr-10",
              className,
            )}
            {...rest}
          />
          {password && (
            <button
              type="button"
              onMouseDown={(e) => e.preventDefault()}
              onClick={() => setShowPassword((s) => !s)}
              className="absolute right-4 top-1/2 -translate-y-1/3 text-muted opacity-70 hover:opacity-100"
            >
              {showPassword ? <EyeOff size={14} /> : <Eye size={14} />}
            </button>
          )}
        </div>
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
