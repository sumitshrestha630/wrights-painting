/* global React */
const ICONS = {
  home: <><path d="M3 21l9-9 9 9"/><path d="M5 21V11l7-7 7 7v10"/><path d="M9 21v-6h6v6"/></>,
  brush: <><path d="M14 6l4 4"/><path d="M3 21l4-1 14-14-3-3L4 17l-1 4z"/></>,
  hammer: <><path d="M15 12l-8 8-3-3 8-8"/><path d="M10 7l5-5 7 7-5 5z"/><path d="M12 9l3 3"/></>,
  roller: <><rect x="3" y="4" width="14" height="6" rx="1"/><path d="M17 7h3v4H8"/><path d="M8 11v3"/><path d="M6 14h4v7H6z"/></>,
  door: <><path d="M5 21V5a2 2 0 012-2h10a2 2 0 012 2v16"/><path d="M3 21h18"/><circle cx="15" cy="12" r=".8" fill="currentColor"/></>,
  clock: <><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></>,
  star: <><path d="M12 2l3 6 6 1-4.5 4.5L18 20l-6-3-6 3 1.5-6.5L3 9l6-1z"/></>,
  shield: <><path d="M12 2l8 4v6c0 5-3.5 8.5-8 10-4.5-1.5-8-5-8-10V6z"/><path d="M9 12l2 2 4-4"/></>,
  pin: <><path d="M21 10c0 7-9 12-9 12s-9-5-9-12a9 9 0 0118 0z"/><circle cx="12" cy="10" r="3"/></>,
  phone: <><path d="M22 16.9V20a2 2 0 01-2.2 2 19.8 19.8 0 01-17.6-17.6A2 2 0 014.1 2H7l2 5-2.5 1.5a14 14 0 006 6L14 12l5 2z"/></>,
  arrow: <><path d="M5 12h14"/><path d="M13 5l7 7-7 7"/></>,
  check: <><path d="M5 12l4 4 10-10"/></>,
  mail: <><rect x="3" y="5" width="18" height="14" rx="1.5"/><path d="M3 6l9 7 9-7"/></>,
  spray: <><path d="M9 3h2v4H9z"/><path d="M7 7h6v3H7z"/><rect x="8" y="10" width="4" height="11" rx="1"/><circle cx="15" cy="4" r=".7" fill="currentColor"/><circle cx="17" cy="6" r=".7" fill="currentColor"/><circle cx="15" cy="8" r=".7" fill="currentColor"/></>,
  square: <><path d="M3 3v18h18"/><path d="M3 3l12 12"/></>,
  menu: <><path d="M4 7h16M4 12h16M4 17h16"/></>,
  x: <><path d="M6 6l12 12M18 6L6 18"/></>,
};

function Icon({ name, size = 20, stroke = 2, style, className }) {
  return (
    <svg
      viewBox="0 0 24 24"
      width={size}
      height={size}
      fill="none"
      stroke="currentColor"
      strokeWidth={stroke}
      strokeLinecap="round"
      strokeLinejoin="round"
      style={style}
      className={className}
      aria-hidden="true"
    >
      {ICONS[name] || null}
    </svg>
  );
}

window.Icon = Icon;
