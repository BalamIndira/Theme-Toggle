import React, { useState } from "react";
import Dashboard from "./Dashboard";
import { ThemeContext } from "./ThemeContext";
import Navbar from "./Navbar";

export default function Contact() {
  const [theme, setTheme] = useState("light");
  const toggleTheme = () =>
    setTheme((prevTheme) => (prevTheme === "light" ? "dark" : "light"));

  const themeStyles = {
    backgroundColor: theme === "dark" ? "pink" : "#f2f2f2",
    color: theme === "dark" ? "#fff" : "#000",
    minHeight: "100vh",
    padding: "2rem",
    transition: "0.3s ease",
  };
  return (
    <div>
      <Navbar />
      <ThemeContext.Provider value={{ theme, toggleTheme }}>
        <div style={themeStyles}>
          <Dashboard />
        </div>
      </ThemeContext.Provider>
    </div>
  );
}
