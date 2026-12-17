import Card from "../ui/Card";
import {
  Activity,
  CheckSquare,
  MessageSquare,
  Pencil,
  Plus,
  type LucideIcon,
} from "lucide-react";
import Avatar from "../ui/Avatar";
import type { ActivityAction } from "@/types";
import { useDataStore } from "@/store/dataStore";
import { getUser } from "@/data/seed";
import { formatDistanceToNow, parseISO } from "date-fns";
import EmptyState from "../ui/EmptyState";

const icon: Record<ActivityAction, LucideIcon> = {
  created: Plus,
  completed: CheckSquare,
  updated: Pencil,
  commented: MessageSquare,
};

const tone: Record<ActivityAction, string> = {
  created: "text-info ring-4 ring-info/15",
  completed: "text-success ring-4 ring-info/15",
  updated: "text-secondary ring-4 ring-info/15",
  commented: "text-primary ring-4 ring-info/15",
};

const RecentActivity = () => {
  const activity = useDataStore((s) => s.activity);

  return (
    <Card>
      <h2 className="mb-4 font-bold">Recent Activity</h2>
      {activity.length === 0 ? (
        <div className="py-6">
          <EmptyState
            icon={Activity}
            title="No activity yet!"
            message="Create or move a task."
          />
        </div>
      ) : (
        <ol className="relative space-y-5 border-l border-line pl-8">
          {activity.map((a) => {
            const Icon = icon[a.action];
            const user = getUser(a.actorId);

            return (
              <li
                key={a.id}
                className={`relative bg-elevated rounded-t-xl rounded-br-xl rounded-tr-none rounded-b-none pl-0 pt-1 p-1`}
              >
                <span
                  className={`absolute -left-10 top-1 rounded-full bg-elevated p-1 ${tone[a.action]}`}
                >
                  <Icon size={8} />
                </span>

                <div className="flex items-start gap-1">
                  <Avatar
                    name={user?.name ?? "-"}
                    color={user?.avatarColor}
                    size="sm"
                    className="ring-4 ring-card"
                  />
                  <div className="min-w-0 text-sm px-1">
                    <p className="break-words">
                      <span className="font-semibold">
                        {user?.name.split(" ")[0] ?? "Someone"}
                      </span>{" "}
                      <span className="text-muted">{a.action}</span>{" "}
                      <span className="font-semibold">{a.target}</span>
                    </p>
                    <time className="text-xs text-muted">
                      {formatDistanceToNow(parseISO(a.createdAt), {
                        addSuffix: true,
                      })}
                    </time>
                  </div>
                </div>
              </li>
            );
          })}
        </ol>
      )}
    </Card>
  );
};

export default RecentActivity;
