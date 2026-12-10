import type { Task } from "@/types";
import { FileText, FileX } from "lucide-react";
import EmptyState from "../ui/EmptyState";

interface Props {
  tasks: Task[];
}

const calculateSize = (size: number): string => {
  return `${(size / 1024).toFixed(1)} KB`;
};

const FileView = ({ tasks }: Props) => {
  const files = tasks.flatMap((t) =>
    t.attachments.map((a) => ({ ...a, task: t.title })),
  );

  if (files.length === 0) {
    return (
      <EmptyState
        icon={FileX}
        title="No files yet!"
        message="Attach files from a tasks's details panel."
      />
    );
  }

  return (
    <ul className="space-y-3">
      {files.map((f) => (
        <li
          key={f.id}
          className="flex items-center gap-3 rounded-xl border border-line bg-card p-3 text-sm"
        >
          <FileText className="text-primary" />
          <span className="flex-1 truncate font-semibold">{f.name}</span>
          <span className="text-xs text-muted">
            {f.task} . {calculateSize(f.size)}
          </span>
        </li>
      ))}
    </ul>
  );
};

export default FileView;
