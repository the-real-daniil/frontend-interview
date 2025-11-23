export type NotificationType = "success" | "error";

export type NotificationOptions = {
  duration?: number;
};

export type NotificationItem = {
  id: number;
  type: NotificationType;
  message: string;
  duration: number;
  remainingMs: number;
  paused: boolean;
};

export type NotificationsState = {
  items: NotificationItem[];
  queue: NotificationItem[];
  maxVisible: number;
};

export type NotificationsContextValue = {
  items: NotificationItem[];
  show: (
    type: NotificationType,
    message: string,
    options?: NotificationOptions
  ) => void;
  success: (message: string, options?: NotificationOptions) => void;
  error: (message: string, options?: NotificationOptions) => void;
  remove: (id: number) => void;
  clear: () => void;
  pause: (id: number) => void;
  resume: (id: number) => void;
};
