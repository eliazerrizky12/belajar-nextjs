"use client";
import { useEffect, useState } from "react";

function ThemeSwitcher() {
  // Initialize with a function to avoid extra renders
  const [dark, setDark] = useState(() => {
    if (typeof window !== "undefined") {
      return localStorage.getItem("theme") === "dark-mode";
    }
    return false;
  });

  // Handle theme changes
  useEffect(() => {
    // Update DOM class
    if (dark) {
      document.body.classList.add("dark-mode");
    } else {
      document.body.classList.remove("dark-mode");
    }

    // Save to localStorage
    localStorage.setItem("theme", dark ? "dark-mode" : "light-mode");
  }, [dark]);

  return (
    <button
      id="theme-switcher"
      className="theme-switcher"
      onClick={() => setDark(!dark)}
    >
      {dark ? "🌙 Dark Mode" : "☀️ Light Mode"}
    </button>
  );
}

export default ThemeSwitcher;
