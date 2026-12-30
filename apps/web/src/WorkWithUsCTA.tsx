import { CTAArrow } from "./CTAButtons.js";

type WorkWithUsCTAProps = {
  className?: string;
  href: string;
};

export function WorkWithUsCTA({ className = "", href }: WorkWithUsCTAProps) {
  return (
    <a className={`work-with-us-cta ${className}`.trim()} href={href}>
      <span className="work-with-us-cta__label">Work with us</span>
      <span aria-hidden="true" className="work-with-us-cta__sweep">
        <span className="work-with-us-cta__sweep-label">Work with us</span>
      </span>
      <span aria-hidden="true" className="work-with-us-cta__arrow">
        <CTAArrow />
      </span>
    </a>
  );
}
