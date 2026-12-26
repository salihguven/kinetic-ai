"use client";

import { useEffect, useState } from "react";
import { Moon, Sun } from "@/components/KineticIcons";

export default function PublicThemeToggle() {
  const [light, setLight] = useState(() => typeof window !== "undefined" && window.localStorage.getItem("kinetic_ai_theme") === "light");

  useEffect(() => {
    document.documentElement.classList.toggle("public-light", light);
    return () => document.documentElement.classList.remove("public-light");
  }, [light]);

  const toggle = () => {
    const next = !light;
    setLight(next);
    window.localStorage.setItem("kinetic_ai_theme", next ? "light" : "dark");
    document.documentElement.classList.toggle("public-light", next);
  };

  return (
    <button type="button" onClick={toggle} aria-pressed={light} aria-label={light ? "Koyu temaya geç" : "Açık temaya geç"} title={light ? "Koyu tema" : "Açık tema"} className="touch-target inline-flex items-center justify-center rounded-xl border border-white/10 px-3 text-gray-300 transition hover:bg-white/[.06] hover:text-white public-theme-toggle">
      {light ? <Moon className="h-4 w-4" /> : <Sun className="h-4 w-4" />}
    </button>
  );
}
