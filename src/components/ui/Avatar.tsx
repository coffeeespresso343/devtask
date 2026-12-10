import { cn } from "@/lib/cn";

interface AvatarProps {
  name: string;
  color?: string;
  size?: "sm" | "md" | "lg";
  className?: string;
}

const sizes = {
  sm: "size-6 text-[10px]",
  md: "size-9 text-xs",
  lg: "size-12 text-base",
};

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
      role="img"
      style={{ backgroundColor: color }}
      className={cn(
        "inline-flex shrink-0 items-center justify-center rounded-full font-bold text-white",
        sizes[size],
        className,
      )}
    >
      {initials}
    </span>
  );
};

export default Avatar;
