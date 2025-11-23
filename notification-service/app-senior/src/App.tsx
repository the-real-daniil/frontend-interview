import { useNotifications } from "./notification";

export default function App() {
  const { success, error } = useNotifications();
  return (
    <div className="app">
      <h1>Notification Service</h1>
      <div className="actions">
        <button onClick={() => success("Success message")}>Show Success</button>
        <button onClick={() => error("Error message")}>Show Error</button>
      </div>
    </div>
  );
}
