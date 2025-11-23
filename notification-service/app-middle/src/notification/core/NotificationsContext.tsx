import { createContext, useContext, useMemo, useState } from "react";
import type {
  NotificationItem,
  NotificationType,
  NotificationsContextValue,
} from "./types";

const NotificationsContext = createContext<NotificationsContextValue | null>(
  null
);

export function NotificationsProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const [items, setItems] = useState<NotificationItem[]>([]);

  function show(type: NotificationType, message: string) {
    const id = Date.now() + Math.random();
    const item = { id, type, message };
    setItems((prev) => [...prev, item]);
    setTimeout(() => remove(id), 4000);
  }

  function remove(id: number) {
    setItems((prev) => prev.filter((n) => n.id !== id));
  }

  const value = useMemo<NotificationsContextValue>(
    () => ({ items, show, remove }),
    [items]
  );

  return (
    <NotificationsContext.Provider value={value}>
      {children}
    </NotificationsContext.Provider>
  );
}

export function useNotificationsContext() {
  const ctx = useContext(NotificationsContext);
  if (!ctx) throw new Error("NotificationsProvider is missing");
  return ctx;
}
