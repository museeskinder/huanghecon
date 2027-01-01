import { useEffect, useRef, useState } from "react";
import { additionalCapability, services } from "@huang-he/shared";

type ServiceSlug = (typeof services)[number]["slug"];

type ServicePhoto = {
  id: string;
  src: string;
  alt: string;
  objectPosition: string;
};

type ServicePhotoSource = Omit<ServicePhoto, "id">;

const defaultPhoto: ServicePhoto = {
  id: "default",
  src: "/media/construction-site.jpg",
  alt: "Illustrative construction site with workers preparing a building foundation",
  objectPosition: "center",
};

const servicePhotoBySlug: Record<ServiceSlug, ServicePhotoSource> = {
  "building-construction": {
    src: "/media/site-work.jpg",
    alt: "Illustrative construction workers placing steel reinforcement",
    objectPosition: "52% 50%",
  },
  "bridge-construction": {
    src: "/media/about-metro.jpg",
    alt: "Illustrative urban infrastructure construction site",
    objectPosition: "60% 50%",
  },
  "road-construction": {
    src: "/media/about-roadwork.jpg",
    alt: "Illustrative road construction materials and work site",
    objectPosition: "50% 60%",
  },
  "excavation-earthwork": {
    src: "/media/about-metro.jpg",
    alt: "Illustrative excavation at an urban infrastructure site",
    objectPosition: "35% 50%",
  },
  "structural-support": {
    src: "/media/site-work.jpg",
    alt: "Illustrative structural reinforcement work at a construction site",
    objectPosition: "72% 50%",
  },
  "equipment-rental": {
    src: "/media/about-asphalt.jpg",
    alt: "Illustrative asphalt equipment handling construction materials",
    objectPosition: "55% 50%",
  },
};

const servicePhotos: ServicePhoto[] = [
  defaultPhoto,
  ...services.map((service) => ({
    id: service.slug,
    ...servicePhotoBySlug[service.slug],
  })),
];

const serviceLayouts = [
  { height: 199, topOffset: 11 },
  { height: 241, topOffset: -5 },
  { height: 191, topOffset: 15 },
  { height: 187, topOffset: 18 },
  { height: 198, topOffset: 25 },
  { height: 181, topOffset: 22 },
] as const;

const collapsedLayout = { height: 72, topOffset: 78 };

function ServicePlusIcon({ expanded }: { expanded: boolean }) {
  return (
    <svg
      aria-hidden="true"
      className={`plus-icon${expanded ? " plus-icon--open" : ""}`}
      fill="none"
      viewBox="0 0 20 20"
    >
      <path d="M10 4v12M4 10h12" />
    </svg>
  );
}

