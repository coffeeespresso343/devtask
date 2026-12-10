import { cn } from "@/lib/cn";
import { fieldClass } from "@/lib/styles";
import { ChevronDown } from "lucide-react";

interface SelectOption<T extends string = string> {
  value: T;
  label: string;
}

interface SelectProps<T extends string> extends Omit<
  React.SelectHTMLAttributes<HTMLSelectElement>,
  "value"
> {
  value: T;
  options: SelectOption[];
  placeholder?: string;
}

const Select = <T extends string>({
  value,
  options,
  placeholder,
  className = "",
  ...props
}: SelectProps<T>) => {
  return (
    <div className="relative inline-block w-full">
      <select
        value={value}
        {...props}
        className={cn("appearance-none", fieldClass, className)}
      >
        {placeholder && (
          <option value="" disabled>
            {placeholder}
          </option>
        )}
        {options.map((o) => (
          <option key={o.value} value={o.value}>
            {o.label}
          </option>
        ))}
      </select>
      <ChevronDown
        size={18}
        className="absolute pointer-events-none text-muted right-2.5 top-1/2 -translate-y-1/2"
      />
    </div>
  );
};

export default Select;
