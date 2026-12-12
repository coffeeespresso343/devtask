import {
  ChartColumnIncreasing,
  Flag,
  TrendingUp,
  UsersRoundCollaboration,
  type LucideIcon,
} from "lucide-react";
import Card from "../ui/Card";
type headerType = "status" | "priority" | "progress" | "person";
interface HeaderProps {
  title: string;
  icon: LucideIcon;
  iconColor?: string;
}
const headerStyles: Record<headerType, HeaderProps> = {
  status: {
    title: "Tasks by Status",
    icon: ChartColumnIncreasing,
    iconColor: "#8B5CF6",
  },
  priority: {
    title: "Tasks by Priority",
    icon: Flag,
    iconColor: "#3B82F6",
  },
  progress: {
    title: "Progress by Project",
    icon: TrendingUp,
    iconColor: "#6366f1",
  },
  person: {
    title: "Open Tasks per User",
    icon: UsersRoundCollaboration,
    iconColor: "#10b981",
  },
};

const ChartCard = ({
  header,
  children,
}: {
  header: headerType;
  children: React.ReactNode;
}) => {
  const title = headerStyles[header].title;
  const hex = headerStyles[header].iconColor;
  const Icon = headerStyles[header].icon ?? TrendingUp;

  return (
    <Card>
      <div className="mb-3 flex items-center gap-2">
        <span
          className={`rounded-xl p-2`}
          style={{ background: `${hex}26`, color: hex }}
        >
          <Icon size={16} />
        </span>
        <h2 className="font-semibold" style={{ color: hex }}>
          {title}
        </h2>
      </div>

      <div className="h-64">{children}</div>
    </Card>
  );
};

export default ChartCard;
