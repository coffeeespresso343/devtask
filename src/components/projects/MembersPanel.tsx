import { getUser } from "@/data/seed";
import type { Project } from "@/types";
import Avatar from "../ui/Avatar";
import { Button } from "../ui/Button";
import { fieldClass } from "@/lib/styles";
import { useState } from "react";
import { Loader, UserPlus2 } from "lucide-react";
import { useDataStore } from "@/store/dataStore";
import { useToastStore } from "@/store/toastStore";

const MembersPanel = ({ project }: { project: Project }) => {
  const addMember = useDataStore((s) => s.addMember);
  const showToast = useToastStore((s) => s.showToast);
  const [email, setEmail] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const submit = async () => {
    if (!email.trim()) return;
    setIsLoading(true);
    try {
      await addMember(project.id, email.trim());
      showToast("Member added");
      setEmail("");
    } catch (e) {
      showToast(
        e instanceof Error ? e.message : "Could not add member",
        "error",
      );
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <section className="space-y-3">
      <h3 className="text-sm font-bold">
        Members ({project.memberIds.length})
      </h3>

      <ul className="space-y-2">
        {project.memberIds.map((id) => {
          const u = getUser(id);
          return (
            <li key={id} className="flex items-center gap-3 text-sm">
              <Avatar name={u?.name ?? "?"} color={u?.avatarColor} size="sm" />
              <span className="font-semibold">{u?.name ?? "Unkown"}</span>
              <span className="truncate text-xs text-muted">{u?.email}</span>
            </li>
          );
        })}
      </ul>

      <div className="flex items-center gap-2">
        <input
          type="email"
          placeholder="teammate@example.com"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && void submit()}
          className={`${fieldClass} mt-0`}
        />
        <Button
          variant="primary"
          onClick={() => void submit()}
          disabled={isLoading || !email}
        >
          {isLoading ? (
            <Loader size={16} strokeWidth={2.5} className="animate-spin" />
          ) : (
            <UserPlus2 size={16} strokeWidth={2.5} />
          )}
          Add
        </Button>
      </div>
    </section>
  );
};

export default MembersPanel;
