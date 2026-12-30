import {
  additionalCapability,
  coreValues,
  ContactRequestSchema,
  ProjectRecordSchema,
  services,
  TestimonialRecordSchema,
  z,
} from "@huang-he/shared";
import {
  useEffect,
  useRef,
  useState,
  type FormEvent,
  type Ref,
} from "react";
import { CTAButtons } from "./CTAButtons.js";
import { HomeBlink } from "./HomeBlink.js";
import { ImageMarquee, type ImageMarqueeImage } from "./ImageMarquee.js";
import { LinkedInIconLink } from "./LinkedInIconLink.js";
import { WorkWithUsCTA } from "./WorkWithUsCTA.js";

const apiBaseUrl = import.meta.env.VITE_API_BASE_URL?.replace(/\/$/, "") ?? "";
const turnstileSiteKey = import.meta.env.VITE_TURNSTILE_SITE_KEY?.trim() ?? "";
const phone = "+251 911 215 794";
const whatsappHref = `https://wa.me/${phone.replace(/\D/g, "")}`;

const aboutImages = [
  {
    src: "/media/site-work.jpg",
    alt: "Illustrative construction crew working at a building site",
  },
  {
    src: "/media/about-roadwork.jpg",
    alt: "Illustrative road construction site with paving equipment",
  },
  {
    src: "/media/about-metro.jpg",
    alt: "Illustrative urban infrastructure construction site",
  },
  {
    src: "/media/about-asphalt.jpg",
    alt: "Illustrative close-up of asphalt paving machinery",
  },
  {
    src: "/media/construction-site.jpg",
    alt: "Illustrative construction team working on a building foundation",
  },
] satisfies readonly ImageMarqueeImage[];

const ProjectTestimonialSchema = z.object({
  quote: z.string(),
  authorName: z.string(),
  authorRole: z.string(),
  organization: z.string().nullable(),
});

const PublicProjectSchema = ProjectRecordSchema.omit({
  coverImageKey: true,
  selectedTestimonialId: true,
}).extend({
  coverImageUrl: z.string().startsWith("/api/project-images/").nullable(),
  testimonial: ProjectTestimonialSchema.nullable(),
});

const PublicTestimonialSchema = TestimonialRecordSchema.omit({
  projectId: true,
});

type Project = z.infer<typeof PublicProjectSchema>;
type Testimonial = z.infer<typeof PublicTestimonialSchema>;

const faqs = [
  {
    question: "Will I need planning permission for my project?",
    answer:
      "Requirements depend on your project and its location. Confirm permits with the relevant local authority before work begins.",
  },
  {
    question: "Do you provide a guarantee for your work?",
    answer:
      "Any warranty or guarantee should be stated in the agreement for your specific project. Please confirm the terms directly with the company.",
  },
  {
    question: "How long does a typical project take?",
    answer:
      "The schedule depends on the work scope, site conditions, and approved project plan. Share the location and requirements for a project-specific discussion.",
  },
  {
    question: "How do I get started?",
    answer:
      "Call or message the team with your project location and scope. They can discuss the next steps and what information is needed.",
  },
  {
    question: "How long does an excavation project take?",
    answer:
      "Timing varies with excavation depth, ground conditions, access, and the total scope. A site-specific assessment is needed to estimate a schedule.",
  },
  {
    question: "Do you supply construction materials?",
    answer: additionalCapability.summary,
  },
  {
    question: "What types of construction work do you handle?",
    answer:
      "The company provides building, bridge, and road construction; excavation and earthwork; structural support, shoring, and temporary piling; and equipment rental.",
  },
  {
    question: "Where are you based?",
    answer:
      "The company is based in Yeka, Woreda 02, Addis Ababa, and serves project locations across Ethiopia.",
  },
];

function getCoreValue(index: number) {
  const value = coreValues[index];
  if (!value) throw new Error(`Core value index ${index} is out of range.`);
  return value;
}

const navItems = [
  { href: "#about", label: "About us" },
  { href: "#services", label: "Services" },
  { href: "#projects", label: "Projects" },
  { href: "#commitment", label: "Commitment" },
  { href: "#faq", label: "FAQs" },
  { href: "#contact", label: "Contact" },
];

function ArrowIcon({ direction = "right" }: { direction?: "left" | "right" }) {
  return (
    <svg
      aria-hidden="true"
      className={`arrow-icon arrow-icon--${direction}`}
      fill="none"
      viewBox="0 0 20 20"
    >
      <path d="M3.5 10h12m-5-5 5 5-5 5" />
    </svg>
  );
}

