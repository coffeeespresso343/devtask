import * as api from "@/services/api";
import { useToastStore } from "@/store/toastStore";
import type { Attachment } from "@/types";

export const MAX_FILE_BYTES = 10 * 1024 * 1024;

export const formatBytes = (n: number): string =>
  n < 1024 * 1024
    ? `${(n / 1024).toFixed(1)} KB`
    : `${(n / (1024 * 1024)).toFixed(1)} MB`;

export async function downloadAttachment(a: Attachment): Promise<void> {
  const showToast = useToastStore.getState().showToast;

  if (!a.path) {
    showToast(
      "This file was added before uploads were enabled, so no copy is stored.",
      "info",
    );
    return;
  }

  try {
    window.location.assign(await api.attachmentUrl(a.path, a.name));
  } catch (error) {
    showToast(
      error instanceof Error ? error.message : "Download failed",
      "error",
    );
  }
}
