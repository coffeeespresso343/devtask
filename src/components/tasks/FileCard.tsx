import * as api from "@/services/api";
import { cn } from "@/lib/cn";

import { iconBtn } from "@/lib/styles";
import { useDataStore } from "@/store/dataStore";
import { useToastStore } from "@/store/toastStore";
import type { Attachment } from "@/types";
import { downloadAttachment, formatBytes } from "@/utils/attachments";
import { Download, Minus } from "lucide-react";

const fileExt = (name: string) => {
  const i = name.lastIndexOf(".");
  return i > 0 ? name.slice(i + 1).toLowerCase() : "";
};

const titleStyle = (ext: string) => {
  if (ext === "pdf") return "bg-danger/10 text-danger";
  if (["png", "jpg", "jpeg", "gif", "webp", "svg"].includes(ext))
    return "bg-primary/15 text-primary";
  if (["zip", "rar", "7z", "gz"].includes(ext))
    return "bg-warning/15 text-warning";

  return "bg-line text-muted";
};

interface Props {
  file: Attachment;
  taskId: string;
  taskName: string;
  isFileViewTab?: boolean;
}

const FileCard = ({ file, taskId, taskName, isFileViewTab }: Props) => {
  const updateTask = useDataStore((s) => s.updateTask);
  const showToast = useToastStore((s) => s.showToast);

  const ext = fileExt(file.name);

  const removeAttachment = () => {
    const current =
      useDataStore.getState().tasks.find((t) => t.id === taskId)?.attachments ??
      [];
    updateTask(taskId, {
      attachments: current.filter((x) => x.id !== file.id),
    });

    if (file.path) void api.removeFiles([file.path]).catch(() => undefined);
  };

  const handleDownload = async () => {
    try {
      await downloadAttachment(file);
    } catch {
      showToast(`Couldn't download ${file.name}`, "error");
    }
  };

  return (
    <li
      className={cn(
        "flex items-center gap-3 rounded-xl border border-transparent bg-card py-2 pl-3 pr-1",
        "text-sm transition hover:border-line",
      )}
    >
      <span
        className={cn(
          "grid size-10 shrink-0 place-items-center rounded-lg text-[11px] font-bold uppercase tracking-wide",
          titleStyle(ext),
        )}
      >
        {ext.slice(0, 4) || "FILE"}
      </span>

      <div className="min-w-0 flex-1 sm:flex sm:items-center sm:justify-between">
        <div className="flex min-w-0 items-center gap-1">
          <p className="truncate font-semibold">{file.name}</p>
          <span className="shrink-0 hidden sm:inline text-xs text-muted">
            {formatBytes(file.size)}
          </span>
        </div>
        <div className="flex min-w-0 items-center gap-2 text-xs text-muted">
          <span className="shrink-0 sm:hidden">{formatBytes(file.size)}</span>
          {isFileViewTab && <span className="truncate">{taskName}</span>}
        </div>
      </div>

      <div className="flex gap-1">
        <button
          type="button"
          title="Download"
          onClick={handleDownload}
          className={cn(iconBtn, "text-muted hover:bg-elevated hover:text-fg")}
        >
          <Download size={18} />
        </button>
        <button
          type="button"
          title="Remove file"
          className={cn(
            iconBtn,
            "text-danger/90 hover:bg-danger/15 hover:text-danger",
          )}
          onClick={removeAttachment}
        >
          <Minus size={18} />
        </button>
      </div>
    </li>
  );
};

export default FileCard;
