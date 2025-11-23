import { createContext, useContext, useMemo, useReducer, useRef } from "react";
import type {
  NotificationItem,
  NotificationType,
  NotificationsContextValue,
  NotificationsState,
  NotificationOptions,
} from "./types";

const NotificationsContext = createContext<NotificationsContextValue | null>(
  null
);

type Action =
  | { type: "ADD"; item: NotificationItem }
  | { type: "REMOVE"; id: number }
  | { type: "CLEAR" }
  | { type: "PAUSE"; id: number; remainingMs: number }
  | { type: "RESUME"; id: number }
  | { type: "SET_MAX_VISIBLE"; value: number };

function reducer(
  state: NotificationsState,
  action: Action
): NotificationsState {
  switch (action.type) {
    case "ADD": {
      if (state.items.length < state.maxVisible) {
        return { ...state, items: [...state.items, action.item] };
      }
      return { ...state, queue: [...state.queue, action.item] };
    }
    case "REMOVE": {
      const items = state.items.filter((n) => n.id !== action.id);
      if (items.length !== state.items.length && state.queue.length > 0) {
        const [next, ...rest] = state.queue;
        return { ...state, items: [...items, next], queue: rest };
      }
      return { ...state, items };
    }
    case "CLEAR": {
      return { ...state, items: [], queue: [] };
    }
    case "PAUSE": {
      return {
        ...state,
        items: state.items.map((n) =>
          n.id === action.id
            ? { ...n, paused: true, remainingMs: action.remainingMs }
            : n
        ),
      };
    }
    case "RESUME": {
      return {
        ...state,
        items: state.items.map((n) =>
          n.id === action.id ? { ...n, paused: false } : n
        ),
      };
    }
    case "SET_MAX_VISIBLE": {
      return { ...state, maxVisible: action.value };
    }
    default:
      return state;
  }
}

export function NotificationsProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const [state, dispatch] = useReducer(reducer, {
    items: [],
    queue: [],
    maxVisible: 5,
  });
  const timersRef = useRef<Map<number, number>>(new Map());
  const startedAtRef = useRef<Map<number, number>>(new Map());

  function schedule(item: NotificationItem) {
    if (timersRef.current.has(item.id)) return;
    startedAtRef.current.set(item.id, Date.now());
    const handle = window.setTimeout(() => remove(item.id), item.remainingMs);
    timersRef.current.set(item.id, handle);
  }

  function clearTimer(id: number) {
    const handle = timersRef.current.get(id);
    if (handle) {
      window.clearTimeout(handle);
      timersRef.current.delete(id);
    }
    startedAtRef.current.delete(id);
  }

  function show(
    type: NotificationType,
    message: string,
    options?: NotificationOptions
  ) {
    const id = Date.now() + Math.random();
    const duration = options?.duration ?? 4000;
    const item: NotificationItem = {
      id,
      type,
      message,
      duration,
      remainingMs: duration,
      paused: false,
    };
    dispatch({ type: "ADD", item });
    if (state.items.length < state.maxVisible) schedule(item);
  }

  function success(message: string, options?: NotificationOptions) {
    show("success", message, options);
  }

  function error(message: string, options?: NotificationOptions) {
    show("error", message, options);
  }

  function remove(id: number) {
    clearTimer(id);
    dispatch({ type: "REMOVE", id });
    const promoted = state.queue[0];
    if (promoted) schedule(promoted);
  }

  function clear() {
    Array.from(timersRef.current.keys()).forEach(clearTimer);
    dispatch({ type: "CLEAR" });
  }

  function pause(id: number) {
    const start = startedAtRef.current.get(id);
    if (start == null) return;
    const item = state.items.find((n) => n.id === id);
    if (!item) return;
    const elapsed = Date.now() - start;
    const remainingMs = Math.max(0, item.remainingMs - elapsed);
    clearTimer(id);
    dispatch({ type: "PAUSE", id, remainingMs });
  }

  function resume(id: number) {
    const item = state.items.find((n) => n.id === id);
    if (!item || item.remainingMs <= 0) return;
    dispatch({ type: "RESUME", id });
    schedule(item);
  }

  const value = useMemo<NotificationsContextValue>(
    () => ({
      items: state.items,
      show,
      success,
      error,
      remove,
      clear,
      pause,
      resume,
    }),
    [state.items]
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
