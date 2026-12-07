import { cn } from "@/lib/cn";

interface AvatarProps {
  name: string;
  color?: string;
  size?: "sm" | "md";
  className?: string;
}

const Avatar = ({
  name,
  color = "#6366F1",
  size = "md",
  className,
}: AvatarProps) => {
  const initials = name
    .split(" ")
    .map((p) => p[0])
    .slice(0, 2)
    .join(" ")
    .toUpperCase();

  return (
    <span
      style={{ backgroundColor: color }}
      className={cn(
        "inline-flex shrink-0 items-center justify-center rounded-full font-bold text-white",
        size === "sm" ? "size-6 text-[10px]" : "size-9 text-xs",
        className,
      )}
    >
      {initials}
    </span>
  );
};

export default Avatar;
