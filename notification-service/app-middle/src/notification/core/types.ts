export type NotificationType = "success" | "error";

export type NotificationItem = {
  id: number;
  type: NotificationType;
  message: string;
};

export type NotificationsContextValue = {
  items: NotificationItem[];
  show: (type: NotificationType, message: string) => void;
  remove: (id: number) => void;
};
