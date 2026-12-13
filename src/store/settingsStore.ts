import { create } from "zustand";
import { persist } from "zustand/middleware";

interface SettingsState {
  name: string;
  role: string;
  dueReminders: boolean;
  setProfile: (p: { name: string; role: string }) => void;
  setDueReminders: (on: boolean) => void;
}

export const useSettingsStore = create<SettingsState>()(
  persist(
    (set) => ({
      name: "Linn Khant",
      role: "Developer",
      dueReminders: true,
      setProfile: ({ name, role }) => set({ name, role }),
      setDueReminders: (dueReminders) => set({ dueReminders }),
    }),
    { name: "devtask-settings" },
  ),
);
