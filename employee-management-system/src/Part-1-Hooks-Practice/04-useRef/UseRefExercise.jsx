
import { useRef, useState } from "react";

function UseRefExercise() {
  const inputRef = useRef(null);
  const previousValueRef = useRef("");

  const [currentValue, setCurrentValue] = useState("");

  const handleChange = (event) => {
    previousValueRef.current = currentValue;
    setCurrentValue(event.target.value);
  };

  const focusInput = () => {
    inputRef.current.focus();
  };

  return (
    <div style={{ padding: "20px" }}>
      <h1>useRef Practice</h1>

      <h2>DOM Access – Focus Input</h2>

      <input
        ref={inputRef}
        type="text"
        placeholder="Click the Focus button"
      />

      <button onClick={focusInput}>
        Focus Input
      </button>

      <hr />

      <h2>Previous Value Tracker</h2>

      <input
        type="text"
        value={currentValue}
        onChange={handleChange}
        placeholder="Type something here"
      />

      <p>Current Value: {currentValue}</p>

      <p>
        Previous Value: {previousValueRef.current}
      </p>
    </div>
  );
}

export default UseRefExercise;
