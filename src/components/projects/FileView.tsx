import type { Task } from "@/types";
import { FileX } from "lucide-react";
import EmptyState from "../ui/EmptyState";
import FileCard from "../tasks/FileCard";

interface Props {
  tasks: Task[];
}

const FileView = ({ tasks }: Props) => {
  const files = tasks.flatMap((t) =>
    t.attachments.map((a) => ({
      ...a,
      task: t.title,
      taskId: t.id,
      taskName: t.title,
    })),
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
        <FileCard
          key={f.id}
          file={f}
          taskId={f.taskId}
          taskName={f.taskName}
          isFileViewTab
        />
      ))}
    </ul>
  );
};

export default FileView;
