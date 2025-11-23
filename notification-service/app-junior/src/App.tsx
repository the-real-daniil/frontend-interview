import { useState } from "react";
import { Notification } from "./notification";

type Item = { id: number; type: "success" | "error"; message: string };

export default function App() {
  const [items, setItems] = useState<Item[]>([]);

  function add(type: Item["type"], message: string) {
    const id = Date.now() + Math.random();
    const item = { id, type, message };
    setItems((prev) => [...prev, item]);
    setTimeout(() => remove(id), 3000);
  }

  function remove(id: number) {
    setItems((prev) => prev.filter((n) => n.id !== id));
  }

  return (
    <div className="app">
      <h1>Notification Service (Junior)</h1>
      <div className="actions">
        <button onClick={() => add("success", "Success message")}>Show Success</button>
        <button onClick={() => add("error", "Error message")}>Show Error</button>
      </div>

      <div className="notifications">
        {items.map((n) => (
          <Notification
            key={n.id}
            type={n.type}
            message={n.message}
            onClose={() => remove(n.id)}
          />
        ))}
      </div>
    </div>
  );
}
