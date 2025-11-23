import { useNotificationsContext } from "./NotificationsContext";

export function useNotifications() {
  const { show, success, error, remove, clear, pause, resume } =
    useNotificationsContext();
  return { show, success, error, remove, clear, pause, resume };
}