function PlusIcon({ expanded }: { expanded: boolean }) {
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

function AvailabilityBadge({
  elementRef,
}: {
  elementRef: Ref<HTMLSpanElement>;
}) {
  return (
    <span className="availability-badge" ref={elementRef}>
      <HomeBlink className="availability-badge__blink" />
      <span>Available for work</span>
    </span>
  );
}

function AboutFacts() {
  const factsRef = useRef<HTMLDivElement>(null);
  const [hasStarted, setHasStarted] = useState(
    () =>
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches,
  );
  const [progress, setProgress] = useState(() => (hasStarted ? 1 : 0));

  useEffect(() => {
    const facts = factsRef.current;
    if (!facts) return;

    const motionQuery = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    );
    if (motionQuery.matches || !("IntersectionObserver" in window)) {
      setHasStarted(true);
      setProgress(1);
      return;
    }

    let frame = 0;
    let started = false;
    let observer: IntersectionObserver | null = null;
    const startAnimation = () => {
      if (started) return;
      started = true;
      setHasStarted(true);
      observer?.disconnect();
      const startTime = performance.now();
      const animate = (now: number) => {
        const t = Math.min((now - startTime) / 750, 1);
        setProgress(1 - Math.pow(1 - t, 3));
        if (t < 1) {
          frame = window.requestAnimationFrame(animate);
        }
      };

      frame = window.requestAnimationFrame(animate);
    };
    observer = new IntersectionObserver(
      (entries) => {
        if (
          entries.some(
            (entry) => entry.isIntersecting && entry.intersectionRatio >= 0.2,
          )
        ) {
          startAnimation();
        }
      },
      { threshold: 0.2 },
    );

    const handleMotionChange = (event: MediaQueryListEvent) => {
      if (!event.matches) return;
      started = true;
      window.cancelAnimationFrame(frame);
      observer?.disconnect();
      setHasStarted(true);
      setProgress(1);
    };

    const rect = facts.getBoundingClientRect();
    const visibleWidth = Math.max(
      0,
      Math.min(rect.right, window.innerWidth) - Math.max(rect.left, 0),
    );
    const visibleHeight = Math.max(
      0,
      Math.min(rect.bottom, window.innerHeight) - Math.max(rect.top, 0),
    );
    const isAlreadyVisible =
      rect.width > 0 &&
      rect.height > 0 &&
      (visibleWidth * visibleHeight) / (rect.width * rect.height) >= 0.2;

    if (isAlreadyVisible) {
      startAnimation();
    } else {
      observer.observe(facts);
    }
    motionQuery.addEventListener("change", handleMotionChange);

    return () => {
      observer?.disconnect();
      motionQuery.removeEventListener("change", handleMotionChange);
      window.cancelAnimationFrame(frame);
    };
  }, []);

  const establishedYear = Math.round(2011 * progress);
  const divisionCount = String(Math.round(6 * progress)).padStart(2, "0");
  const coreValueCount = String(Math.round(7 * progress)).padStart(2, "0");

  return (
    <div
      aria-label="Company facts"
      className="about__facts"
      data-reveal
      data-stats-animated={hasStarted ? "true" : undefined}
      ref={factsRef}
    >
      <article className="fact">
        <span aria-label="2011 E.C." className="fact__value">
          {establishedYear} E.C.
        </span>
        <h3>Established</h3>
        <p>Addis Ababa, Ethiopia</p>
      </article>
      <article className="fact">
        <span aria-label="06" className="fact__value">
          {divisionCount}
        </span>
        <h3>Service divisions</h3>
        <p>Building, infrastructure, earthwork, and rental</p>
      </article>
      <article className="fact">
        <span aria-label="07" className="fact__value">
          {coreValueCount}
        </span>
        <h3>Core values</h3>
        <p>Quality, safety, and responsible delivery</p>
      </article>
      <article className="fact fact--location">
        <span className="fact__value fact__value--reveal">
          <span>Ethiopia</span>
        </span>
        <h3>Service area</h3>
        <p>Addis Ababa and other project locations</p>
      </article>
    </div>
  );
}

function useSectionReveals() {
  useEffect(() => {
    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    if (reducedMotion || !("IntersectionObserver" in window)) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          entry.target.removeAttribute("data-reveal-pending");
          observer.unobserve(entry.target);
        }
      },
      { threshold: 0.12, rootMargin: "0px 0px -48px 0px" },
    );

    const targets = document.querySelectorAll<HTMLElement>("[data-reveal]");
    for (const target of targets) {
      if (target.getBoundingClientRect().top > window.innerHeight) {
        target.setAttribute("data-reveal-pending", "");
        observer.observe(target);
      }
    }

    return () => observer.disconnect();
  }, []);
}

