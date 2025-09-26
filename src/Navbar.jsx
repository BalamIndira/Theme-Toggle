import React, { useContext } from "react";
import { NavLink } from "react-router-dom";
import { ThemeContext } from "./ThemeContext";

export default function Navbar() {
  const linkstyle = {
    margin: "0 1rem",
    textDecoration: "none",
    fontweight: "10px",
    borderRadius: "10px",
    padding: "6px",
    transition: "0.3s ease",
  };

  // const Navbar=()=>{
  const { toggleTheme, theme } = useContext(ThemeContext);
  // }

  // const navStyles = {
  //   background: theme == "dark" ? "white" : "black",
  //   color: theme === "dark" ? "light" : "dark",
  //   padding: "1rem 2rem",
  //   display: "flex",
  //   alignItems: "center",
  //   borderRadius: "50px",
  //   justifyContent: "space-between",
  //   transition: "0.5s all",
  //   margin: "10px",
  // };

  return (
    <nav
      style={{
        background: "darkblue",
        padding: "1rem 3rem",
        display: "flex",
        alignItems: "center",
        borderRadius: "40px",
        justifyContent: "space-between",
        transition: "0.5s all",
        margin: "0px 10px 0px 10px",
      }}
    >
      <h2
        style={{
          color: "#fff",
          margin: "0",
          fontSize: "30px",
          fontFamily: "fantasy",
        }}
      >
        Disney
      </h2>
      <div>
        <NavLink
          to="/"
          style={({ isActive }) => ({
            ...linkstyle,
            color: isActive ? "#fff" : "#ddd",
            background: isActive ? "#4e4ec8" : "transparent",
          })}
        >
          Home
        </NavLink>
        <NavLink
          to="/about"
          style={({ isActive }) => ({
            ...linkstyle,
            color: isActive ? "#fff" : "#ddd",
            background: isActive ? "#4e4ec8" : "transparent",
          })}
        >
          About
        </NavLink>
        <NavLink
          to="/contact"
          style={({ isActive }) => ({
            ...linkstyle,
            color: isActive ? "#fff" : "#ddd",
            background: isActive ? "#4e4ec8" : "transparent",
          })}
        >
          Contact
        </NavLink>
      </div>
      <button
        onClick={toggleTheme}
        style={{
          border: "none",
          padding: "0.4rem 0.8rem",
          fontSize: "1rem",
          borderRadius: "8px",
          cursor: "pointer",
          background: theme === "light" ? "#333" : "#f2f2f2",
          color: theme === "light" ? "#fff" : "#000",
          transition: "0.3s ease",
        }}
      >
        {theme === "light" ? "😊" : "🌛"}
      </button>
    </nav>
  );
}
