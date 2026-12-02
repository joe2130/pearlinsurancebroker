import Link from "next/link";
import type { ReactNode } from "react";
import { Icon, type IconName } from "./Icon";

type Variant = "coral" | "teal" | "ink" | "ghost" | "light" | "outline-light";

interface Props {
  href: string;
  children: ReactNode;
  variant?: Variant;
  icon?: IconName | null;
  size?: "md" | "sm";
  className?: string;
  external?: boolean;
  ariaLabel?: string;
  tabIndex?: number;
}

/** Link styled as a button. Uses next/link for internal routes. */
export function ButtonLink({ href, children, variant = "ink", icon = "arrow-right", size = "md", className = "", external, ariaLabel, tabIndex }: Props) {
  const cls = `btn btn--${variant}${size === "sm" ? " btn--sm" : ""}${icon ? "" : " btn--plain"} ${className}`.trim();
  const inner = (
    <>
      <span>{children}</span>
      {icon ? (
        <span className="btn__icon" aria-hidden="true">
          <Icon name={icon} />
        </span>
      ) : null}
    </>
  );
  const isNative = external || /^(https?:|tel:|mailto:)/.test(href);
  if (isNative) {
    return (
      <a href={href} className={cls} aria-label={ariaLabel} tabIndex={tabIndex} {...(href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}>
        {inner}
      </a>
    );
  }
  return (
    <Link href={href} className={cls} aria-label={ariaLabel} tabIndex={tabIndex}>
      {inner}
    </Link>
  );
}

export function TextLink({ href, children, className = "", tone }: { href: string; children: ReactNode; className?: string; tone?: "light" | "ink" }) {
  return (
    <Link href={href} className={`link${tone ? ` link--${tone}` : ""} ${className}`.trim()}>
      {children}
      <Icon name="arrow-right" />
    </Link>
  );
}
