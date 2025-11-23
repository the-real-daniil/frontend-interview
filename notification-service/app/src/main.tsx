import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App";
import "./styles.css";
import { NotificationContainer } from "./notification/NotificationContainer";

ReactDOM.createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <NotificationContainer />
    <App />
  </React.StrictMode>
);
