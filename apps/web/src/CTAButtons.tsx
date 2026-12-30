type CTAButtonsProps = {
  workHref: string;
  whatsAppHref: string;
};

export function CTAArrow() {
  return (
    <svg
      aria-hidden="true"
      focusable="false"
      fill="none"
      height="20"
      viewBox="0 0 20 20"
      width="20"
    >
      <path
        d="M4.167 10H15.833 M15.833 10L10.833 5 M15.833 10L10.833 15"
        stroke="#101014"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="1.83"
      />
    </svg>
  );
}

export function CTAButtons({ workHref, whatsAppHref }: CTAButtonsProps) {
  return (
    <div className="cta-buttons">
      <a className="cta-buttons__link cta-buttons__link--work" href={workHref}>
        <span className="cta-buttons__label">Work with us</span>
        <span aria-hidden="true" className="cta-buttons__sweep">
          <span className="cta-buttons__sweep-label">Work with us</span>
        </span>
        <span aria-hidden="true" className="cta-buttons__arrow">
          <CTAArrow />
        </span>
      </a>
      <a
        className="cta-buttons__link cta-buttons__link--whatsapp"
        href={whatsAppHref}
        rel="noreferrer"
        target="_blank"
      >
        <span className="cta-buttons__label">Message on WhatsApp</span>
        <span aria-hidden="true" className="cta-buttons__sweep" />
        <span aria-hidden="true" className="cta-buttons__arrow">
          <CTAArrow />
        </span>
      </a>
    </div>
  );
}
