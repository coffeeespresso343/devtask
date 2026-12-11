import { fieldClass } from "@/lib/styles";
import { X, Search } from "lucide-react";
import type { InputHTMLAttributes } from "react";

interface Props extends Omit<
  InputHTMLAttributes<HTMLInputElement>,
  "value" | "onChange"
> {
  query: string;
  setQuery: (v: string) => void;
}

const SearchInput = ({
  query,
  setQuery,
  placeholder,
  className,
  ...rest
}: Props) => {
  return (
    <div className="relative">
      <input
        type="text"
        value={query}
        onChange={(e) => {
          setQuery(e.target.value);
        }}
        placeholder={placeholder}
        className={`${fieldClass} mt-0 w-40 pr-8 pl-9 ${className}`}
        {...rest}
      />
      <Search
        size={16}
        className="absolute left-2.5 top-1/2 -translate-y-1/3 text-muted"
      />

      {query && (
        <button
          onClick={() => setQuery("")}
          className="absolute top-1/2 -translate-y-1/3 right-2.5 text-muted hover:text-fg"
        >
          <X size={14} />
        </button>
      )}
    </div>
  );
};

export default SearchInput;
