import { cn } from "@/lib/cn";
import type { Priority } from "@/types";

const tone: Record<Priority, string> = {
  high: "bg-danger/15 text-danger",
  medium: "bg-warning/15 text-warning",
  low: "bg-success/15 text-success",
};

const Badge = () => {
  return <div>Badge</div>;
};

export const PriorityBadge = ({ priority }: { priority: Priority }) => {
  return (
    <span
      className={cn(
        "rounded-full px-2.5 py-0.5 text-xs font-semibold capitalize",
        tone[priority],
      )}
    >
      {priority}
    </span>
  );
};

export default Badge;
