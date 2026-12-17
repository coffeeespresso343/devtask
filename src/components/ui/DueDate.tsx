import { cn } from "@/lib/cn";
import { formateDue } from "@/utils/date";
import { Calendar } from "lucide-react";

interface Props {
  date: string;
  className?: string;
  showHint?: boolean;
  showIcon?: "yes" | "mobile" | "noMobile" | null;
  normalFont?: boolean;
  decorateLabel?: boolean;
}
const DueDate = ({
  date,
  className,
  showHint,
  showIcon,
  normalFont,
  decorateLabel,
}: Props) => {
  const { label, hint } = formateDue(date);
  const isOverdue = hint.endsWith("days ago") || hint === "Yesterday";
  const isToday = hint === "Today";

  const colorClass = decorateLabel
    ? isOverdue
      ? "text-danger"
      : isToday
        ? "text-warning"
        : "text-muted"
    : "text-muted";

  return (
    <div className={cn("flex gap-1.5", className)}>
      {showIcon && (
        <span
          className={cn(
            "text-muted mt-0.5",
            showIcon === "yes" && "inline",
            showIcon === "mobile" && "inline sm:hidden ",
            showIcon === "noMobile" && "hidden sm:inline",
          )}
        >
          <Calendar size={12} />
        </span>
      )}
      <span
        className={cn(
          "flex gap-1",
          normalFont ? "flex-row items-center" : "flex-col items-start",
        )}
      >
        <span
          className={cn(
            "font-semibold",
            colorClass,
            !normalFont && "text-xs",
            className,
          )}
        >
          {label}
        </span>

        {showHint && (
          <span
            className={cn(
              "inline-flex items-center justify-center text-[10px] rounded-md border font-medium px-2 py-0.5",
              isOverdue && "text-danger bg-danger/10 border-danger/15",
              isToday && "text-warning bg-warning/10 border-warning/15",
              !isOverdue &&
                !isToday &&
                "text-muted bg-muted/10 border-muted/15",
            )}
          >
            {hint}
          </span>
        )}
      </span>
    </div>
  );
};

export default DueDate;
