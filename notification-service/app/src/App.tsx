import { notify } from "./notification";

export default function App() {
  return (
    <div className="app">
      <h1>Notification Service</h1>
      <div className="actions">
        <button
          onClick={() =>
            notify({ type: "success", message: "Success message" })
          }
        >
          Show Success
        </button>
        <button
          onClick={() => notify({ type: "error", message: "Error message" })}
        >
          Show Error
        </button>
      </div>
    </div>
  );
}
