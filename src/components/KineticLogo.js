// src/components/KineticLogo.js
"use client";

export default function KineticLogo({ size = 32, darkMode = true }) {
  const bg = darkMode ? "#f8fafc" : "#161a22";
  const fg = darkMode ? "#10141b" : "#f8fafc";

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 40 40"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="shrink-0 transition-transform duration-300 hover:scale-105"
      role="img"
      aria-label="KineticAI logosu"
    >
      <rect width="40" height="40" rx="12" fill={bg} />
      <rect x="1" y="1" width="38" height="38" rx="11" stroke={darkMode ? "#dfe5ed" : "#303746"} strokeWidth="1.5" />
      <path
        d="M13 10.5V29.5"
        stroke={fg}
        strokeWidth="3.4"
        strokeLinecap="round"
      />
      <path
        d="M26.5 11.5L16.5 20L26.5 28.5"
        stroke={fg}
        strokeWidth="3.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="28.5" cy="20" r="3" fill="#00b889" />
      <circle cx="28.5" cy="20" r="1.2" fill="#d9fff4" />
    </svg>
  );
}
