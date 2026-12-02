/**
 * Pearl line-icon set — 24×24, 1.5px stroke, round joins.
 * Drawn specifically for this site to keep a consistent, refined line language.
 */
const paths = {
  // ── Products
  building: <><path d="M4 21V5.5L12 3v18M12 21V8.5l8 2.5v10M2.5 21h19" /><path d="M7 8h2M7 11.5h2M7 15h2M15 13h2M15 16.5h2" /></>,
  scale: <><path d="M12 3v18M7 21h10M5 6h14M5 6l-3 7a3 3 0 0 0 6 0L5 6ZM19 6l-3 7a3 3 0 0 0 6 0l-3-7Z" /></>,
  people: <><circle cx="9" cy="8" r="3.2" /><path d="M3 20c.6-3.4 3-5.5 6-5.5s5.4 2.1 6 5.5" /><path d="M16 5.2a3 3 0 0 1 0 5.6M18.5 14.8c1.4.8 2.3 2.4 2.5 4.7" /></>,
  "heart-shield": <><path d="M12 21s-7.5-3.2-7.5-10V5.2L12 3l7.5 2.2V11c0 6.8-7.5 10-7.5 10Z" /><path d="M12 15.5s-3.2-2-3.2-4.2a1.7 1.7 0 0 1 3.2-.9 1.7 1.7 0 0 1 3.2.9c0 2.2-3.2 4.2-3.2 4.2Z" /></>,
  home: <><path d="M3.5 10.5 12 4l8.5 6.5M5.5 9v11h13V9" /><path d="M10 20v-5.5h4V20" /></>,
  flame: <><path d="M12 21c-3.9 0-6.5-2.6-6.5-6.2 0-3.9 3.6-5.8 3.9-10.3 2.6 1.4 4.6 4 4.4 6.6 1-.6 1.6-1.8 1.7-2.8 1.8 1.6 3 3.9 3 6.5 0 3.6-2.6 6.2-6.5 6.2Z" /><path d="M12 21c-1.6 0-2.7-1.1-2.7-2.6 0-1.8 1.6-2.4 2.2-4.1 1.8 1 3.2 2.4 3.2 4.1 0 1.5-1.1 2.6-2.7 2.6Z" /></>,
  factory: <><path d="M2.5 21V11l5 3v-3l5 3v-3l5 3V4h3.5v17h-18.5Z" /><path d="M6 17.5h2M10.5 17.5h2M15 17.5h2" /></>,
  lock: <><rect x="4.5" y="10.5" width="15" height="10.5" rx="2" /><path d="M8 10.5V7.5a4 4 0 0 1 8 0v3M12 14.5v3" /></>,
  gear: <><circle cx="12" cy="12" r="3" /><path d="M12 2.8v2.4M12 18.8v2.4M2.8 12h2.4M18.8 12h2.4M5.5 5.5l1.7 1.7M16.8 16.8l1.7 1.7M5.5 18.5l1.7-1.7M16.8 7.2l1.7-1.7" /><circle cx="12" cy="12" r="6.6" /></>,
  chip: <><rect x="6" y="6" width="12" height="12" rx="1.5" /><rect x="9.5" y="9.5" width="5" height="5" rx=".5" /><path d="M9 2.5V6M15 2.5V6M9 18v3.5M15 18v3.5M2.5 9H6M2.5 15H6M18 9h3.5M18 15h3.5" /></>,
  layers: <><path d="m12 3 9 4.8-9 4.8-9-4.8L12 3Z" /><path d="m3 12.2 9 4.8 9-4.8M3 16.4l9 4.8 9-4.8" /></>,
  coins: <><ellipse cx="9" cy="7" rx="6" ry="2.8" /><path d="M3 7v4c0 1.5 2.7 2.8 6 2.8s6-1.3 6-2.8V7" /><path d="M9 17.6c-3.3 0-6-1.3-6-2.8M15 13c3.3 0 6 1.2 6 2.7 0 1.6-2.7 2.8-6 2.8s-6-1.2-6-2.8M21 15.7v3.6c0 1.5-2.7 2.7-6 2.7s-6-1.2-6-2.7v-3.6" /></>,
  ship: <><path d="M3 15.5 4.8 20h14.4l1.8-4.5L12 13l-9 2.5Z" /><path d="M6 14.2V8.5h12v5.7M12 8.5V4M9.5 4h5" /><path d="M2 21.5c1.7 0 1.7-1 3.3-1s1.7 1 3.4 1 1.6-1 3.3-1 1.7 1 3.3 1 1.7-1 3.4-1 1.6 1 3.3 1" /></>,
  crane: <><path d="M6 21V3.5M3 21h8M6 3.5l15 3H6M18 6.5V11" /><path d="M16.5 11h3v2.5h-3zM6 8l4-4.5M6 12l4-5.5" /></>,
  id: <><rect x="3" y="5" width="18" height="14" rx="2" /><circle cx="8.5" cy="11" r="2" /><path d="M5.5 16c.5-1.4 1.6-2.2 3-2.2s2.5.8 3 2.2M14 10h4M14 13.5h3" /></>,
  truck: <><path d="M2.5 6.5h11v10h-11zM13.5 10h4l3 3.5v3h-7" /><circle cx="6.5" cy="17.5" r="1.8" /><circle cx="17" cy="17.5" r="1.8" /></>,
  helmet: <><path d="M3.5 16.5a8.5 8.5 0 0 1 17 0" /><path d="M2.5 16.5h19v2.5h-19zM10 8.3V5.5h4v2.8M8 9.5 7 13M16 9.5l1 3.5" /></>,
  pulse: <><path d="M12 20.5s-8.5-4.8-8.5-11A4.6 4.6 0 0 1 12 6.8a4.6 4.6 0 0 1 8.5 2.7c0 6.2-8.5 11-8.5 11Z" /><path d="M6 12h3l1.5-2.5 2 5 1.5-2.5h4" /></>,
  bandage: <><rect x="1.8" y="8.2" width="20.4" height="7.6" rx="3.8" transform="rotate(-45 12 12)" /><path d="M9.5 9.5l5 5M10.5 12.5h.01M12.5 10.5h.01M11.5 13.5h.01M13.5 11.5h.01" /></>,
  stethoscope: <><path d="M5 3.5H4v6a5 5 0 0 0 10 0v-6h-1" /><path d="M9 14.5v1.5a5 5 0 0 0 10 0v-2" /><circle cx="19" cy="12" r="2" /></>,
  briefcase: <><rect x="3" y="7" width="18" height="13" rx="2" /><path d="M8.5 7V5.5a2 2 0 0 1 2-2h3a2 2 0 0 1 2 2V7M3 12.5h18M10.5 12.5v2h3v-2" /></>,
  flask: <><path d="M9.5 3h5M10.5 3v6L4.8 18.3A1.8 1.8 0 0 0 6.3 21h11.4a1.8 1.8 0 0 0 1.5-2.7L13.5 9V3" /><path d="M7.3 15h9.4" /></>,
  document: <><path d="M6 2.8h8l4.5 4.5v13.9H6z" /><path d="M14 2.8v4.5h4.5M9 12h6.5M9 15.5h6.5M9 8.5h2.5" /></>,
  eye: <><path d="M2 12s3.6-6.5 10-6.5S22 12 22 12s-3.6 6.5-10 6.5S2 12 2 12Z" /><circle cx="12" cy="12" r="3" /></>,
  "shield-code": <><path d="M12 21s-7.5-3.2-7.5-10V5.2L12 3l7.5 2.2V11c0 6.8-7.5 10-7.5 10Z" /><path d="m10 9.8-2.2 2.2 2.2 2.2M14 9.8l2.2 2.2-2.2 2.2" /></>,
  chart: <><path d="M3 3.5V21h18" /><path d="m6.5 15.5 4-4.5 3 3 6-7" /><path d="M15.5 7h4v4" /></>,
  "check-doc": <><path d="M6 2.8h8l4.5 4.5v13.9H6z" /><path d="M14 2.8v4.5h4.5M9 14l2.2 2.2L15.5 12" /></>,
  "plus-stack": <><rect x="3" y="13" width="18" height="7.5" rx="2" /><path d="M5.5 9.5h13M8 6h8M12 15v4M10 17h4" /></>,
  plane: <><path d="M10.4 13.6 3 11l1.6-1.6 8.6.9 4.6-4.6a2 2 0 0 1 2.8 2.8l-4.6 4.6.9 8.6L15.3 23l-2.6-7.4" transform="translate(0 -1.5)" /><path d="m6 18 2.5-2.5" /></>,
  car: <><path d="M3 15.5V12l2-5h14l2 5v3.5a1 1 0 0 1-1 1h-1M5 16.5H4a1 1 0 0 1-1-1M3.5 11.5h17" /><circle cx="7.5" cy="16.5" r="1.8" /><circle cx="16.5" cy="16.5" r="1.8" /><path d="M9.3 16.5h5.4" /></>,

  // ── Why Pearl / brand
  target: <><circle cx="12" cy="12" r="8.5" /><circle cx="12" cy="12" r="4.8" /><circle cx="12" cy="12" r="1.2" /></>,
  compass: <><circle cx="12" cy="12" r="9" /><path d="m15.5 8.5-2 5-5 2 2-5 5-2Z" /></>,
  headset: <><path d="M4 14v-2a8 8 0 0 1 16 0v2" /><rect x="3" y="13" width="4" height="6" rx="1.5" /><rect x="17" y="13" width="4" height="6" rx="1.5" /><path d="M19 19c0 1.5-1.5 2.5-4 2.5h-2" /></>,
  handshake: <><path d="m11 7.5-2-1.6a2 2 0 0 0-2.6.1L2.5 9.5v6l3 .5" /><path d="m13 7 2.2-1.4a2 2 0 0 1 2.3.1l4 3.3v6.5l-3.5 1" /><path d="M5.5 16 9 19.3a1.5 1.5 0 0 0 2.1-.1l.4-.4.5.4a1.4 1.4 0 0 0 2-.1l.2-.3.4.2a1.4 1.4 0 0 0 1.8-.6 1.4 1.4 0 0 0 1.6-1.6L13 9.5l-2.6 2a1.8 1.8 0 0 1-2.4-2.6L11 6" /></>,
  cpu: <><rect x="4" y="4" width="16" height="16" rx="3" /><path d="M8.5 12h2l1-2.5 1.5 5 1-2.5h1.5" /></>,
  link: <><path d="M10 14a4.5 4.5 0 0 0 6.4 0l3-3a4.5 4.5 0 0 0-6.4-6.4l-1 1" /><path d="M14 10a4.5 4.5 0 0 0-6.4 0l-3 3a4.5 4.5 0 0 0 6.4 6.4l1-1" /></>,
  shield: <><path d="M12 21s-7.5-3.2-7.5-10V5.2L12 3l7.5 2.2V11c0 6.8-7.5 10-7.5 10Z" /><path d="m8.8 12 2.2 2.2 4.2-4.4" /></>,
  clipboard: <><rect x="5" y="4.5" width="14" height="17" rx="2" /><path d="M9 4.5V3h6v1.5M8.5 10.5h7M8.5 14h7M8.5 17.5h4" /></>,
  phone: <><path d="M5 3.5h3.3l1.6 4.2-2.2 1.4a11.5 11.5 0 0 0 5.2 5.2l1.4-2.2 4.2 1.6V17a2.5 2.5 0 0 1-2.7 2.5C9.4 19 5 14.6 4.5 6.2A2.5 2.5 0 0 1 5 3.5Z" /></>,
  mail: <><rect x="2.8" y="5" width="18.4" height="14" rx="2" /><path d="m3.5 6.5 8.5 6.5 8.5-6.5" /></>,
  whatsapp: <><path d="M3.5 20.5 4.8 16A8.5 8.5 0 1 1 8 19.2l-4.5 1.3Z" /><path d="M9 8.2c.2-.4.6-.5 1-.4l.7 1.6c.1.3 0 .6-.2.8l-.5.5c.6 1.3 1.6 2.3 2.9 2.9l.5-.5c.2-.2.5-.3.8-.2l1.6.7c.1.4 0 .8-.4 1-1 .7-2.3.8-3.4.2a8.4 8.4 0 0 1-3.2-3.2c-.6-1.1-.5-2.4.2-3.4Z" /></>,
  pin: <><path d="M12 21s-6.5-5.6-6.5-11a6.5 6.5 0 0 1 13 0c0 5.4-6.5 11-6.5 11Z" /><circle cx="12" cy="10" r="2.4" /></>,
  clock: <><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3.2 2" /></>,
  quote: <><path d="M4 18.5c0-6 1.5-9.6 6-12M14 18.5c0-6 1.5-9.6 6-12" /><path d="M4 18.5h5v-5H4zM14 18.5h5v-5h-5z" /></>,

  // ── UI
  "arrow-right": <path d="M4 12h16M14 6l6 6-6 6" />,
  "arrow-left": <path d="M20 12H4M10 6l-6 6 6 6" />,
  "arrow-up-right": <path d="M7 17 17 7M8 7h9v9" />,
  "chevron-down": <path d="m6 9 6 6 6-6" />,
  plus: <path d="M12 5v14M5 12h14" />,
  pause: <path d="M9 6v12M15 6v12" />,
  play: <path d="M8 5.5v13l10.5-6.5L8 5.5Z" />,
  check: <path d="m5 12.5 4.5 4.5L19 7.5" />,
  menu: <path d="M3.5 7h17M3.5 12h17M3.5 17h11" />,
  close: <path d="M6 6l12 12M18 6 6 18" />,
  chat: <><path d="M4.5 18.8V6.5a2 2 0 0 1 2-2h11a2 2 0 0 1 2 2v8.3a2 2 0 0 1-2 2H8.3l-3.8 2Z" /><path d="M8.5 9.3h7M8.5 12.3h4.5" /></>,
  send: <path d="M4 12 20 4.5l-4 15-4.5-6L4 12Zm7.5 1.5L20 4.5" />,
  alert: <><circle cx="12" cy="12" r="9" /><path d="M12 7.5v5.5M12 16.3v.2" /></>,
  facebook: <path d="M14 8h2.5V4.5H14A3.5 3.5 0 0 0 10.5 8v2.5H8V14h2.5v6.5H14V14h2.5l.5-3.5h-3V8.5c0-.3.2-.5.5-.5Z" />,
  instagram: <><rect x="3.5" y="3.5" width="17" height="17" rx="5" /><circle cx="12" cy="12" r="4" /><path d="M17 7h.01" /></>,
} as const;

export type IconName = keyof typeof paths;

export function Icon({
  name,
  size = 24,
  className,
  strokeWidth = 1.5,
  title,
}: {
  name: IconName;
  size?: number;
  className?: string;
  strokeWidth?: number;
  title?: string;
}) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden={title ? undefined : true}
      role={title ? "img" : undefined}
      focusable="false"
    >
      {title ? <title>{title}</title> : null}
      {paths[name]}
    </svg>
  );
}
