import {
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
  type CSSProperties,
} from "react";

export type ImageMarqueeImage = {
  src: string;
  alt: string;
};

type ImageMarqueeProps = {
  images: readonly ImageMarqueeImage[];
  duration?: number;
};

type ImageMarqueeStyle = CSSProperties & {
  "--image-marquee-distance": string;
  "--image-marquee-duration": string;
  "--image-marquee-start": string;
};

type MarqueeLayout = {
  copies: number;
  distance: number;
  ready: boolean;
  startOffset: number;
};

const initialLayout: MarqueeLayout = {
  copies: 2,
  distance: 2400,
  ready: false,
  startOffset: 481,
};

export function ImageMarquee({
  images,
  duration = 10,
}: ImageMarqueeProps) {
  const viewportRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const sequenceRef = useRef<HTMLDivElement>(null);
  const [layout, setLayout] = useState(initialLayout);
  const [isPaused, setIsPaused] = useState(false);
  const [isInView, setIsInView] = useState(true);
  const [isPageVisible, setIsPageVisible] = useState(true);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(
    () =>
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches,
  );

  useEffect(() => {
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

  useLayoutEffect(() => {
    const viewport = viewportRef.current;
    const track = trackRef.current;
    const sequence = sequenceRef.current;
    const firstImage = sequence?.querySelector("img");

    if (!viewport || !track || !sequence || !firstImage) return;

    const measure = () => {
      const gap = Number.parseFloat(
        window.getComputedStyle(track).columnGap,
      );
      const distance = sequence.getBoundingClientRect().width + gap;
      const startOffset =
        firstImage.getBoundingClientRect().width + gap + 1;
      const copies = prefersReducedMotion
        ? 1
        : Math.max(
            2,
            Math.ceil(
              (viewport.clientWidth + startOffset + distance + gap) /
                distance,
            ),
          );

      setLayout((current) => {
        if (
          current.copies === copies &&
          current.distance === distance &&
          current.startOffset === startOffset &&
          current.ready
        ) {
          return current;
        }

        return { copies, distance, ready: true, startOffset };
      });
    };

    const resizeObserver = new ResizeObserver(measure);
    resizeObserver.observe(viewport);
    resizeObserver.observe(sequence);
    measure();

    return () => resizeObserver.disconnect();
  }, [images.length, prefersReducedMotion]);

  useEffect(() => {
    const viewport = viewportRef.current;
    if (!viewport || !("IntersectionObserver" in window)) return;

    const observer = new IntersectionObserver(([entry]) => {
      if (entry) setIsInView(entry.isIntersecting);
    });

    observer.observe(viewport);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const updatePageVisibility = () =>
      setIsPageVisible(document.visibilityState === "visible");

    document.addEventListener("visibilitychange", updatePageVisibility);
    updatePageVisibility();
    return () =>
      document.removeEventListener("visibilitychange", updatePageVisibility);
  }, []);

  if (images.length === 0) {
    throw new Error("ImageMarquee requires at least one image.");
  }
  if (!Number.isFinite(duration) || duration <= 0) {
    throw new Error("ImageMarquee duration must be a positive number.");
  }

  const trackStyle: ImageMarqueeStyle = {
    "--image-marquee-distance": `${layout.distance}px`,
    "--image-marquee-duration": `${duration}s`,
    "--image-marquee-start": `-${layout.startOffset}px`,
  };
  const shouldPause = isPaused || !isInView || !isPageVisible;
  const copyCount = prefersReducedMotion ? 1 : layout.copies;

  return (
    <div className="image-marquee">
      {!prefersReducedMotion && (
        <div className="image-marquee__controls">
          <button
            aria-label={
              isPaused ? "Play image movement" : "Pause image movement"
            }
            className="image-marquee__toggle"
            onClick={() => setIsPaused((paused) => !paused)}
            type="button"
          >
            <svg
              aria-hidden="true"
              fill="none"
              height="16"
              viewBox="0 0 16 16"
              width="16"
            >
              {isPaused ? (
                <path d="M5.5 3.75 12 8l-6.5 4.25V3.75Z" fill="currentColor" />
              ) : (
                <path
                  d="M5.5 4v8M10.5 4v8"
                  stroke="currentColor"
                  strokeLinecap="round"
                  strokeWidth="1.75"
                />
              )}
            </svg>
            <span>{isPaused ? "Play" : "Pause"}</span>
          </button>
        </div>
      )}
      <div
        aria-label={
          prefersReducedMotion
            ? "Scrollable illustrative construction images"
            : undefined
        }
        className="image-marquee__viewport"
        onKeyDown={(event) => {
          if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;

          const viewport = viewportRef.current;
          if (!viewport) return;

          event.preventDefault();
          viewport.scrollBy({
            left:
              event.key === "ArrowRight"
                ? viewport.clientWidth
                : -viewport.clientWidth,
          });
        }}
        ref={viewportRef}
        role={prefersReducedMotion ? "region" : undefined}
        tabIndex={prefersReducedMotion ? 0 : undefined}
      >
        <div
          className="image-marquee__track"
          data-paused={shouldPause}
          data-ready={layout.ready}
          ref={trackRef}
          style={trackStyle}
        >
          {Array.from({ length: copyCount }, (_, copyIndex) => (
            <div
              aria-hidden={copyIndex > 0}
              className="image-marquee__sequence"
              key={copyIndex}
              ref={copyIndex === 0 ? sequenceRef : undefined}
            >
              {images.map((image, imageIndex) => (
                <figure
                  className="image-marquee__card"
                  key={`${image.src}-${imageIndex}`}
                >
                  <img
                    alt={image.alt}
                    decoding="async"
                    draggable={false}
                    src={image.src}
                  />
                </figure>
              ))}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
