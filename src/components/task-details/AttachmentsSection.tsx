import * as api from "@/services/api";
import { FileX, Loader, Paperclip } from "lucide-react";
import { Button } from "../ui/Button";
import type { Attachment } from "@/types";
import { useRef, useState } from "react";
import { cn } from "@/lib/cn";
import { MAX_FILE_BYTES } from "@/utils/attachments";
import { useToastStore } from "@/store/toastStore";
import { useDataStore } from "@/store/dataStore";
import EmptyState from "../ui/EmptyState";
import FileCard from "../tasks/FileCard";

interface Props {
  attachments: Attachment[];
  projectId: string;
  taskId: string;
  taskName: string;
}

const AttachmentsSection = ({
  attachments,
  projectId,
  taskId,
  taskName,
}: Props) => {
  const showToast = useToastStore((s) => s.showToast);
  const { updateTask } = useDataStore();
  const [uploading, setUploading] = useState(false);
  const [dragging, setDragging] = useState(false);
  const fileRef = useRef<HTMLInputElement>(null);

  const addFiles = async (files: FileList | null) => {
    if (!files?.length) return;
    const picked = Array.from(files);

    const tooBig = picked.find((f) => f.size > MAX_FILE_BYTES);
    if (tooBig) showToast(`${tooBig.name} is over 10 MB`, "error");

    const ok = picked.filter((f) => f.size <= MAX_FILE_BYTES);
    if (ok.length === 0) return;

    setUploading(true);
    const results = await Promise.allSettled(
      ok.map((f) => api.uploadAttachment(projectId, taskId, f)),
    );
    setUploading(false);

    const added = results.flatMap((r) =>
      r.status === "fulfilled" ? [r.value] : [],
    );

    const failed = results.length - added.length;

    if (added.length > 0) {
      const current =
        useDataStore.getState().tasks.find((t) => t.id === taskId)
          ?.attachments ?? [];
      updateTask(taskId, { attachments: [...current, ...added] });
      showToast(`${added.length} file${added.length > 1 ? "s" : ""} attached`);
    }

    if (failed > 0) {
      showToast(`${failed} upload${failed > 1 ? "s" : ""} failed`, "error");
    }
  };

  return (
    <div className="border border-line rounded-card p-5">
      <div className="flex mb-2 items-center justify-between">
        <h3 className="flex gap-2 items-center text-sm font-bold">
          <Paperclip size={14} className="text-warning" strokeWidth={2.5} />
          Attachments ({attachments.length})
        </h3>
        <Button
          type="button"
          variant="ghost"
          size="sm"
          onClick={() => fileRef.current?.click()}
          disabled={uploading}
          className="min-h-10 px-3 bg-line/70 text-xs md:min-h-8"
        >
          {uploading ? (
            <>
              <Loader size={14} className="animate-spin" /> Uploading...
            </>
          ) : (
            <>
              <Paperclip size={14} />
              Upload
            </>
          )}
        </Button>

        <input
          ref={fileRef}
          type="file"
          multiple
          hidden
          onChange={(e) => {
            void addFiles(e.target.files);
            e.target.value = "";
          }}
        />
      </div>

      <div
        onDragOver={(e) => {
          e.preventDefault();
          setDragging(true);
        }}
        onDragLeave={() => setDragging(false)}
        onDrop={(e) => {
          e.preventDefault();
          setDragging(false);
          void addFiles(e.dataTransfer.files);
        }}
        className={cn(
          "mb-3 hidden md:flex p-4 items-center flex-col justify-center gap-1.5 rounded-xl border-2 border-dashed text-sm text-muted transition",
          dragging ? "border-primary bg-primary/10 text-fg" : "border-line",
        )}
      >
        {attachments.length === 0 && !uploading && (
          <span className=" font-semibold">No files attached yet!</span>
        )}
        <div>
          Drag files here or{" "}
          <button
            type="button"
            onClick={() => fileRef.current?.click()}
            className="font-semibold text-accent underline"
          >
            Browse
          </button>
          . Max 10 MB each
        </div>
      </div>

      {attachments.length === 0 && !uploading && (
        <div className="md:hidden">
          <EmptyState
            title="No files attched yet"
            icon={FileX}
            action={
              <div className="flex gap-1.5 text-sm">
                <button
                  type="button"
                  onClick={() => fileRef.current?.click()}
                  className="font-semibold underline text-primary"
                >
                  Browse
                </button>{" "}
                Max 10 MB each
              </div>
            }
          />
        </div>
      )}

      <ul className="space-y-2">
        {attachments.map((a) => (
          <FileCard key={a.id} file={a} taskId={taskId} taskName={taskName} />
        ))}
      </ul>
    </div>
  );
};

export default AttachmentsSection;
