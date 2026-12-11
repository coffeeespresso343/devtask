import { cn } from "@/lib/cn";
import type { HTMLAttributes } from "react";

const Card = ({ className, ...rest }: HTMLAttributes<HTMLDivElement>) => {
  return (
    <div
      className={cn(
        "rounded-card border border-line bg-card p-5 hover:shadow-glow",
        className,
      )}
      {...rest}
    />
  );
};

export default Card;
