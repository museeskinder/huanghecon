type HomeBlinkProps = {
  className?: string;
};

export function HomeBlink({ className }: HomeBlinkProps) {
  return (
    <svg
      aria-hidden="true"
      className={`home-blink${className ? ` ${className}` : ""}`}
      focusable="false"
      viewBox="0 0 473 417.5"
    >
      <g className="home-blink__group">
        <circle
          className="home-blink__circle home-blink__circle--3"
          cx="236.25"
          cy="208.75"
          fill="white"
          fillOpacity="1"
          r="66.75"
        />
        <circle
          className="home-blink__circle home-blink__circle--2"
          cx="236.25"
          cy="208.75"
          fill="white"
          fillOpacity="1"
          r="66.75"
        />
        <circle
          className="home-blink__circle home-blink__circle--1"
          cx="236.25"
          cy="208.75"
          fill="white"
          fillOpacity="0.2"
          r="123.25"
        />
      </g>
    </svg>
  );
}
