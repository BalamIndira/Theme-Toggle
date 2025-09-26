import React, { useContext } from "react";
import { ThemeContext } from "./ThemeContext";

export default function Dashboard() {
  const { theme, toggleTheme } = useContext(ThemeContext);

  return (
    <div>
      Dashboard
      <h1>current Theme:{theme}</h1>
      <button
        onClick={toggleTheme}
        style={{
          padding: "0.5rem 1rem",
          marginTop: "1rem",
          cursor: "pointer",
          color: "#fff",
          border: "none",
          borderRadius:"5px",
          background:theme==="dark"?"#4e4ec8":"#333",
        }}
      >
        ToggleTheme
      </button>
    </div>
  );
}
