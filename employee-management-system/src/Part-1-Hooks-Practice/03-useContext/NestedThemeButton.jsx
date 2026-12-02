
import { useContext } from "react";
import { ThemeContext } from "./ThemeContext";

function NestedThemeButton() {
  const { theme, toggleTheme } = useContext(ThemeContext);

  return (
    <div
      style={{
        padding: "20px",
        backgroundColor: theme === "light" ? "#ffffff" : "#222222",
        color: theme === "light" ? "#222222" : "#ffffff",
        borderRadius: "10px",
        border: "1px solid gray",
      }}
    >
      <h2>Nested Component</h2>
      <p>Current Theme: {theme}</p>

      <button onClick={toggleTheme}>
        Switch to {theme === "light" ? "Dark" : "Light"} Mode
      </button>
    </div>
  );
}

export default NestedThemeButton;
