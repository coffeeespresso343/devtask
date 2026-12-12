import { create } from "zustand";
import { persist } from "zustand/middleware";

interface State {
  readIds: string[];
  markRead: (id: string) => void;
  markAll: (ids: string[]) => void;
}
export const useNotificationStore = create<State>()(
  persist(
    (set) => ({
      readIds: [],
      markRead: (id) =>
        set((s) =>
          s.readIds.includes(id) ? s : { readIds: [...s.readIds, id] },
        ),
      markAll: (ids) =>
        set((s) => ({ readIds: Array.from(new Set([...s.readIds, ...ids])) })),
    }),
    { name: "devtask-notifications" },
  ),
);
