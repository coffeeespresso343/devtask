import Avatar from "@/components/ui/Avatar";
import { PriorityBadge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import Card from "@/components/ui/Card";
import { useToastStore } from "@/store/toastStore";
import { useUiStore } from "@/store/uiStore";

export function PlaceholderPage({ title }: { title: string }) {
  return <h1 className="text-2xl font-extrabold">{title}</h1>;
}

export const DesignSystemPreview = () => {
  const { theme, toggleTheme } = useUiStore();

  const push = useToastStore((s) => s.push);
  const handleToast = () => {
    push("Hello, Welcome to DevTask!");
    push("Hello, Welcome to DevTask!", "error");
    push("Hello, Welcome to DevTask!", "info");
  };

  return (
    <div className="mx-auto max-w-xl space-y-4">
      <h1 className="text-2xl font-extrabold">DevTask Design System Preview</h1>
      {Array.from({ length: 4 }).map((_, index) => (
        <Card key={index} className="flex flex-wrap items-center gap-3">
          <Button>Primary</Button>
          <Button onClick={toggleTheme} variant="ghost">
            Theme: {theme}
          </Button>
          <Button variant="danger">Danger</Button>

          <PriorityBadge priority="high" />
          <PriorityBadge priority="medium" />
          <PriorityBadge priority="low" />

          <Avatar name="Linn Khant" size="md" />

          <Button onClick={handleToast}>Toast</Button>
        </Card>
      ))}
    </div>
  );
};
