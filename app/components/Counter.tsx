"use client"; // 🔴 NEXT.JS: REQUIRED for any component that uses state or browser events.
              // By default Next.js renders components on the SERVER.
              // This directive tells Next.js: "render this one on the CLIENT (browser)".
              // Rule of thumb: any component using useState or onClick needs "use client".
              // We will cover this concept in more depth later.

// 🟢 REACT: We import useState from React. It is a built-in React "Hook".
// Hooks are special functions that start with "use". We will cover more hooks later.
import { useState } from "react";

// 🟢 REACT: Props - this component accepts an optional starting value
interface CounterProps {
  startingValue?: number; // The ? means this prop is optional
}

export default function Counter({ startingValue = 0 }: CounterProps) {

  // 🟢 REACT: useState - this is the most important React hook.
  // It returns an ARRAY of exactly two things:
  //   [0] = the current value of the state
  //   [1] = the function to UPDATE the state
  // We use array destructuring to name them.
  //
  // useState(startingValue) sets the initial value.
  //
  // Equivalent in Vue:  const count = ref(startingValue)
  const [count, setCount] = useState(startingValue);

  // 🟢 REACT: Event handler - a plain JavaScript function.
  // We call setCount() to update state. NEVER do: count = count + 1
  // Calling setCount() triggers a re-render automatically.
  function handleIncrement() {
    setCount(count + 1);
  }

  function handleDecrement() {
    setCount(count - 1);
  }

  function handleReset() {
    setCount(startingValue);
  }

  return (
    <div style={{ border: "1px solid #007bff", borderRadius: "8px", padding: "20px", margin: "10px", width: "200px" }}>
      <h3>Counter</h3>

      {/* 🟢 REACT: Displaying state - just like a regular variable */}
      <p style={{ fontSize: "2rem", textAlign: "center" }}>{count}</p>

      <div style={{ display: "flex", gap: "8px", justifyContent: "center" }}>
        {/* 🟢 REACT: Event handling - use onClick (camelCase, not onclick).
            We pass the function REFERENCE, not a call.
            CORRECT:   onClick={handleIncrement}
            WRONG:     onClick={handleIncrement()}  ← this calls it immediately on render! */}
        <button onClick={handleDecrement}>-</button>
        <button onClick={handleReset}>Reset</button>
        <button onClick={handleIncrement}>+</button>
      </div>
    </div>
  );
}
