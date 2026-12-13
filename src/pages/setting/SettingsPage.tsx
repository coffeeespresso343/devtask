import PageTitle from "@/components/page/PageTitle";
import { Button } from "@/components/ui/Button";
import Card from "@/components/ui/Card";
import ConfirmDialog from "@/components/ui/ConfirmDialog";
import Input from "@/components/ui/Input";
import { seedProjects, seedTasks } from "@/data/seed";
import { cn } from "@/lib/cn";
import { useDataStore } from "@/store/dataStore";
import { useSettingsStore } from "@/store/settingsStore";
import { useToastStore } from "@/store/toastStore";
import { useUiStore, type Theme } from "@/store/uiStore";
import { zodResolver } from "@hookform/resolvers/zod";
import { Download, Moon, RotateCcw, Settings2, Sun } from "lucide-react";
import { useState } from "react";
import { useForm } from "react-hook-form";
import z from "zod";

const THEMES: { id: Theme; label: string; icon: typeof Moon }[] = [
  { id: "dark", label: "Dark", icon: Moon },
  { id: "light", label: "Light", icon: Sun },
];

const schema = z.object({
  name: z.string().trim().min(2, "Name must be at least 2 characters").max(40),
  role: z.string().trim().min(2, "Role must be at least 2 characters.").max(40),
});

type Values = z.infer<typeof schema>;

const Section = ({
  title,
  hint,
  children,
}: {
  title: string;
  hint?: string;
  children: React.ReactNode;
}) => {
  return (
    <Card>
      <h2 className="font-bold">{title}</h2>
      {hint && <p className="mb-4 mt-0.5 text-sm text-muted">{hint}</p>}
      {!hint && <div className="mb-4" />}

      {children}
    </Card>
  );
};

const SettingsPage = () => {
  const { theme, setTheme } = useUiStore();
  const { name, role, dueReminders, setProfile, setDueReminders } =
    useSettingsStore();

  const showToast = useToastStore((s) => s.showToast);

  const [confirmReset, setConfirmReset] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors, isDirty },
  } = useForm<Values>({
    resolver: zodResolver(schema),
    defaultValues: { name, role },
  });

  const saveProfile = (v: Values) => {
    setProfile(v);
    showToast("Profile saved");
  };

  const exportData = () => {
    const { projects, tasks } = useDataStore.getState();
    const blob = new Blob([JSON.stringify({ projects, tasks }, null, 2)], {
      type: "application/json",
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "devtask-export.json";
    a.click();
    URL.revokeObjectURL(url);
    showToast("Data exported", "info");
  };

  const reset = () => {
    useDataStore.setState({ projects: seedProjects, tasks: seedTasks });
    setConfirmReset(false);
    showToast("Demo data restored", "info");
  };

  return (
    <div className="space-y-6 max-w-2xl">
      <PageTitle label="Settings" icon={Settings2} />

      <Section title="Appearance" hint="Choose how DevTask looks.">
        <div className="grid grid-cols-2 gap-3">
          {THEMES.map(({ id, label, icon: Icon }) => (
            <button
              key={id}
              onClick={() => setTheme(id)}
              className={cn(
                "flex items-center gap-3 rounded-xl border p-4 font-semibold transition",
                theme === id
                  ? "border-primary bg-primary/10 shadow-glow"
                  : "border-line text-muted hover:text-fg active:scale-97",
              )}
            >
              <Icon size={18} /> {label}
            </button>
          ))}
        </div>
      </Section>

      <Section title="Profile" hint="Shown in the sidebar and top bar.">
        <form
          onSubmit={handleSubmit(saveProfile)}
          className="space-y-4"
          noValidate
        >
          <Input
            id="name"
            label="Name"
            {...register("name")}
            error={errors.name?.message}
          />
          <Input
            id="role"
            label="Role"
            {...register("role")}
            error={errors.role?.message}
          />
          <Button type="submit" disabled={!isDirty}>
            Save profile
          </Button>
        </form>
      </Section>

      <Section title="Notifications">
        <label
          htmlFor="noti"
          className="flex items-center justify-between gap-4 text-sm"
        >
          <span>
            <span className="block font-semibold">Due-date reminders</span>
            <span className="text-muted">
              Alert me about overdue tasks and tasks due today or tomorrow.
            </span>
          </span>
          <input
            type="checkbox"
            role="switch"
            name="noti"
            id="noti"
            checked={dueReminders}
            onChange={(e) => setDueReminders(e.target.checked)}
            className="size-5 shrink-0 accent-primary"
          />
        </label>
      </Section>

      <Section title="Data" hint="Everything is stored in this browser only.">
        <div className="flex flex-wrap gap-3">
          <Button variant="ghost" onClick={exportData}>
            <Download size={16} /> Export JSON
          </Button>
          <Button variant="danger" onClick={() => setConfirmReset(true)}>
            <RotateCcw size={16} /> Reset demo data
          </Button>
        </div>
      </Section>

      <ConfirmDialog
        open={confirmReset}
        title="Reset demo data?"
        message="All projects and tasks return to the original demo set. You changes will be lost."
        onCancel={() => setConfirmReset(false)}
        onConfirm={reset}
      />
    </div>
  );
};

export default SettingsPage;
