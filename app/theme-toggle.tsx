"use client";

import { Moon, Sun } from "lucide-react";
import { useEffect } from "react";

const key = "portfolio-theme";

export default function ThemeToggle() {
  useEffect(() => {
    const system = window.matchMedia("(prefers-color-scheme: dark)");
    function sync() {
      let saved;
      try { saved = localStorage.getItem(key); } catch { return; }
      document.documentElement.dataset.theme = saved === "light" || saved === "dark"
        ? saved : system.matches ? "dark" : "light";
    }
    system.addEventListener("change", sync);
    window.addEventListener("storage", sync);
    return () => {
      system.removeEventListener("change", sync);
      window.removeEventListener("storage", sync);
    };
  }, []);

  function toggle() {
    const root = document.documentElement;
    const theme = root.dataset.theme === "dark" ? "light" : "dark";
    root.dataset.theme = theme;
    try { localStorage.setItem(key, theme); } catch {
      // Still allow switching when the browser blocks local storage.
    }
  }

  return (
    <button type="button" className="theme-toggle" onClick={toggle}>
      <span className="to-dark" title="Switch to dark mode">
        <Moon size={22} aria-hidden="true" />
        <span className="sr-only">Switch to dark mode</span>
      </span>
      <span className="to-light" title="Switch to light mode">
        <Sun size={22} aria-hidden="true" />
        <span className="sr-only">Switch to light mode</span>
      </span>
    </button>
  );
}
