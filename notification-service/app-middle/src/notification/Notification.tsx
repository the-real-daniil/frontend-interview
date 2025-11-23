import type { NotificationType } from "./core/types";

type Props = {
  type: NotificationType;
  message: string;
  onClose: () => void;
};

export function Notification({ type, message, onClose }: Props) {
  return (
    <div
      className={`notification notification-${type}`}
      role={type === "error" ? "alert" : "status"}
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
