import { useNotifications } from "./notification";

export default function App() {
  const { show } = useNotifications();
  return (
    <div className="app">
      <h1>Notification Service</h1>
      <div className="actions">
        <button onClick={() => show("success", "Success message")}>
          Show Success
        </button>
        <button onClick={() => show("error", "Error message")}>
          Show Error
        </button>
      </div>
    </div>
  );
}