export function ServicesSelector() {
  const [openService, setOpenService] = useState<ServiceSlug | null>(null);
  const [expandedHeight, setExpandedHeight] = useState<number | null>(null);
  const [loadedPhotos, setLoadedPhotos] = useState<ReadonlySet<string>>(
    () => new Set(),
  );
  const [visiblePhotoId, setVisiblePhotoId] = useState(defaultPhoto.id);
  const panelRefs = useRef(new Map<ServiceSlug, HTMLDivElement>());

  const openIndex = services.findIndex(
    (service) => service.slug === openService,
  );
  const selectedPhotoId = openService ?? defaultPhoto.id;
  const layout = openIndex < 0
    ? collapsedLayout
    : serviceLayouts[openIndex] ?? collapsedLayout;
  const visiblePhoto = servicePhotos.find(
    (photo) => photo.id === visiblePhotoId,
  );

  useEffect(() => {
    if (loadedPhotos.has(selectedPhotoId)) {
      setVisiblePhotoId(selectedPhotoId);
    }
  }, [loadedPhotos, selectedPhotoId]);

  useEffect(() => {
    if (!openService) return;

    const index = services.findIndex((service) => service.slug === openService);
    const rowLayout = serviceLayouts[index];
    const panel = panelRefs.current.get(openService);
    if (!rowLayout || !panel) {
      throw new Error(`Unable to measure service panel: ${openService}`);
    }

    const updateExpandedHeight = () => {
      const needsContentHeight = window.matchMedia(
        "(max-width: 1100px)",
      ).matches;
      setExpandedHeight(
        needsContentHeight ? 73 + panel.scrollHeight : rowLayout.height,
      );
    };

    updateExpandedHeight();
    window.addEventListener("resize", updateExpandedHeight);
    return () => window.removeEventListener("resize", updateExpandedHeight);
  }, [openService]);

  if (!visiblePhoto) {
    throw new Error(`Unknown service photo: ${visiblePhotoId}`);
  }

  function markPhotoLoaded(photoId: string) {
    setLoadedPhotos((current) => {
      if (current.has(photoId)) return current;
      const next = new Set(current);
      next.add(photoId);
      return next;
    });
  }

  function toggleService(serviceSlug: ServiceSlug, index: number) {
    if (openService === serviceSlug) {
      setOpenService(null);
      setExpandedHeight(null);
      return;
    }

    const panel = panelRefs.current.get(serviceSlug);
    const rowLayout = serviceLayouts[index];
    if (!panel || !rowLayout) {
      throw new Error(`Unable to open service panel: ${serviceSlug}`);
    }

    const needsContentHeight = window.matchMedia(
      "(max-width: 1100px)",
    ).matches;
    setExpandedHeight(
      needsContentHeight ? 73 + panel.scrollHeight : rowLayout.height,
    );
    setOpenService(serviceSlug);
  }

  return (
    <div className="services__layout" data-reveal>
      <div className="services__details">
        <div
          className="service-list"
          style={{ marginTop: `${layout.topOffset}px` }}
        >
          {services.map((service, index) => {
            const expanded = openService === service.slug;
            const panelId = `service-${service.slug}`;
            const triggerId = `service-trigger-${service.slug}`;
            const rowLayout = serviceLayouts[index] ?? collapsedLayout;

            return (
              <article
                className={`service-row${expanded ? " service-row--open" : ""}`}
                key={service.slug}
                style={{
                  height: expanded
                    ? `${expandedHeight ?? rowLayout.height}px`
                    : undefined,
                }}
              >
                <h3 className="service-row__heading">
                  <button
                    aria-controls={panelId}
                    aria-expanded={expanded}
                    className="service-row__trigger"
                    id={triggerId}
                    onClick={() => toggleService(service.slug, index)}
                    type="button"
                  >
                    <span className="service-row__number">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <span>{service.title}</span>
                    <ServicePlusIcon expanded={expanded} />
                  </button>
                </h3>
                <div
                  aria-hidden={!expanded}
                  className="service-row__panel"
                  id={panelId}
                  inert={!expanded}
                  ref={(panel) => {
                    if (panel) {
                      panelRefs.current.set(service.slug, panel);
                    } else {
                      panelRefs.current.delete(service.slug);
                    }
                  }}
                  role="region"
                  aria-labelledby={triggerId}
                >
                  <p>{service.summary}</p>
                  <ul>
                    {service.items.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </div>
              </article>
            );
          })}
        </div>

        <div className="supply-note">
          <span className="supply-note__label">Additional capability</span>
          <h3>{additionalCapability.title}</h3>
          <p>{additionalCapability.summary}</p>
        </div>
      </div>

      <div
        aria-label={visiblePhoto.alt}
        className="services__visual"
        data-open-index={openIndex}
        role="img"
      >
        {servicePhotos.map((photo) => {
          const visible = photo.id === visiblePhotoId;
          return (
            <img
              aria-hidden="true"
              className={`services__image${visible ? " services__image--visible" : ""}`}
              decoding="async"
              fetchPriority={photo.id === defaultPhoto.id ? "high" : "auto"}
              key={photo.id}
              loading="eager"
              onError={() =>
                console.error(`Unable to load service photo: ${photo.src}`)
              }
              onLoad={() => markPhotoLoaded(photo.id)}
              style={{ objectPosition: photo.objectPosition }}
              src={photo.src}
            />
          );
        })}
      </div>
    </div>
  );
}
