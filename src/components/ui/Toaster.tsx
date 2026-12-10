import { cn } from "@/lib/cn";
import { useToastStore, type ToastType } from "@/store/toastStore";

const tones: Record<ToastType, string> = {
  success: "border-success/40",
  error: "border-danger/40",
  info: "border-info/40",
};

const Toaster = () => {
  const { toasts, dismiss } = useToastStore();

  return (
    <div className="fixed right-4 top-16 z-[60] flex w-72 flex-col gap-2">
      {toasts.map((t) => (
        <button
          key={t.id}
          onClick={() => dismiss(t.id)}
          className={cn(
            "rounded-xl border bg-elevated px-4 py-3 text-left text-sm shadow-lg",
            tones[t.type],
          )}
        >
          {t.message}
        </button>
      ))}
    </div>
  );
};

export default Toaster;
