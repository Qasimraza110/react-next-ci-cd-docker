import React, { useState, useEffect } from "react";

export default function Counter({ label }) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    console.log(`${label} Count changed:`, count);
  }, [count, label]);

  return (
    <div style={{ marginBottom: 20 }}>
      <h3>{label}: {count}</h3>
      <button onClick={() => setCount(count + 1)}>Increment</button>
      <button onClick={() => setCount(count - 1)} style={{ marginLeft: 10 }}>Decrement</button>
    </div>
  );
}