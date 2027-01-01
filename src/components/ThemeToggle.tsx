"use client";
import { Moon, Sun } from "lucide-react";

export default function ThemeToggle() {
  function toggle() {
    const next = document.documentElement.dataset.theme === "light" ? "dark" : "light";
    document.documentElement.dataset.theme = next;
    try { localStorage.setItem("theme", next); } catch {}
  }
  return (
    <button onClick={toggle} aria-label="Toggle light or dark mode" className="rounded-lg border border-mute/30 p-2 hover:text-mint">
      <Sun size={18} className="[[data-theme=light]_&]:hidden" />
      <Moon size={18} className="hidden [[data-theme=light]_&]:block" />
    </button>
  );
}
