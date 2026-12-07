interface TextInputProps {
  label: string;
  value: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  placeholder?: string;
  required?: boolean;
  inputMode?: "text" | "numeric" | "decimal";
}

export const TextInput = ({
  label,
  value,
  onChange,
  placeholder,
  required,
  inputMode,
}: TextInputProps) => {
  const id = `${label.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`;

  return (
    <div className="flex flex-col gap-1.5">
      <label htmlFor={id} className="block text-sm text-gray-300">
        {label}
      </label>
      <input
        id={id}
        value={value}
        onChange={onChange}
        required={required}
        placeholder={placeholder}
        inputMode={inputMode}
        className="w-full rounded-lg border border-white/10 bg-[#09090b] px-4 py-3 text-white outline-none focus:border-violet-500"
      />
    </div>
  );
};
