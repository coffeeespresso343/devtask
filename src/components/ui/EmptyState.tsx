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
    <div className="flex flex-col items-center py-8 gap-2 rounded-card border-2 border-dashed border-line text-center text-muted">
      {Icon && (
        <div className="h-10 w-10 bg-bg-2 flex items-center justify-center rounded-lg">
          <Icon size={28} className="" />
        </div>
      )}
      <h2 className="font-semibold text-sm">{title}</h2>
      {message && <p className="mt-2 text-xs max-w-sm">{message}</p>}
      {action && <div className="mt-4">{action}</div>}
    </div>
  );
};

export default EmptyState;