async function getApiData<T>(
  path: string,
  schema: z.ZodType<T>,
): Promise<T[]> {
  const response = await fetch(`${apiBaseUrl}${path}`);
  if (!response.ok) {
    throw new Error(`The content service returned ${response.status}.`);
  }

  const payload: unknown = await response.json();
  if (
    typeof payload !== "object" ||
    payload === null ||
    !("data" in payload) ||
    !Array.isArray(payload.data)
  ) {
    throw new Error("The content service returned an unexpected response.");
  }

  return payload.data.map((item: unknown) => schema.parse(item));
}

function App() {
  const [projects, setProjects] = useState<Project[]>([]);
  const [testimonials, setTestimonials] = useState<Testimonial[]>([]);
  const [contentLoading, setContentLoading] = useState(true);
  const [contentError, setContentError] = useState<string | null>(null);
  const [activeValue, setActiveValue] = useState(0);
  const [openService, setOpenService] = useState<string | null>(null);
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [testimonialPage, setTestimonialPage] = useState(0);
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const [headerGlassActive, setHeaderGlassActive] = useState(false);
  const [activeNavHref, setActiveNavHref] = useState(() =>
    typeof window === "undefined" ? "" : window.location.hash,
  );
  const siteHeaderRef = useRef<HTMLElement>(null);
  const availabilityBadgeRef = useRef<HTMLSpanElement>(null);

  useSectionReveals();

  useEffect(() => {
    const updateHeaderGlass = () => {
      const header = siteHeaderRef.current;
      const badge = availabilityBadgeRef.current;
      if (!header || !badge) return;

      const activationPoint = header.getBoundingClientRect().bottom + 20;
      setHeaderGlassActive(
        badge.getBoundingClientRect().top <= activationPoint,
      );
    };

    updateHeaderGlass();
    window.addEventListener("scroll", updateHeaderGlass, { passive: true });
    window.addEventListener("resize", updateHeaderGlass);

    return () => {
      window.removeEventListener("scroll", updateHeaderGlass);
      window.removeEventListener("resize", updateHeaderGlass);
    };
  }, []);

  useEffect(() => {
    const updateActiveNavHref = () =>
      setActiveNavHref(window.location.hash);

    window.addEventListener("hashchange", updateActiveNavHref);
    return () => window.removeEventListener("hashchange", updateActiveNavHref);
  }, []);

  useEffect(() => {
    let active = true;
    Promise.all([
      getApiData("/api/projects?featured=true&limit=3", PublicProjectSchema),
      getApiData("/api/testimonials", PublicTestimonialSchema),
    ])
      .then(([projectData, testimonialData]) => {
        if (!active) return;
        setProjects(projectData);
        setTestimonials(testimonialData);
        setContentError(null);
      })
      .catch((error: unknown) => {
        if (!active) return;
        setContentError(
          error instanceof Error
            ? error.message
            : "Project and testimonial content could not be loaded.",
        );
      })
      .finally(() => {
        if (active) setContentLoading(false);
      });

    return () => {
      active = false;
    };
  }, []);

  const visibleTestimonials = testimonials.slice(
    testimonialPage * 3,
    testimonialPage * 3 + 3,
  );
  const testimonialPageCount = Math.ceil(testimonials.length / 3);
  const previousValue =
    getCoreValue((activeValue - 1 + coreValues.length) % coreValues.length);
  const currentValue = getCoreValue(activeValue);
  const nextValue = getCoreValue((activeValue + 1) % coreValues.length);

  function moveValue(direction: -1 | 1) {
    setActiveValue(
      (current) => (current + direction + coreValues.length) % coreValues.length,
    );
  }

  function handleNavClick() {
    setMenuOpen(false);
  }

  return (
    <>
      <header
        className={`site-header${headerGlassActive ? " site-header--scrolled" : ""}${
          menuOpen ? " site-header--menu-open" : ""
        }`}
        ref={siteHeaderRef}
      >
        <div className="site-header__inner">
          <a
            aria-label="Huang He Construction and Trade home"
            className="brand"
            href="#home"
            onClick={handleNavClick}
          >
            <span className="brand__symbol-frame">
              <img alt="" src="/brand/nav-logo-symbol.svg" />
            </span>
            <span className="brand__name">Huang - He</span>
          </a>

          <button
            aria-controls="main-navigation"
            aria-expanded={menuOpen}
            aria-label={menuOpen ? "Close navigation" : "Open navigation"}
            className={`menu-toggle${menuOpen ? " menu-toggle--open" : ""}`}
            onClick={() => setMenuOpen((open) => !open)}
            type="button"
          >
            <span />
            <span />
            <span />
          </button>

          <nav
            aria-label="Main navigation"
            className={`main-nav${menuOpen ? " main-nav--open" : ""}`}
            id="main-navigation"
          >
            {navItems.map((item) => (
              <a
                aria-current={
                  activeNavHref === item.href ? "location" : undefined
                }
                href={item.href}
                key={item.href}
                onClick={handleNavClick}
              >
                {item.label}
              </a>
            ))}
            <LinkedInIconLink
              href="#"
              label="LinkedIn"
              onClick={handleNavClick}
            />
          </nav>
          <LinkedInIconLink href="#" />
        </div>
      </header>

      <section className="hero" id="home">
        <div className="hero-photo">
          <img
            alt="Construction work in progress, illustrative photography"
            className="hero-photo__image"
            fetchPriority="high"
            src="/media/construction-site.jpg"
          />
        </div>

        <div className="hero__content">
          <div className="hero__copy">
            <AvailabilityBadge elementRef={availabilityBadgeRef} />
            <h1>
              Building the Future,
              <br />
              Restoring the Past
            </h1>
            <p>
              Huang He Construction and Trade delivers building, bridge, road,
              excavation, structural support, and equipment rental services for
              public and private projects across Ethiopia.
            </p>
            <div className="hero__actions">
              <WorkWithUsCTA
                className="work-with-us-cta--responsive"
                href="#contact"
              />
              <CTAButtons workHref="#contact" whatsAppHref={whatsappHref} />
            </div>
          </div>
          <a className="hero__scroll" href="#about">
            <span>Scroll to discover</span>
            <span aria-hidden="true" className="hero__scroll-line" />
          </a>
        </div>
        <span aria-hidden="true" className="hero__image-caption">
          Illustrative construction imagery
        </span>
      </section>

      <main>
        <section aria-labelledby="about-title" className="about section" id="about">
          <div className="about__intro" data-reveal>
            <div>
              <span className="pill-label">About us</span>
              <h2 id="about-title">Construction expertise, grounded in the site.</h2>
            </div>
            <p className="about__copy">
              Established on 12 October 2011 E.C. in Addis Ababa, Huang He
              Construction and Trade serves public institutions, private
              developers, contractors, and consultants across Ethiopia with
              construction and technical support services.
            </p>
          </div>

          <div className="about__image-row" data-reveal>
            <ImageMarquee images={aboutImages} />
          </div>

          <AboutFacts />

          <div className="about__management" data-reveal>
            <span>Management</span>
            <p>
              Engineer Abele Mesfin Gebre <i /> Samirawite
            </p>
            <small>
              General Manager <i /> Deputy General Manager, Finance and Human
              Resources Manager
            </small>
          </div>
        </section>

        <section
          aria-labelledby="services-title"
          className="services section section--soft"
          id="services"
        >
          <div className="section-heading" data-reveal>
            <span className="pill-label">Services</span>
            <h2 id="services-title">What we do</h2>
            <p>Find the service that fits the needs of your project.</p>
          </div>

          <div className="services__layout" data-reveal>
            <div className="services__visual">
              <img
                alt="Construction activity on a building site; illustrative photography"
                loading="lazy"
                src="/media/construction-site.jpg"
              />
              <div className="services__visual-copy">
                <span>Illustrative imagery</span>
                <strong>Building for what comes next.</strong>
              </div>
            </div>
            <div className="service-list">
              {services.map((service, index) => {
                const expanded = openService === service.slug;
                const panelId = `service-${service.slug}`;
                return (
                  <article
                    className={`service-row${expanded ? " service-row--open" : ""}`}
                    key={service.slug}
                  >
                    <button
                      aria-controls={panelId}
                      aria-expanded={expanded}
                      className="service-row__trigger"
                      onClick={() =>
                        setOpenService(expanded ? null : service.slug)
                      }
                      type="button"
                    >
                      <span className="service-row__number">
                        {String(index + 1).padStart(2, "0")}
                      </span>
                      <span>{service.title}</span>
                      <PlusIcon expanded={expanded} />
                    </button>
                    <div
                      className="service-row__panel"
                      hidden={!expanded}
                      id={panelId}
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
              <div className="supply-note">
                <span className="supply-note__label">Additional capability</span>
                <h3>{additionalCapability.title}</h3>
                <p>{additionalCapability.summary}</p>
              </div>
            </div>
          </div>
        </section>

        <section
          aria-labelledby="projects-title"
          className="projects section"
          id="projects"
        >
          <div className="projects__heading" data-reveal>
            <div>
              <span className="pill-label">Projects</span>
              <h2 id="projects-title">Get inspired by our work</h2>
              <p>
                See how Huang He delivers construction and infrastructure
                projects across Ethiopia.
              </p>
            </div>
            {projects.length > 0 && (
              <a className="text-link" href="#contact">
                Discuss a project <ArrowIcon />
              </a>
            )}
          </div>

          <div aria-live="polite" className="projects__results">
            {contentLoading ? (
              <div className="content-state">
                <span aria-hidden="true" className="loading-mark" />
                <p>Loading published projects…</p>
              </div>
            ) : contentError ? (
              <div className="content-state content-state--error" role="alert">
                <p>{contentError}</p>
                <button
                  className="text-link"
                  onClick={() => window.location.reload()}
                  type="button"
                >
                  Reload the page <ArrowIcon />
                </button>
              </div>
            ) : projects.length > 0 ? (
              <div className="project-list">
                {projects.map((project, index) => (
                  <button
                    className={`project-card${index % 2 ? " project-card--dark" : ""}`}
                    key={project.id}
                    onClick={() => setSelectedProject(project)}
                    type="button"
                  >
                    <span className="project-card__image">
                      {project.coverImageUrl ? (
                        <img
                          alt=""
                          loading="lazy"
                          src={`${apiBaseUrl}${project.coverImageUrl}`}
                        />
                      ) : (
                        <span className="project-card__placeholder">
                          Huang He Construction and Trade
                        </span>
                      )}
                    </span>
                    <span className="project-card__body">
                      <span className="project-card__meta">
                        {project.location}
                        {project.year ? ` · ${project.year}` : ""}
                      </span>
                      <strong>{project.name}</strong>
                      <span className="project-card__description">
                        {project.shortDescription}
                      </span>
                      {project.testimonial && (
                        <span className="project-card__quote">
                          <span aria-hidden="true" className="quote-mark">
                            “
                          </span>
                          <span>{project.testimonial.quote}</span>
                          <small>
                            {project.testimonial.authorName}
                            {project.testimonial.organization
                              ? ` · ${project.testimonial.organization}`
                              : ""}
                          </small>
                        </span>
                      )}
                      <span className="project-card__link">
                        View project <ArrowIcon />
                      </span>
                    </span>
                  </button>
                ))}
              </div>
            ) : (
              <div className="project-empty" data-reveal>
                <div className="project-empty__mark" aria-hidden="true">
                  <span />
                  <span />
                  <span />
                </div>
                <div>
                  <h3>Project stories are being prepared.</h3>
                  <p>
                    Published projects will appear here when verified details
                    and photography are available.
                  </p>
                </div>
                <a className="button button--dark" href="#contact">
                  Talk about your project <ArrowIcon />
                </a>
              </div>
            )}
          </div>
        </section>

        <section
          aria-labelledby="values-title"
          className="values section section--dark"
          id="commitment"
        >
          <div className="section-heading section-heading--light" data-reveal>
            <span className="pill-label pill-label--light">Our commitment</span>
            <h2 id="values-title">Core values</h2>
          </div>

          <div className="values__stage" data-reveal>
            <article aria-hidden="true" className="value-preview value-preview--left">
              <span>{String(activeValue === 0 ? coreValues.length : activeValue).padStart(2, "0")}</span>
              <h3>{previousValue.title}</h3>
              <p>{previousValue.description}</p>
            </article>
            <article
              aria-live="polite"
              className="value-feature"
              key={currentValue.title}
            >
              <span className="value-feature__count">
                {String(activeValue + 1).padStart(2, "0")}
                <small>of {String(coreValues.length).padStart(2, "0")}</small>
              </span>
              <div>
                <h3>{currentValue.title}</h3>
                <p>{currentValue.description}</p>
              </div>
            </article>
            <article aria-hidden="true" className="value-preview value-preview--right">
              <span>
                {String((activeValue + 1) % coreValues.length + 1).padStart(2, "0")}
              </span>
              <h3>{nextValue.title}</h3>
              <p>{nextValue.description}</p>
            </article>
          </div>

          <div className="values__controls">
            <button
              aria-label="Previous core value"
              className="round-control"
              onClick={() => moveValue(-1)}
              type="button"
            >
              <ArrowIcon direction="left" />
            </button>
            <div aria-label="Choose a core value" className="value-dots">
              {coreValues.map((value, index) => (
                <button
                  aria-current={index === activeValue ? "true" : undefined}
                  aria-label={`Show ${value.title}`}
                  className={`value-dot${index === activeValue ? " value-dot--active" : ""}`}
                  key={value.title}
                  onClick={() => setActiveValue(index)}
                  type="button"
                />
              ))}
            </div>
            <button
              aria-label="Next core value"
              className="round-control"
              onClick={() => moveValue(1)}
              type="button"
            >
              <ArrowIcon />
            </button>
          </div>
        </section>

        <section aria-label="Client logos" className="clients">
          <div className="clients__inner">
            <p>Client logos</p>
            <div className="clients__placeholder">
              <span className="clients__mark" aria-hidden="true">
                <span />
                <span />
              </span>
              <span>
                Approved client identity assets will be added here when
                available.
              </span>
            </div>
          </div>
        </section>

        <section
          aria-labelledby="testimonials-title"
          className="testimonials section section--soft"
          id="testimonials"
        >
          <div className="section-heading" data-reveal>
            <span className="pill-label">Testimonials</span>
            <h2 id="testimonials-title">Hear from our clients</h2>
            <p>
              Published feedback from the people and teams who have worked with
              Huang He.
            </p>
          </div>

          <div aria-live="polite" className="testimonials__results">
            {contentLoading ? (
              <div className="content-state">
                <span aria-hidden="true" className="loading-mark" />
                <p>Loading published testimonials…</p>
              </div>
            ) : contentError ? (
              <div className="content-state content-state--error" role="alert">
                <p>{contentError}</p>
              </div>
            ) : testimonials.length > 0 ? (
              <>
                <div className="testimonial-grid">
                  {visibleTestimonials.map((testimonial) => (
                    <article className="testimonial" key={testimonial.id}>
                      <span aria-hidden="true" className="testimonial__quote-mark">
                        “
                      </span>
                      <blockquote>{testimonial.quote}</blockquote>
                      <div className="testimonial__author">
                        <strong>{testimonial.authorName}</strong>
                        <span>
                          {testimonial.authorRole}
                          {testimonial.organization
                            ? ` · ${testimonial.organization}`
                            : ""}
                        </span>
                      </div>
                    </article>
                  ))}
                </div>
                {testimonialPageCount > 1 && (
                  <div className="testimonial-controls">
                    <button
                      aria-label="Previous testimonials"
                      className="round-control"
                      disabled={testimonialPage === 0}
                      onClick={() => setTestimonialPage((page) => page - 1)}
                      type="button"
                    >
                      <ArrowIcon direction="left" />
                    </button>
                    <span aria-live="polite">
                      {testimonialPage + 1} / {testimonialPageCount}
                    </span>
                    <button
                      aria-label="Next testimonials"
                      className="round-control"
                      disabled={testimonialPage + 1 >= testimonialPageCount}
                      onClick={() => setTestimonialPage((page) => page + 1)}
                      type="button"
                    >
                      <ArrowIcon />
                    </button>
                  </div>
                )}
              </>
            ) : (
              <div className="testimonial-empty">
                <span aria-hidden="true" className="testimonial-empty__quote">
                  “
                </span>
                <p>
                  Client feedback will appear here once approved testimonials
                  are available.
                </p>
                <span>We value every project relationship.</span>
              </div>
            )}
          </div>
        </section>

        <section aria-labelledby="faq-title" className="faq section" id="faq">
          <div className="faq__intro" data-reveal>
            <span className="pill-label">FAQs</span>
            <h2 id="faq-title">Answers to help you plan the next step.</h2>
            <p>Have another question? Send the team an inquiry.</p>
            <a className="text-link faq__text-link" href="#contact">
              Get in touch <ArrowIcon />
            </a>
            <WorkWithUsCTA
              className="faq__work-cta work-with-us-cta--dark-surface"
              href="#contact"
            />
          </div>
          <div className="faq-list" data-reveal>
            {faqs.map((item, index) => {
              const expanded = openFaq === index;
              const answerId = `faq-answer-${index}`;
              return (
                <article className="faq-row" key={item.question}>
                  <h3>
                    <button
                      aria-controls={answerId}
                      aria-expanded={expanded}
                      className="faq-row__trigger"
                      onClick={() => setOpenFaq(expanded ? null : index)}
                      type="button"
                    >
                      <span>{item.question}</span>
                      <PlusIcon expanded={expanded} />
                    </button>
                  </h3>
                  <div
                    className="faq-row__answer"
                    hidden={!expanded}
                    id={answerId}
                  >
                    <p>{item.answer}</p>
                  </div>
                </article>
              );
            })}
          </div>
        </section>

        <section
          aria-labelledby="contact-title"
          className="contact section"
          id="contact"
        >
          <div className="contact__panel" data-reveal>
            <div className="contact__details">
              <span className="pill-label pill-label--light">Contact</span>
              <h2 id="contact-title">Get in touch</h2>
              <p>
                Tell us a little about your project and the team will follow up
                to discuss the next step.
              </p>
              <a
                className="contact__phone"
                href={`tel:${phone.replace(/\s/g, "")}`}
              >
                {phone}
                <ArrowIcon />
              </a>
              <a
                className="contact__whatsapp"
                href={whatsappHref}
                rel="noreferrer"
                target="_blank"
              >
                Message on WhatsApp <ArrowIcon />
              </a>
              <address>
                House Number 135
                <br />
                Yeka, Woreda 02
                <br />
                Addis Ababa, Ethiopia
              </address>
            </div>
            <ContactForm />
          </div>
        </section>
      </main>

      <Footer />
      <ProjectDialog
        onClose={() => setSelectedProject(null)}
        project={selectedProject}
      />
    </>
  );
}

function ContactForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phoneNumber, setPhoneNumber] = useState("");
  const [message, setMessage] = useState("");
  const [website, setWebsite] = useState("");
  const [turnstileToken, setTurnstileToken] = useState("");
  const [turnstileError, setTurnstileError] = useState<string | null>(null);
  const [formError, setFormError] = useState<string | null>(null);
  const [formSuccess, setFormSuccess] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const turnstileRef = useRef<HTMLDivElement>(null);
  const widgetIdRef = useRef<string | null>(null);

  useEffect(() => {
    if (!turnstileSiteKey || !turnstileRef.current) return;

    let active = true;
    const existing = document.querySelector<HTMLScriptElement>(
      'script[data-turnstile-script="true"]',
    );
    const script = existing ?? document.createElement("script");
    script.async = true;
    script.defer = true;
    script.src =
      "https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit";
    script.dataset.turnstileScript = "true";

    const renderWidget = () => {
      if (!active || !turnstileRef.current || !window.turnstile) return;
      try {
        widgetIdRef.current = window.turnstile.render(turnstileRef.current, {
          sitekey: turnstileSiteKey,
          callback: (token) => {
            setTurnstileToken(token);
            setTurnstileError(null);
          },
          "expired-callback": () => setTurnstileToken(""),
          "error-callback": () => {
            setTurnstileToken("");
            setTurnstileError(
              "Spam protection could not load. Refresh the page and try again.",
            );
          },
        });
      } catch {
        setTurnstileError(
          "Spam protection could not be initialized. Refresh the page and try again.",
        );
      }
    };

    if (window.turnstile) {
      renderWidget();
    } else {
      script.addEventListener("load", renderWidget, { once: true });
      script.addEventListener(
        "error",
        () =>
          active &&
          setTurnstileError(
            "Spam protection could not load. Refresh the page and try again.",
          ),
        { once: true },
      );
      if (!existing) document.head.append(script);
    }

    return () => {
      active = false;
      if (widgetIdRef.current && window.turnstile) {
        window.turnstile.remove(widgetIdRef.current);
        widgetIdRef.current = null;
      }
    };
  }, []);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setFormError(null);
    setFormSuccess(false);

    if (!turnstileSiteKey) {
      setFormError(
        "Contact verification is not configured in this preview. Please use WhatsApp to reach the team.",
      );
      return;
    }

    const submission = {
      name,
      email,
      ...(phoneNumber.trim() ? { phone: phoneNumber } : {}),
      message,
      turnstileToken,
      website,
    };
    const parsedSubmission = ContactRequestSchema.safeParse(submission);

    if (!parsedSubmission.success) {
      setFormError(
        parsedSubmission.error.issues[0]?.message ?? "Check the form fields.",
      );
      return;
    }

    setSubmitting(true);
    try {
      const response = await fetch(`${apiBaseUrl}/api/contact`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(parsedSubmission.data),
      });
      const payload: unknown = await response.json();
      if (!response.ok) {
        const detail =
          typeof payload === "object" &&
          payload !== null &&
          "error" in payload &&
          typeof payload.error === "string"
            ? payload.error
            : `The contact service returned ${response.status}.`;
        throw new Error(detail);
      }

      setFormSuccess(true);
      setName("");
      setEmail("");
      setPhoneNumber("");
      setMessage("");
      setTurnstileToken("");
      if (widgetIdRef.current && window.turnstile) {
        window.turnstile.reset(widgetIdRef.current);
      }
    } catch (error) {
      setFormError(
        error instanceof Error
          ? error.message
          : "Your message could not be sent. Please try WhatsApp instead.",
      );
      if (widgetIdRef.current && window.turnstile) {
        window.turnstile.reset(widgetIdRef.current);
        setTurnstileToken("");
      }
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <form className="contact-form" onSubmit={handleSubmit}>
      <div className="contact-form__row">
        <label>
          Name
          <input
            autoComplete="name"
            maxLength={160}
            name="name"
            onChange={(event) => setName(event.target.value)}
            placeholder="Your name"
            required
            value={name}
          />
        </label>
        <label>
          Email
          <input
            autoComplete="email"
            maxLength={320}
            name="email"
            onChange={(event) => setEmail(event.target.value)}
            placeholder="you@example.com"
            required
            type="email"
            value={email}
          />
        </label>
      </div>
      <label>
        Phone <span>(optional)</span>
        <input
          autoComplete="tel"
          maxLength={40}
          name="phone"
          onChange={(event) => setPhoneNumber(event.target.value)}
          placeholder="+251"
          value={phoneNumber}
        />
      </label>
      <label>
        How can we help?
        <textarea
          maxLength={5_000}
          name="message"
          onChange={(event) => setMessage(event.target.value)}
          placeholder="Tell us about your project"
          required
          rows={4}
          value={message}
        />
      </label>
      <label aria-hidden="true" className="honeypot" tabIndex={-1}>
        Website
        <input
          autoComplete="off"
          name="website"
          onChange={(event) => setWebsite(event.target.value)}
          tabIndex={-1}
          value={website}
        />
      </label>
      {turnstileSiteKey ? (
        <div aria-label="Spam protection" className="turnstile-slot" ref={turnstileRef} />
      ) : (
        <p className="form-note">
          Spam verification will be enabled when this site is configured.
        </p>
      )}
      {turnstileError && (
        <p className="form-message form-message--error" role="alert">
          {turnstileError}
        </p>
      )}
      {formError && (
        <p className="form-message form-message--error" role="alert">
          {formError}
        </p>
      )}
      {formSuccess && (
        <p className="form-message form-message--success" role="status">
          Your message was sent. Thank you for getting in touch.
        </p>
      )}
      <button
        className="button button--green contact-form__submit"
        disabled={submitting}
        type="submit"
      >
        {submitting ? "Sending…" : "Send inquiry"} <ArrowIcon />
      </button>
    </form>
  );
}

function ProjectDialog({
  onClose,
  project,
}: {
  onClose: () => void;
  project: Project | null;
}) {
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog || !project) return;

    dialog.showModal();
    return () => {
      if (dialog.open) dialog.close();
    };
  }, [project]);

  return (
    <dialog
      aria-labelledby="project-dialog-title"
      className="project-dialog"
      onClose={onClose}
      onClick={(event) => {
        if (event.target === event.currentTarget) dialogRef.current?.close();
      }}
      ref={dialogRef}
    >
      {project && (
        <article className="project-dialog__content">
          <button
            aria-label="Close project details"
            className="project-dialog__close"
            onClick={() => dialogRef.current?.close()}
            type="button"
          >
            <PlusIcon expanded />
          </button>
          {project.coverImageUrl && (
            <img
              alt=""
              className="project-dialog__image"
              src={`${apiBaseUrl}${project.coverImageUrl}`}
            />
          )}
          <div className="project-dialog__text">
            <span className="project-card__meta">
              {project.location}
              {project.year ? ` · ${project.year}` : ""}
            </span>
            <h2 id="project-dialog-title">{project.name}</h2>
            <p>{project.description}</p>
            {project.testimonial && (
              <blockquote>
                “{project.testimonial.quote}”
                <footer>
                  {project.testimonial.authorName} ·{" "}
                  {project.testimonial.authorRole}
                </footer>
              </blockquote>
            )}
          </div>
        </article>
      )}
    </dialog>
  );
}

