"use client";
import { useState } from "react";
import { Download, Menu, X } from "lucide-react";
import ThemeToggle from "./ThemeToggle";
import { cn } from "@/lib/utils";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  return (
    <header className="sticky top-0 z-10 border-b border-mute/20 bg-bg">
      <nav className="shell flex flex-wrap items-center gap-3 py-3">
        <a href="#top" className="mr-auto text-xl font-bold text-mint">MKB</a>
        <div className={cn("order-last w-full flex-col gap-4 md:order-none md:flex md:w-auto md:flex-row md:gap-6", open ? "flex" : "hidden")}>
          {["About", "Skills", "Projects", "Journey", "Contact"].map((s) => (
            <a key={s} href={`#${s.toLowerCase()}`} onClick={() => setOpen(false)} className="link">{s}</a>
          ))}
        </div>
        <a href="/resume/resume.pdf" download className="btn-line !px-3 !py-2"><Download size={16} />Resume</a>
        <ThemeToggle />
        <button className="p-2 md:hidden" onClick={() => setOpen(!open)} aria-expanded={open} aria-label="Menu">
          {open ? <X /> : <Menu />}
        </button>
      </nav>
    </header>
  );
}
