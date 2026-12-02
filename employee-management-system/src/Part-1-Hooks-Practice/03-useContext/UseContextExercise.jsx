
import { ThemeProvider } from "./ThemeContext";
import NestedThemeButton from "./NestedThemeButton";

function LevelTwo() {
  return <NestedThemeButton />;
}

function LevelOne() {
  return (
    <div>
      <h2>Level One</h2>
      <LevelTwo />
    </div>
  );
}

function UseContextExercise() {
  return (
    <ThemeProvider>
      <div style={{ padding: "20px" }}>
        <h1>useContext Practice</h1>
        <p>Theme switching using React Context API</p>

        <LevelOne />
      </div>
    </ThemeProvider>
  );
}

export default UseContextExercise;
