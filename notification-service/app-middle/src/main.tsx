import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App";
import "./styles.css";
import { NotificationsProvider, NotificationsPortal } from "./notification";

const rootEl = document.getElementById("root")!;
const notificationsEl = document.createElement("div");
notificationsEl.id = "notifications-root";
document.body.appendChild(notificationsEl);

ReactDOM.createRoot(rootEl).render(
  <React.StrictMode>
    <NotificationsProvider>
      <NotificationsPortal />
      <App />
    </NotificationsProvider>
  </React.StrictMode>
);
