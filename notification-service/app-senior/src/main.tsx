import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App";
import "./styles.css";
import { NotificationsProvider, NotificationsPortal } from "./notification";

const rootEl = document.getElementById("root")!;
let notificationsEl = document.getElementById("notifications-root");
if (!notificationsEl) {
  notificationsEl = document.createElement("div");
  notificationsEl.id = "notifications-root";
  document.body.appendChild(notificationsEl);
}

ReactDOM.createRoot(rootEl).render(
  <React.StrictMode>
    <NotificationsProvider>
      <NotificationsPortal />
      <App />
    </NotificationsProvider>
  </React.StrictMode>
);
