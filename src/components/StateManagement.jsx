// src/components/StateManagement.js
import { useState, useReducer, createContext, useContext } from "react";

/* ---------------- useReducer Example ---------------- */
function reducer(state, action) {
  switch (action.type) {
    case "increment": return { count: state.count + 1 };
    case "decrement": return { count: state.count - 1 };
    case "reset": return { count: 0 };
    default: return state;
  }
}

/* ---------------- useContext Example ---------------- */
const ThemeContext = createContext("light");

function ThemeConsumer() {
  const theme = useContext(ThemeContext);
  const style = {
    backgroundColor: theme === "light" ? "#fff" : "#333",
    color: theme === "light" ? "#000" : "#fff",
    padding: "5px",
    marginTop: "5px",
  };
  return <p style={style}>Current Theme: {theme}</p>;
}

export default function StateManagement() {
  // useState
  const [name, setName] = useState("");

  // useReducer
  const [state, dispatch] = useReducer(reducer, { count: 0 });

  return (
    <ThemeContext.Provider value="dark">
      <div style={{ border: "2px solid #FF9800", padding: "10px", margin: "10px" }}>
        <h2>Managing State</h2>

        {/* useState Example */}
        <input
          placeholder="Enter your name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
        <p>Hello, {name || "Man"}</p>

        <hr />

        {/* useReducer Example */}
        <p>Reducer Count: {state.count}</p>
        <button onClick={() => dispatch({ type: "increment" })}>+</button>
        <button onClick={() => dispatch({ type: "decrement" })}>-</button>
        <button onClick={() => dispatch({ type: "reset" })}>Reset</button>

        <hr />

        {/* useContext Example */}
        <ThemeConsumer />
      </div>
    </ThemeContext.Provider>
  );
}
