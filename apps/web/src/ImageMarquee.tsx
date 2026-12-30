import {
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
  type CSSProperties,
  type PointerEvent,
  type TransitionEvent as ReactTransitionEvent,
} from "react";

export type ImageMarqueeImage = {
  src: string;
  alt: string;
};

type ImageMarqueeProps = {
  images: readonly ImageMarqueeImage[];
  duration?: number;
  autoplayInterval?: number;
  transitionDuration?: number;
};

type ImageMarqueeStyle = CSSProperties & {
  "--image-marquee-distance": string;
  "--image-marquee-duration": string;
  "--image-marquee-start": string;
  "--carousel-offset": string;
  "--carousel-transition-duration": string;
};

type MarqueeLayout = {
  copies: number;
  distance: number;
  ready: boolean;
  startOffset: number;
};

type SwipeStart = {
  x: number;
  y: number;
};

const initialLayout: MarqueeLayout = {
  copies: 2,
  distance: 2400,
  ready: false,
  startOffset: 481,
};

export function ImageMarquee({
  images,
  duration = 20,
  autoplayInterval = 4000,
  transitionDuration = 400,
}: ImageMarqueeProps) {
  const desktopViewportRef = useRef<HTMLDivElement>(null);
  const desktopTrackRef = useRef<HTMLDivElement>(null);
  const sequenceRef = useRef<HTMLDivElement>(null);
  const carouselRef = useRef<HTMLDivElement>(null);
  const carouselTrackRef = useRef<HTMLDivElement>(null);
  const swipeStartRef = useRef<SwipeStart | null>(null);
  const [layout, setLayout] = useState(initialLayout);
  const [isInView, setIsInView] = useState(true);
  const [isPageVisible, setIsPageVisible] = useState(true);
  const [isHovering, setIsHovering] = useState(false);
  const [isRebasing, setIsRebasing] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);
  const [autoplayResetKey, setAutoplayResetKey] = useState(0);
  const [carouselStep, setCarouselStep] = useState(0);
  const [isCarouselViewport, setIsCarouselViewport] = useState(
    () =>
      typeof window !== "undefined" &&
      window.matchMedia("(max-width: 769px)").matches,
  );
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(
    () =>
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches,
  );
  const isCloneVisible = images.length > 1 && activeIndex === images.length;
  const displayedIndex = isCloneVisible ? 0 : activeIndex % images.length;
  useEffect(() => {
    const carouselQuery = window.matchMedia("(max-width: 769px)");
    const motionQuery = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    );
    const updateViewport = () =>
      setIsCarouselViewport(carouselQuery.matches);
    const updateMotionPreference = () => {
      setPrefersReducedMotion(motionQuery.matches);
    };

    updateViewport();
    updateMotionPreference();
    carouselQuery.addEventListener("change", updateViewport);
    motionQuery.addEventListener("change", updateMotionPreference);
    return () => {
      carouselQuery.removeEventListener("change", updateViewport);
      motionQuery.removeEventListener("change", updateMotionPreference);
    };
  }, []);

  useLayoutEffect(() => {
    if (isCarouselViewport) return;

    const viewport = desktopViewportRef.current;
    const track = desktopTrackRef.current;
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
  }, [images.length, isCarouselViewport, prefersReducedMotion]);

  useLayoutEffect(() => {
    if (!isCarouselViewport) return;

    const carousel = carouselRef.current;
    const track = carouselTrackRef.current;
    const firstSlide = track?.querySelector<HTMLElement>(
      ".image-marquee__mobile-slide",
    );

    if (!carousel || !track || !firstSlide) return;

    const measure = () => {
      const gap = Number.parseFloat(
        window.getComputedStyle(track).columnGap,
      );
      setCarouselStep(firstSlide.getBoundingClientRect().width + gap);
    };

    const resizeObserver = new ResizeObserver(measure);
    resizeObserver.observe(carousel);
    resizeObserver.observe(firstSlide);
    measure();

    return () => resizeObserver.disconnect();
  }, [isCarouselViewport, images.length]);

  useEffect(() => {
    const target = isCarouselViewport
      ? carouselRef.current
      : desktopViewportRef.current;
    if (!target || !("IntersectionObserver" in window)) return;

    const observer = new IntersectionObserver(([entry]) => {
      if (entry) setIsInView(entry.isIntersecting);
    });

    observer.observe(target);
    return () => observer.disconnect();
  }, [isCarouselViewport]);

  useEffect(() => {
    const updatePageVisibility = () =>
      setIsPageVisible(document.visibilityState === "visible");

    document.addEventListener("visibilitychange", updatePageVisibility);
    updatePageVisibility();
    return () =>
      document.removeEventListener("visibilitychange", updatePageVisibility);
  }, []);

  useEffect(() => {
    if (
      !isCarouselViewport ||
      images.length < 2 ||
      prefersReducedMotion ||
      isHovering
    ) {
      return;
    }

    const timeout = window.setTimeout(() => {
      setActiveIndex((index) => index + 1);
    }, autoplayInterval);

    return () => window.clearTimeout(timeout);
  }, [
    activeIndex,
    autoplayInterval,
    autoplayResetKey,
    displayedIndex,
    images.length,
    isCarouselViewport,
    prefersReducedMotion,
    isHovering,
  ]);

  useEffect(() => {
    if (!isRebasing) return;

    const frame = window.requestAnimationFrame(() => setIsRebasing(false));
    return () => window.cancelAnimationFrame(frame);
  }, [isRebasing]);

  const firstImage = images[0];
  if (!firstImage) {
    throw new Error("ImageMarquee requires at least one image.");
  }
  if (!Number.isFinite(duration) || duration <= 0) {
    throw new Error("ImageMarquee duration must be a positive number.");
  }
  if (!Number.isFinite(autoplayInterval) || autoplayInterval <= 0) {
    throw new Error("ImageMarquee autoplayInterval must be a positive number.");
  }
  if (!Number.isFinite(transitionDuration) || transitionDuration < 0) {
    throw new Error(
      "ImageMarquee transitionDuration must be a non-negative number.",
    );
  }

  const desktopTrackStyle: ImageMarqueeStyle = {
    "--image-marquee-distance": `${layout.distance}px`,
    "--image-marquee-duration": `${duration}s`,
    "--image-marquee-start": `-${layout.startOffset}px`,
    "--carousel-offset": "0px",
    "--carousel-transition-duration": `${transitionDuration}ms`,
  };
  const desktopPaused = isHovering || !isInView || !isPageVisible;
  const desktopCopyCount = prefersReducedMotion ? 1 : layout.copies;
  const carouselTrackStyle: ImageMarqueeStyle = {
    ...desktopTrackStyle,
    "--carousel-offset": `${activeIndex * carouselStep * -1}px`,
  };

  const goToImage = (index: number) => {
    setActiveIndex(index);
    setIsRebasing(false);
    setAutoplayResetKey((key) => key + 1);
  };

  const advanceCarousel = () => {
    if (images.length < 2) return;
    setActiveIndex((index) =>
      index >= images.length ? 1 : index + 1,
    );
    setAutoplayResetKey((key) => key + 1);
  };

  const handleCarouselTransitionEnd = (
    event: ReactTransitionEvent<HTMLDivElement>,
  ) => {
    if (
      event.target !== event.currentTarget ||
      event.propertyName !== "transform" ||
      activeIndex !== images.length
    ) {
      return;
    }

    setIsRebasing(true);
    setActiveIndex(0);
  };

  const handlePointerDown = (event: PointerEvent<HTMLDivElement>) => {
    if (event.pointerType !== "touch") return;
    swipeStartRef.current = { x: event.clientX, y: event.clientY };
  };

  const handleMarqueePointerEnter = (event: PointerEvent<HTMLDivElement>) => {
    if (
      event.pointerType !== "touch" &&
      window.matchMedia("(hover: hover)").matches
    ) {
      setIsHovering(true);
    }
  };

  const handleMarqueePointerLeave = (event: PointerEvent<HTMLDivElement>) => {
    if (
      event.pointerType !== "touch" &&
      window.matchMedia("(hover: hover)").matches
    ) {
      setIsHovering(false);
    }
  };

  const handlePointerUp = (event: PointerEvent<HTMLDivElement>) => {
    const start = swipeStartRef.current;
    swipeStartRef.current = null;
    if (!start || event.pointerType !== "touch") return;

    const deltaX = event.clientX - start.x;
    const deltaY = event.clientY - start.y;
    if (Math.abs(deltaX) < 40 || Math.abs(deltaX) < Math.abs(deltaY)) return;

    if (deltaX < 0) {
      advanceCarousel();
    } else {
      setActiveIndex((index) =>
        index <= 0 ? images.length - 1 : index - 1,
      );
      setAutoplayResetKey((key) => key + 1);
    }
  };

  return (
    <div
      className="image-marquee"
      onPointerEnter={handleMarqueePointerEnter}
      onPointerLeave={handleMarqueePointerLeave}
    >
      <div className="image-marquee__desktop">
        <div
          aria-label={
            prefersReducedMotion
              ? "Scrollable illustrative construction images"
              : undefined
          }
          className="image-marquee__desktop-viewport"
          onKeyDown={(event) => {
            if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;

            const viewport = desktopViewportRef.current;
            if (!viewport) return;

            event.preventDefault();
            viewport.scrollBy({
              left:
                event.key === "ArrowRight"
                  ? viewport.clientWidth
                  : -viewport.clientWidth,
            });
          }}
          ref={desktopViewportRef}
          role={prefersReducedMotion ? "region" : undefined}
          tabIndex={prefersReducedMotion ? 0 : undefined}
        >
          <div
            className="image-marquee__desktop-track"
            data-paused={desktopPaused}
            data-ready={layout.ready}
            ref={desktopTrackRef}
            style={desktopTrackStyle}
          >
            {Array.from({ length: desktopCopyCount }, (_, copyIndex) => (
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

      <div
        aria-label="Construction images"
        className="image-marquee__mobile"
        onPointerCancel={() => {
          swipeStartRef.current = null;
        }}
        onPointerDown={handlePointerDown}
        onPointerUp={handlePointerUp}
        ref={carouselRef}
        role="region"
      >
        <div className="image-marquee__mobile-viewport">
          <div
            className="image-marquee__mobile-track"
            data-rebasing={isRebasing}
            onTransitionEnd={handleCarouselTransitionEnd}
            ref={carouselTrackRef}
            style={carouselTrackStyle}
          >
            {images.map((image, imageIndex) => (
              <figure
                aria-hidden={imageIndex !== displayedIndex}
                className="image-marquee__mobile-slide"
                key={`${image.src}-${imageIndex}-mobile`}
              >
                <img
                  alt={image.alt}
                  decoding="async"
                  draggable={false}
                  src={image.src}
                />
              </figure>
            ))}
            {images.length > 1 && (
              <figure
                aria-hidden="true"
                className="image-marquee__mobile-slide"
                key="image-marquee-loop-clone"
              >
                <img
                  alt=""
                  decoding="async"
                  draggable={false}
                  src={firstImage.src}
                />
              </figure>
            )}
          </div>
        </div>
        <div className="image-marquee__mobile-controls">
          <div aria-label="Choose an image" className="image-marquee__dots">
            {images.map((image, imageIndex) => (
              <button
                aria-current={imageIndex === displayedIndex ? "true" : undefined}
                aria-label={`Go to image ${imageIndex + 1} of ${images.length}`}
                className="image-marquee__dot"
                key={`${image.src}-${imageIndex}-dot`}
                onClick={() => goToImage(imageIndex)}
                type="button"
              >
                <span aria-hidden="true" />
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
