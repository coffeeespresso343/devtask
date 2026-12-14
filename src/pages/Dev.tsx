import Avatar from "@/components/ui/Avatar";
import { PriorityBadge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import Card from "@/components/ui/Card";
import ConfirmDialog from "@/components/ui/ConfirmDialog";
import Input from "@/components/ui/Input";
import Modal from "@/components/ui/Modal";
import { isConfigured } from "@/lib/supabase";
import { useToastStore } from "@/store/toastStore";
import { useUiStore } from "@/store/uiStore";
import { useState } from "react";

// const url = import.meta.env.VITE_SUPABASE_URL;
// const key = import.meta.env.VITE_SUPABASE_ANON_KEY;

const DevTest = () => {
  const { theme, toggleTheme } = useUiStore();
  const showToast = useToastStore((s) => s.showToast);

  const [modal, setModal] = useState<boolean | null>(null);
  const [dialog, setDialog] = useState<boolean>(false);

  return (
    <div className="mx-auto max-w-xl  space-y-4">
      <h1 className="text-2xl font-extrabold">DevTask Design System Preview</h1>
      {Array.from({ length: 4 }).map((_, index) => (
        <Card key={index} className="flex flex-wrap items-center gap-3">
          <Button size="lg">Primary</Button>
          <Button variant="secondary">Secondary</Button>
          <Button onClick={toggleTheme} variant="ghost">
            Theme: {theme}
          </Button>
          <Button variant="danger">Danger</Button>
          <Button onClick={() => showToast("Toast test")}>Toast</Button>

          <PriorityBadge priority="high" />
          <PriorityBadge priority="medium" />
          <PriorityBadge priority="low" />

          <Avatar name="Linn Khant" size="sm" />

          <Avatar name="Linn Khant" size="md" />
          <Avatar name="Linn Khant" size="lg" />

          <Input placeholder="Test..." />

          <Button onClick={() => setModal(true)}>Modal</Button>
          <Button onClick={() => setDialog(true)}>Confirm Dialog</Button>

          <Modal
            open={modal !== null}
            title="Modal"
            onClose={() => setModal(null)}
          >
            <Button onClick={() => setModal(null)}>Close</Button>
          </Modal>

          <ConfirmDialog
            open={dialog}
            title="Title"
            message="Message message"
            onCancel={() => setDialog(false)}
            onConfirm={() => console.log("Confirm Dialog")}
          />
          <h2 className="font-bold text-success">
            {isConfigured ? "Supabase configured" : "Not Configured"}
          </h2>
        </Card>
      ))}
    </div>
  );
};

export default DevTest;