function Footer() {
  return (
    <footer className="site-footer">
      <div className="site-footer__main">
        <a className="footer-brand" href="#home">
          <img alt="" src="/brand/hhc-wordmark.png" />
          <span>Construction and Trade</span>
        </a>
        <div className="site-footer__links">
          <h2>Quick links</h2>
          <div>
            <a href="#about">About us</a>
            <a href="#projects">Our work</a>
            <a href="#services">Services</a>
          </div>
          <div>
            <a href="#testimonials">Testimonials</a>
            <a href="#faq">FAQs</a>
            <a href="#contact">Contact</a>
          </div>
        </div>
      </div>
      <div className="site-footer__legal">
        <div>
          <span>© {new Date().getFullYear()} Huang He Construction and Trade</span>
          <span>Registration No. AA/YK/02/1/000923/2005</span>
          <span>TIN 0039008344</span>
        </div>
        <a href="#home">Back to top <ArrowIcon direction="left" /></a>
      </div>
    </footer>
  );
}

declare global {
  interface Window {
    turnstile?: {
      render: (
        container: HTMLElement,
        options: {
          sitekey: string;
          callback: (token: string) => void;
          "expired-callback": () => void;
          "error-callback": () => void;
        },
      ) => string;
      remove: (widgetId: string) => void;
      reset: (widgetId: string) => void;
    };
  }
}

export default App;
