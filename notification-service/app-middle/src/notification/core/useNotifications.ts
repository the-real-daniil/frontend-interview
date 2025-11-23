import { useNotificationsContext } from "./NotificationsContext";

export function useNotifications() {
  const { show } = useNotificationsContext();
  return { show };
}
