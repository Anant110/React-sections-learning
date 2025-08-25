// src/components/EscapeHatches.js
import { useRef, useEffect, useState, memo } from "react";

/* Memoized component example */
function ExpensiveComponent({ value }) {
  console.log("ExpensiveComponent rendered!");
  let result = 0;
  for (let i = 0; i < 100000000; i++) { // heavy computation
    result += i % 2;
  }
  return <p>Expensive Value: {value} (calculated result: {result})</p>;
}
const MemoizedComponent = memo(ExpensiveComponent);

export default function EscapeHatches() {
  const inputRef = useRef(null);
  const [time, setTime] = useState(new Date().toLocaleTimeString());
  const [value, setValue] = useState(0);

  /* useEffect with cleanup */
  useEffect(() => {
    const timer = setInterval(() => setTime(new Date().toLocaleTimeString()), 1000);
    return () => clearInterval(timer); // cleanup
  }, []);

  // Focus input using ref
  function focusInput() {
    inputRef.current.focus();
  }

  return (
    <div style={{ border: "2px solid #9C27B0", padding: "10px", margin: "10px" }}>
      <h2>Escape Hatches</h2>

      {/* useRef Example */}
      <input ref={inputRef} placeholder="Click button to focus" />
      <button onClick={focusInput}>Focus Input</button>

      <hr />

      {/* useEffect Example */}
      <p>Current Time: {time}</p>

      <hr />

      {/* memo optimization Example */}
      <button onClick={() => setValue(value + 1)}>Increase Value</button>
      <MemoizedComponent value={value} />
    </div>
  );
}
