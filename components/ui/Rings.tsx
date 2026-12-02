/** Concentric "pearl" rings — the site's signature ornament. Decorative only. */
export function Rings({ className = "", count = 6, spin = false }: { className?: string; count?: number; spin?: boolean }) {
  const rings = Array.from({ length: count }, (_, i) => 50 - i * (44 / count));
  return (
    <svg className={`rings ${spin ? "rings--spin" : ""} ${className}`} viewBox="0 0 100 100" aria-hidden="true" focusable="false">
      {rings.map((r, i) => (
        <circle key={i} cx="50" cy="50" r={r} strokeWidth={1} strokeOpacity={1 - i * (0.7 / count)} strokeDasharray={i % 2 ? "1 3" : undefined} />
      ))}
    </svg>
  );
}
