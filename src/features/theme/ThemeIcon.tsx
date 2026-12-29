export default function ThemeIcon() {
  return (
    <svg viewBox="0 0 40 40" className="theme-icon" aria-hidden="true">
      <defs>
        <radialGradient id="theme-gold">
          <stop offset="55%" stopColor="#ffb14a" stopOpacity="0.75" />
          <stop offset="100%" stopColor="#ff8a1e" stopOpacity="0" />
        </radialGradient>
        <mask id="theme-shadow">
          <rect width="40" height="40" fill="#fff" />
          <circle cx="20" cy="23" r="6" fill="#000" className="theme-shadow" />
        </mask>
      </defs>

      <path d="M5 35 V15 L20 6 L35 15 V35" className="theme-roof" />
      <circle cx="20" cy="23" r="11" fill="url(#theme-gold)" className="theme-glow" />
      <circle cx="20" cy="23" r="6" className="theme-moon" />
      <path d="M20 14.5 V12 M20 31.5 V34 M11.5 23 H9 M28.5 23 H31 M14 17 L12.2 15.2 M26 17 L27.8 15.2 M14 29 L12.2 30.8 M26 29 L27.8 30.8" className="theme-rays" />
      <circle cx="20" cy="23" r="6" mask="url(#theme-shadow)" className="theme-sun" />
      <circle cx="20" cy="23" r="6" className="theme-ring" />
      <circle cx="24.4" cy="18.8" r="1.3" className="theme-spark" />
    </svg>
  );
}
