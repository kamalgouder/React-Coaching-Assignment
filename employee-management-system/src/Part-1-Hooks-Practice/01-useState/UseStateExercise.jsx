import { useState } from "react";

function UseStateExercise() {
  const [count, setCount] = useState(0);
  const [show, setShow] = useState(true);

  const increment = () => {
    setCount((prev) => prev + 1);
  };

  const decrement = () => {
    setCount((prev) => Math.max(0, prev - 1));
  };

  const reset = () => {
    setCount(0);
  };

  return (
    <div>
      <h1>useState Practice</h1>

      <h2>Counter: {count}</h2>

      <button onClick={increment}>Increment</button>
      <button onClick={decrement}>Decrement</button>
      <button onClick={reset}>Reset</button>

      <hr />

      <button onClick={() => setShow((prev) => !prev)}>
        {show ? "Hide Paragraph" : "Show Paragraph"}
      </button>

      {show && <p>Hello! Welcome to React Hooks Practice.</p>}
    </div>
  );
}

export default UseStateExercise;
