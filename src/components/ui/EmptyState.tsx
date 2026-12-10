import { type LucideIcon } from "lucide-react";
import type { ReactNode } from "react";

interface Props {
  icon?: LucideIcon;
  title: string;
  message?: string;
  action?: ReactNode;
}

const EmptyState = ({ icon: Icon, title, message, action }: Props) => {
  return (
    <div className="flex flex-col items-center gap-2 rounded-card border-2 border-dashed border-line py-10 text-center text-muted">
      {Icon && (
        <div className="h-10 w-10 bg-bg-2 flex items-center justify-center rounded-lg">
          <Icon size={28} className="text-amber-600" />
        </div>
      )}
      <h2 className="font-semibold">{title}</h2>
      <p className="mt-2 text-xs max-w-sm">{message}</p>
      {action && <div className="mt-4">{action}</div>}
    </div>
  );
};

export default EmptyState;
