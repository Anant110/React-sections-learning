// src/components/Interactivity.js
import { useState } from "react";

export default function Interactivity() {
  const [count, setCount] = useState(0);
  const [text, setText] = useState("");
  const [isVisible, setIsVisible] = useState(true);

  return (
    <div style={{ border: "2px solid #2196F3", padding: "10px", margin: "10px" }}>
      <h2>Adding Interactivity</h2>

      {/* Counter */}
      <p>You clicked {count} times</p>
      <button onClick={() => setCount(count + 1)}>Increase</button>
      <button onClick={() => setCount(count - 1)}>Decrease</button>

      <hr />

      {/* Input handling */}
      <input
        placeholder="Type something..."
        value={text}
        onChange={(e) => setText(e.target.value)}
      />
      <p>You typed: {text}</p>

      <hr />

      {/* Toggle visibility */}
      <button onClick={() => setIsVisible(!isVisible)}>
        {isVisible ? "Hide" : "Show"} Message
      </button>
      {isVisible && <p>This is a toggled message 🚀</p>}
    </div>
  );
}
