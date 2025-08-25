// src/App.js
import DescribingUI from "./components/DescribingUI";
import Interactivity from "./components/Interactivity";
import StateManagement from "./components/StateManagement";
import EscapeHatches from "./components/EscapeHatches";

export default function App() {
  return (
    <div style={{ fontFamily: "Arial, sans-serif", padding: "20px" }}>
      <h1>React Learn – Four Sections</h1>
      <DescribingUI />
      <Interactivity />
      <StateManagement />
      <EscapeHatches />
    </div>
  );
}
