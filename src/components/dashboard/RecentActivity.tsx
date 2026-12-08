import { activities, type Activity } from "@/data/dashboard";
import Card from "../ui/Card";
import {
  CheckCircle2,
  MessageSquare,
  Pencil,
  type LucideIcon,
} from "lucide-react";
import Avatar from "../ui/Avatar";

const icon: Record<Activity["action"], LucideIcon> = {
  completed: CheckCircle2,
  updated: Pencil,
  commented: MessageSquare,
};

const tone: Record<Activity["action"], string> = {
  completed: "text-success",
  updated: "text-info",
  commented: "text-primary",
};

const RecentActivity = () => {
  return (
    <Card>
      <h2 className="mb-4 font-bold">Recent Activity</h2>
      <ol className="relative space-y-5 border-l border-line pl-12">
        {activities.map((a) => {
          const Icon = icon[a.action];

          return (
            <li key={a.id} className="relative">
              <span
                className={`absolute -left-[37px] rounded-full bg-elevated p-1 ${tone[a.action]}`}
              >
                <Icon size={16} />
              </span>

              <div className="flex items-start gap-3">
                <Avatar name={a.user} color={a.color} size="sm" />
                <div className="min-w-0 text-sm">
                  <p>
                    <span className="font-semibold">{a.user}</span>{" "}
                    <span className="text-muted">{a.action}</span>{" "}
                    <span className="font-semibold">{a.target}</span>
                  </p>
                  <time className="text-xs text-muted">{a.time}</time>
                </div>
              </div>
            </li>
          );
        })}
      </ol>
    </Card>
  );
};

export default RecentActivity;
