import { createPortal } from "react-dom";
import { useNotificationsContext } from "./core/NotificationsContext";
import { Notification } from "./Notification";

export function NotificationsPortal() {
  const { items, remove } = useNotificationsContext();
  const target = document.getElementById("notifications-root");
  if (!target) return null;
  return createPortal(
    <div className="notifications" aria-live="polite">
      {items.map((n) => (
        <Notification
          id={n.id}
          key={n.id}
          type={n.type}
          message={n.message}
          onClose={() => remove(n.id)}
        />
      ))}
    </div>,
    target
  );
}
