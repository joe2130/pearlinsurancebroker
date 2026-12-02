import { Fragment, type ElementType, type ReactNode } from "react";

interface Part {
  text: string;
  className?: string;
}

/**
 * Renders text as individually-wrapped words for a word-by-word reveal.
 * Revealed by the global RevealObserver (data-reveal-split) or immediately
 * when `immediate` is set (hero, above-the-fold).
 * Screen readers receive the plain sentence via aria-label.
 */
export function SplitText({
  as: Tag = "h2",
  parts,
  className = "",
  immediate = false,
  delay = 0,
  id,
  after,
}: {
  as?: ElementType;
  parts: (string | Part)[];
  className?: string;
  immediate?: boolean;
  delay?: number;
  id?: string;
  after?: ReactNode;
}) {
  const normalised = parts.map((p) => (typeof p === "string" ? { text: p } : p));
  const label = normalised.map((p) => p.text).join(" ").replace(/\s+/g, " ").trim();
  let i = 0;
  return (
    <Tag
      id={id}
      className={`split ${className}`.trim()}
      aria-label={label}
      data-reveal-split={immediate ? "immediate" : ""}
      style={delay ? ({ "--split-delay": `${delay}ms` } as React.CSSProperties) : undefined}
    >
      {normalised.map((part, pi) => (
        <Fragment key={pi}>
          <span className={part.className} aria-hidden="true">
            {part.text
              .split(/\s+/)
              .filter(Boolean)
              .map((word, wi, arr) => {
                const idx = i++;
                return (
                  <Fragment key={wi}>
                    <span className="w">
                      <span style={{ "--i": idx } as React.CSSProperties}>{word}</span>
                    </span>
                    {wi < arr.length - 1 ? " " : null}
                  </Fragment>
                );
              })}
          </span>
          {/* Space between parts lives outside the (possibly inline-block) part span */}
          {pi < normalised.length - 1 ? " " : null}
        </Fragment>
      ))}
      {after}
    </Tag>
  );
}
