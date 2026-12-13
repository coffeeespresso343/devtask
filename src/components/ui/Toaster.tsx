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
    <div className="pointer-events-none fixed inset-x-4 right-4 top-[calc(0.75rem+env(safe-area-inset-top))] z-[60] flex flex-col gap-2 sm:left-auto sm:right-4 sm:w-80">
      {toasts.map((t) => (
        <button
          key={t.id}
          onClick={() => dismiss(t.id)}
          className={cn(
            "pointer-events-auto rounded-xl border bg-elevated px-4 py-3 text-left text-sm shadow-lg",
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
