"use client";
import { useEffect, useState } from "react";

export default function ThemeToggle() {
  const [theme, setTheme] = useState<"dark" | "light">("dark");

  useEffect(() => {
    const saved = localStorage.getItem("fin-theme") as "dark" | "light" | null;
    if (saved) setTheme(saved);
  }, []);

  const toggle = () => {
    const next = theme === "dark" ? "light" : "dark";
    setTheme(next);
    document.documentElement.setAttribute("data-theme", next);
    localStorage.setItem("fin-theme", next);
  };

  return (
    <button onClick={toggle} className="theme-toggle" title="Toggle theme">
      <span>{theme === "dark" ? "☀" : "☾"}</span>
      <span>{theme === "dark" ? "LIGHT" : "DARK"}</span>
    </button>
  );
}
