import {
  useLayoutEffect,
  useRef,
  useState,
  type CSSProperties,
} from "react";

export type ClientLogo =
  | {
      name: string;
      alt: string;
      src: string;
    }
  | {
      name: string;
      wordmark: {
        primary: string;
        secondary: string;
      };
    };

type ClientLogoMarqueeProps = {
  logos: readonly ClientLogo[];
  speed?: number;
};

type MarqueeLayout = {
  copies: number;
  distance: number;
  ready: boolean;
};

type MarqueeStyle = CSSProperties & {
  "--client-logo-distance": string;
  "--client-logo-duration": string;
};

const initialLayout: MarqueeLayout = {
  copies: 2,
  distance: 1481,
  ready: false,
};

export function ClientLogoMarquee({
  logos,
  speed = 45,
}: ClientLogoMarqueeProps) {
  const viewportRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const sequenceRef = useRef<HTMLUListElement>(null);
  const [layout, setLayout] = useState(initialLayout);
  const [isLogoHovered, setIsLogoHovered] = useState(false);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(
    () =>
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches,
  );

  if (logos.length === 0) {
    throw new Error("ClientLogoMarquee requires at least one logo.");
  }
  if (!Number.isFinite(speed) || speed <= 0) {
    throw new Error("ClientLogoMarquee speed must be a positive number.");
  }

  useLayoutEffect(() => {
    const viewport = viewportRef.current;
    const track = trackRef.current;
    const sequence = sequenceRef.current;
    if (!viewport || !track || !sequence) return;

    const measure = () => {
      const gap = Number.parseFloat(
        window.getComputedStyle(track).columnGap,
      );
      const distance = sequence.getBoundingClientRect().width + gap;
      const copies = prefersReducedMotion
        ? 1
        : Math.max(
            2,
            Math.ceil((viewport.clientWidth + distance + gap) / distance),
          );

      if (!Number.isFinite(distance) || distance <= gap) {
        throw new Error("ClientLogoMarquee could not measure its logo row.");
      }

      setLayout((current) => {
        if (
          current.ready &&
          current.copies === copies &&
          Math.abs(current.distance - distance) < 0.1
        ) {
          return current;
        }
        return { copies, distance, ready: true };
      });
    };

    const resizeObserver = new ResizeObserver(measure);
    resizeObserver.observe(viewport);
    resizeObserver.observe(sequence);
    measure();
    return () => resizeObserver.disconnect();
  }, [logos, prefersReducedMotion]);

  useLayoutEffect(() => {
    const motionPreference = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    );
    const updateMotionPreference = () =>
      setPrefersReducedMotion(motionPreference.matches);

    updateMotionPreference();
    motionPreference.addEventListener("change", updateMotionPreference);
    return () =>
      motionPreference.removeEventListener("change", updateMotionPreference);
  }, []);

  const style: MarqueeStyle = {
    "--client-logo-distance": `${layout.distance}px`,
    "--client-logo-duration": `${layout.distance / speed}s`,
  };
  const copyCount = prefersReducedMotion ? 1 : layout.copies;

  return (
    <div
      className="client-logo-marquee"
      data-ready={layout.ready}
      data-paused={isLogoHovered}
      data-reduced-motion={prefersReducedMotion}
      style={style}
    >
      <div className="client-logo-marquee__viewport" ref={viewportRef}>
        <div className="client-logo-marquee__track" ref={trackRef}>
          {Array.from({ length: copyCount }, (_, copyIndex) => (
            <ul
              aria-hidden={copyIndex > 0}
              className="client-logo-marquee__sequence"
              key={copyIndex}
              ref={copyIndex === 0 ? sequenceRef : undefined}
            >
              {logos.map((logo) => (
                <li className="client-logo-marquee__item" key={logo.name}>
                  {"src" in logo ? (
                    <img
                      alt={logo.alt}
                      draggable={false}
                      onPointerEnter={(event) => {
                        if (event.pointerType === "mouse") {
                          setIsLogoHovered(true);
                        }
                      }}
                      onPointerLeave={(event) => {
                        if (event.pointerType === "mouse") {
                          setIsLogoHovered(false);
                        }
                      }}
                      src={logo.src}
                    />
                  ) : (
                    <span
                      aria-label={logo.name}
                      className="client-logo-marquee__wordmark"
                      onPointerEnter={(event) => {
                        if (event.pointerType === "mouse") {
                          setIsLogoHovered(true);
                        }
                      }}
                      onPointerLeave={(event) => {
                        if (event.pointerType === "mouse") {
                          setIsLogoHovered(false);
                        }
                      }}
                      role="img"
                    >
                      <span className="client-logo-marquee__wordmark-primary">
                        {logo.wordmark.primary}
                      </span>
                      <span className="client-logo-marquee__wordmark-secondary">
                        {logo.wordmark.secondary}
                      </span>
                    </span>
                  )}
                </li>
              ))}
            </ul>
          ))}
        </div>
      </div>
    </div>
  );
}
