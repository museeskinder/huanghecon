import type { MouseEventHandler } from "react";

type LinkedInIconLinkProps = {
  href?: string;
  label?: string;
  onClick?: MouseEventHandler<HTMLAnchorElement>;
};

export function LinkedInIconLink({
  href,
  label,
  onClick,
}: LinkedInIconLinkProps) {
  const className = `linkedin-icon-link${label ? " linkedin-icon-link--labeled" : ""}`;
  const icon = (
    <svg
      aria-hidden="true"
      focusable="false"
      height="29"
      viewBox="0 0 29 29"
      width="29"
    >
      <rect
        className="linkedin-icon-link__background"
        fill="#0076B2"
        height="27.64"
        rx="2"
        width="27.64"
        x="0.68"
        y="0.68"
      />
      <path
        d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.35V9h3.414v1.561h.049c.476-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 1 1 0-4.124 2.062 2.062 0 0 1 0 4.124zM7.119 20.452H3.554V9h3.565v11.452z"
        fill="#fff"
        transform="translate(4.45 4.47) scale(1.153 1.155) translate(-3.275 -3.309)"
      />
    </svg>
  );
  const content = (
    <>
      {icon}
      {label && <span>{label}</span>}
    </>
  );

  if (!href || href === "#") {
    return (
      <span
        aria-label={label ?? "LinkedIn"}
        className={`${className} linkedin-icon-link--unavailable`}
        role="img"
      >
        {content}
      </span>
    );
  }

  return (
    <a
      aria-label={label ?? "LinkedIn"}
      className={className}
      href={href}
      onClick={onClick}
    >
      {content}
    </a>
  );
}
