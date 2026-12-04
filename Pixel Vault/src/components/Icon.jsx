// A tiny set of inline SVG icons, so the app needs no icon library.
const paths = {
  search: <><circle cx="11" cy="11" r="7"/><path d="m20 20-4-4"/></>,
  heart: <path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1.1-1.1a5.5 5.5 0 0 0-7.8 7.8L12 21l8.8-8.6a5.5 5.5 0 0 0 0-7.8Z"/>,
  bag: <><path d="M4 8h16l-1.1 13H5.1L4 8Z"/><path d="M9 9V6a3 3 0 0 1 6 0v3"/></>,
  arrow: <><path d="M5 12h14"/><path d="m13 6 6 6-6 6"/></>,
  arrowUp: <><path d="M6 18 18 6"/><path d="M8 6h10v10"/></>,
  chevron: <path d="m9 18 6-6-6-6"/>,
  close: <><path d="M5 5 19 19"/><path d="M19 5 5 19"/></>,
  plus: <><path d="M12 5v14"/><path d="M5 12h14"/></>,
  minus: <path d="M5 12h14"/>,
  filter: <><path d="M4 7h16M7 12h10M10 17h4"/><circle cx="8" cy="7" r="2" fill="currentColor" stroke="none"/><circle cx="15" cy="12" r="2" fill="currentColor" stroke="none"/></>,
  grid: <><rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/><rect x="14" y="14" width="7" height="7"/></>,
  truck: <><path d="M3 6h11v11H3z"/><path d="M14 10h4l3 3v4h-7z"/><circle cx="7" cy="18" r="2"/><circle cx="18" cy="18" r="2"/></>,
  shield: <><path d="m12 2 8 4v6c0 5-3.5 8.5-8 10-4.5-1.5-8-5-8-10V6z"/><path d="m8.5 12 2.5 2.5 4.5-5"/></>,
  check: <path d="m4 12 5 5L20 6"/>,
  refresh: <><path d="M20 7v5h-5"/><path d="M4 17v-5h5"/><path d="M5.7 9A7 7 0 0 1 18.5 7l1.5 5M4 12l1.5 5A7 7 0 0 0 18.3 15"/></>,
  sparkle: <><path d="m12 2 2.5 7.5L22 12l-7.5 2.5L12 22l-2.5-7.5L2 12l7.5-2.5L12 2Z"/></>,
  gamepad: <><path d="M6.5 8h11A4 4 0 0 1 21.4 11l1 7a2.3 2.3 0 0 1-3.7 2l-2.8-2.2H8.1L5.3 20a2.3 2.3 0 0 1-3.7-2l1-7A4 4 0 0 1 6.5 8Z"/><path d="M7 11v5M4.5 13.5h5"/><path d="M16 12h.01M19 15h.01"/></>,
  trash: <><path d="M4 7h16M9 4h6M7 7l1 14h8l1-14M10 11v6M14 11v6"/></>,
  menu: <><path d="M4 6h16M4 12h16M4 18h16"/></>,
  volume: <><path d="M4 9v6h4l5 4V5L8 9z"/><path d="M17 9a5 5 0 0 1 0 6"/></>,
  external: <><path d="M13 5h6v6M19 5l-9 9"/><path d="M19 14v5H5V5h5"/></>,
};

export default function Icon({ name, size = 20, filled = false, className = '' }) {
  return (
    <svg className={className} width={size} height={size} viewBox="0 0 24 24"
      fill={filled ? 'currentColor' : 'none'} stroke="currentColor" strokeWidth="1.9"
      strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {paths[name] || paths.sparkle}
    </svg>
  );
}
