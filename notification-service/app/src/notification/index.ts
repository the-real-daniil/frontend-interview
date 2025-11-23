export type NotificationType = "success" | "error";

export type NotificationPayload = {
  type: NotificationType;
  message: string;
};

export function notify(_payload: NotificationPayload) {}
