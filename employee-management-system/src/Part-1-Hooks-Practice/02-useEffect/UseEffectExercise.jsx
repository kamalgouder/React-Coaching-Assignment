
import { useState, useEffect } from "react";

function UseEffectExercise() {
  const [time, setTime] = useState(new Date());
  const [count, setCount] = useState(0);

  // Live clock effect
  useEffect(() => {
    const timer = setInterval(() => {
      setTime(new Date());
    }, 1000);

    // Cleanup
    return () => {
      clearInterval(timer);
    };
  }, []);

  // Document title effect
  useEffect(() => {
    document.title = `Count: ${count}`;
  }, [count]);

  return (
    <div>
      <h1>useEffect Practice</h1>

      <h2>Live Clock</h2>
      <h3>{time.toLocaleTimeString()}</h3>

      <hr />

      <h2>Document Title Counter</h2>
      <h3>Count: {count}</h3>

      <button onClick={() => setCount((prev) => prev + 1)}>
        Increment
      </button>

      <button onClick={() => setCount(0)}>
        Reset
      </button>
    </div>
  );
}

export default UseEffectExercise;
