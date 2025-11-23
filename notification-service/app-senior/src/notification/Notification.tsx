import type { NotificationType } from "./core/types";
import { useNotificationsContext } from "./core/NotificationsContext";

type Props = {
  id: number;
  type: NotificationType;
  message: string;
  onClose: () => void;
};

export function Notification({ id, type, message, onClose }: Props) {
  const { pause, resume } = useNotificationsContext();
  return (
    <div
      className={`notification notification-${type}`}
      role={type === "error" ? "alert" : "status"}
      onMouseEnter={() => pause(id)}
      onMouseLeave={() => resume(id)}
    >
      <span className="notification-message">{message}</span>
      <button
        className="notification-close"
        onClick={onClose}
        aria-label="Закрыть"
      >
        ×
      </button>
    </div>
  );
}
