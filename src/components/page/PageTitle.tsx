import { type LucideIcon } from "lucide-react";

const PageTitle = ({
  label,
  icon: Icon,
}: {
  label: string;
  icon?: LucideIcon;
}) => {
  return (
    <div className="flex items-center gap-2">
      {Icon && (
        <span className="h-12 w-12 flex items-center justify-center rounded-xl bg-bg-2 p-2">
          <Icon size={26} className="text-primary" />
        </span>
      )}
      <h1 className="text-2xl font-extrabold">{label}</h1>
    </div>
  );
};

export default PageTitle;
