import React, { useContext } from "react";
import { ThemeProvider, ThemeContext } from "./context/ThemeContext";
import Header from "./components/Header";
import Counter from "./components/Counter";
import TaskList from "./components/TaskList";

function MainContent() {
  const { theme } = useContext(ThemeContext);

  const themeStyles = {
    light: { background: "#f9f9f9", color: "#333", minHeight: "100vh", padding: 20 },
    dark: { background: "#333", color: "#f9f9f9", minHeight: "100vh", padding: 20 }
  };

  return (
    <div style={themeStyles[theme]}>
      <Header />
      <Counter label="Counter 1" />
      <Counter label="Counter 2" />
      <TaskList />
    </div>
  );
}

export default function App() {
  return (
    <ThemeProvider>
      <MainContent />
    </ThemeProvider>
  );
}