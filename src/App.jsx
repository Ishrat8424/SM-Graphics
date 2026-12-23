import {
  PreviewProvider,
  StudioImage,
  usePreview,
} from "./components/QuickView";
import { LogoReveal } from "./components/LogoReveal";
import { LiquidHeroImage } from "./components/LiquidHeroImage";
import { VenomSymbiote } from "./components/VenomSymbiote";
import { useCallback, useEffect, useRef, useState } from "react";
import {
  AnimatePresence,
  MotionConfig,
  motion,
  useReducedMotion,
} from "framer-motion";
import {
  ArrowUpRight,
  Camera,
  ChevronRight,
  Menu,
  MessageCircle,
  Phone,
  Home,
  Layers3,
  Package,
  Images,
  Info,
  Contact,
  X,
} from "lucide-react";
import { gallery, products, services, waLink, waNumber } from "./data";
import {
  AmbientScrollShapes,
  EASE_PRESS,
  EASE_SOFT,
  FadeIn,
  FilterTabs,
  FloatingElement,
  HeadingReveal,
  HeroParallaxMedia,
  ImageReveal,
  MarqueeTrack,
  PrintScrollStamp,
  RevealSection,
  SPRING_TACTILE,
  ScrollCue,
  ScrollGraphicBand,
  ScrollProgress,
  SectionProgressRail,
  VIEWPORT_ONCE,
  WordReveal,
} from "./components/Motion";

const navItems = [
  ["home", "Home"],
  ["services", "Services"],
  ["products", "Products"],
  ["gallery", "Our Work"],
  ["about", "About"],
  ["contact", "Contact"],
];

const marqueeItems = ["PRINTING", "CUSTOM GIFTS", "BRANDING", "TEAM APPAREL"];

/**
 * Lightweight IntersectionObserver scroll-spy that highlights the active
 * navigation link as the user scrolls through sections.
 */
function useActiveSection(sectionIds) {
  const [activeId, setActiveId] = useState(sectionIds[0]);

  useEffect(() => {
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter(Boolean);

    if (!elements.length) return undefined;

    const visibleRatios = new Map();

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          visibleRatios.set(
            entry.target.id,
            entry.isIntersecting ? entry.intersectionRatio : 0,
          );
        });

        let bestId = null;
        let bestRatio = 0;

        sectionIds.forEach((id) => {
          const ratio = visibleRatios.get(id) || 0;
          if (ratio > bestRatio) {
            bestRatio = ratio;
            bestId = id;
          }
        });

        if (bestId) {
          setActiveId((prev) => (prev === bestId ? prev : bestId));
        }
      },
      {
        rootMargin: "-18% 0px -45% 0px",
        threshold: [0, 0.1, 0.25, 0.5, 0.75],
      },
    );

    elements.forEach((el) => observer.observe(el));

    // Also handle reaching the very top of the page cleanly.
    const onScrollTop = () => {
      if (window.scrollY < 120) {
        setActiveId("home");
      }
    };
    window.addEventListener("scroll", onScrollTop, { passive: true });

    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", onScrollTop);
    };
  }, [sectionIds]);

  return [activeId, setActiveId];
}

const sectionIdList = navItems.map(([id]) => id);
const navIcons = { home: Home, services: Layers3, products: Package, gallery: Images, about: Info, contact: Contact };

function WhatsAppButton({
  label = "Talk on WhatsApp",
  message,
  className = "",
}) {
  return (
    <motion.a
      className={`button button-red ${className}`.trim()}
      href={waLink(message)}
      target="_blank"
      rel="noreferrer"
      whileHover={{ y: -2 }}
      whileTap={{ scale: 0.97 }}
      transition={{ duration: 0.2, ease: EASE_PRESS }}
    >
      <MessageCircle size={17} /> {label}
    </motion.a>
  );
}

function Navbar({ activeSection, onNavigate }) {
  const [open, setOpen] = useState(false);
  const menuRef = useRef(null);
  const navRef = useRef(null);
  const toggleRef = useRef(null);
  const [scrolled, setScrolled] = useState(false);
  const prefersReduced = useReducedMotion();

  useEffect(() => {
    let ticking = false;
    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      window.requestAnimationFrame(() => {
        const next = window.scrollY > 36;
        setScrolled((prev) => (prev === next ? prev : next));
        ticking = false;
      });
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Swipe to close mobile menu
  useEffect(() => {
    let startX = 0;
    let endX = 0;
    const swipeThreshold = 50;

    const handleTouchStart = (e) => {
      startX = e.changedTouches[0].clientX;
    };

    const handleTouchEnd = (e) => {
      endX = e.changedTouches[0].clientX;
      const diff = startX - endX;

      if (Math.abs(diff) > swipeThreshold) {
        setOpen(false);
      }
    };

    const menu = document.getElementById("mobile-navigation");
    if (menu) {
      menu.addEventListener("touchstart", handleTouchStart, { passive: true });
      menu.addEventListener("touchend", handleTouchEnd, { passive: true });
    }

    return () => {
      if (menu) {
        menu.removeEventListener("touchstart", handleTouchStart);
        menu.removeEventListener("touchend", handleTouchEnd);
      }
    };
  }, [open]);

  useEffect(() => {
    if (!open) return undefined;
    const links = () => [...menuRef.current.querySelectorAll("a, button")];
    links()[0]?.focus();
    menuRef.current
      ?.querySelector(".mobile-nav-link.active")
      ?.scrollIntoView({ block: "nearest", inline: "center" });
    const onKeyDown = (e) => {
      if (e.key === "Escape") setOpen(false);
      if (e.key === "Tab") {
        const controls = [toggleRef.current, ...links()];
        const first = controls[0],
          last = controls.at(-1);
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      toggleRef.current?.focus({ preventScroll: true });
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  const handleLinkClick = (e, id) => {
    e.preventDefault();
    setOpen(false);
    onNavigate(id);
  };

  // Proximity-based dock magnification, kept lightweight and desktop-only.
  const handleNavPointerMove = (event) => {
    if (prefersReduced || event.pointerType !== "mouse") return;
    const links = navRef.current?.querySelectorAll(".nav-link");
    if (!links?.length) return;

    links.forEach((link) => {
      const rect = link.getBoundingClientRect();
      const centerX = rect.left + rect.width / 2;
      const centerY = rect.top + rect.height / 2;
      const distance = Math.hypot(event.clientX - centerX, event.clientY - centerY);
      const influence = Math.max(0, 1 - distance / 105);
      link.style.setProperty("--dock-scale", (1 + influence * 0.13).toFixed(3));
      link.style.setProperty("--dock-lift", `${(-influence * 3).toFixed(1)}px`);
    });
  };

  const resetNavDock = () => {
    navRef.current?.querySelectorAll(".nav-link").forEach((link) => {
      link.style.setProperty("--dock-scale", "1");
      link.style.setProperty("--dock-lift", "0px");
    });
  };

  // Focus management for desktop nav links
  useEffect(() => {
    const handleFocus = (e) => {
      const links = document.querySelectorAll(".nav-link");
      links.forEach((link) => link.classList.remove("focus-visible"));
      e.currentTarget.classList.add("focus-visible");
    };

    const handleBlur = (e) => {
      e.currentTarget.classList.remove("focus-visible");
    };

    const navLinks = document.querySelectorAll(".nav-link");
    navLinks.forEach((link) => {
      link.addEventListener("focus", handleFocus);
      link.addEventListener("blur", handleBlur);
    });

    return () => {
      navLinks.forEach((link) => {
        link.removeEventListener("focus", handleFocus);
        link.removeEventListener("blur", handleBlur);
      });
    };
  }, []);

  return (
    <header
      className={`site-header${scrolled ? " scrolled" : ""}${open ? " menu-open" : ""}`}
    >
      <div className="nav-wrap">
        <a
          className="brand"
          href="#home"
          onClick={(e) => handleLinkClick(e, "home")}
        >
          <motion.span
            className="brand-mark"
            whileHover={
              prefersReduced ? undefined : { scale: 1.07, rotate: -4 }
            }
            transition={SPRING_TACTILE}
          >
            <StudioImage
              src={`${import.meta.env.BASE_URL}sm-logo.svg`}
              alt="SM Graphics logo"
              className="brand-mark-svg"
            />
          </motion.span>
          <span>
            SM GRAPHICS
            <small>AI ZUBAIR PRODUCTIONS</small>
          </span>
        </a>

        {/* Desktop navigation */}
        <nav
          className="nav-links"
          aria-label="Primary navigation"
          ref={navRef}
          onPointerMove={handleNavPointerMove}
          onPointerLeave={resetNavDock}
        >
          {navItems.map(([id, label]) => {
            const isActive = activeSection === id;
            const Icon = navIcons[id];
            return (
              <motion.a
                key={id}
                href={`#${id}`}
                onClick={(e) => handleLinkClick(e, id)}
                className={`nav-link${isActive ? " active" : ""}`}
                aria-current={isActive ? "location" : undefined}
                whileTap={prefersReduced ? undefined : { scale: 0.94 }}
              >
                {isActive && (
                  <motion.span
                    className="nav-bubble"
                    layoutId="nav-bubble"
                    transition={prefersReduced ? { duration: 0 } : SPRING_TACTILE}
                    aria-hidden="true"
                  />
                )}
                <motion.span className="nav-icon" animate={isActive && !prefersReduced ? { y: [0, -3, 0], rotate: [0, -8, 0] } : { y: 0, rotate: 0 }} transition={{ duration: 0.38, type: "spring", stiffness: 420, damping: 18 }}><Icon size={15} strokeWidth={2} /></motion.span>
                <span className="nav-label">{label}</span>
                {isActive && (
                  <motion.span className="nav-active-line" layoutId="nav-active-line" transition={SPRING_TACTILE} />
                )}
              </motion.a>
            );
          })}
          <WhatsAppButton label="Start a conversation" />
        </nav>

        <button
          type="button"
          className="menu-toggle"
          ref={toggleRef}
          aria-controls="mobile-navigation"
          aria-label="Toggle navigation"
          aria-expanded={open}
          onClick={() => setOpen((prev) => !prev)}
        >
          <AnimatePresence mode="wait" initial={false}>
            <motion.span
              key={open ? "close" : "menu"}
              className="menu-toggle-icon"
              initial={
                prefersReduced
                  ? false
                  : { opacity: 0, rotate: -45, scale: 0.85 }
              }
              animate={{ opacity: 1, rotate: 0, scale: 1 }}
              exit={
                prefersReduced
                  ? undefined
                  : { opacity: 0, rotate: 45, scale: 0.85 }
              }
              transition={{ duration: 0.18, ease: EASE_PRESS }}
            >
              {open ? <X size={24} /> : <Menu size={24} />}
            </motion.span>
          </AnimatePresence>
        </button>
      </div>

      {/* Mobile animated drawer */}
      <AnimatePresence>
        {open && (
          <motion.nav
            className="mobile-nav"
            ref={menuRef}
            id="mobile-navigation"
            aria-label="Mobile navigation"
            initial={prefersReduced ? { opacity: 0 } : { opacity: 0, y: -14 }}
            animate={{ opacity: 1, y: 0 }}
            exit={prefersReduced ? { opacity: 0 } : { opacity: 0, y: -10 }}
            transition={{ duration: 0.28, ease: EASE_PRESS }}
          >
            {navItems.map(([id, label], index) => {
              const isActive = activeSection === id;
              return (
                <motion.div
                  key={id}
                  initial={prefersReduced ? false : { opacity: 0, x: -12 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{
                    duration: 0.3,
                    delay: 0.04 + index * 0.045,
                    ease: EASE_PRESS,
                  }}
                >
                  <a
                    href={`#${id}`}
                    onClick={(e) => handleLinkClick(e, id)}
                    className={
                      isActive ? "mobile-nav-link active" : "mobile-nav-link"
                    }
                    aria-current={isActive ? "location" : undefined}
                  >
                    {(() => { const Icon = navIcons[id]; return <Icon size={17} aria-hidden="true" />; })()}
                    <span>{label}</span>
                    {isActive && <motion.span className="mobile-active-dot" layoutId="mobile-active-dot" aria-hidden="true" />}
                  </a>
                </motion.div>
              );
            })}
            <motion.div
              className="mobile-nav-cta"
              initial={prefersReduced ? false : { opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.32, delay: 0.26, ease: EASE_PRESS }}
            >
              <WhatsAppButton label="Start a conversation" />
            </motion.div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}

function Footer({ onNavigate }) {
  const handleLinkClick = (e, id) => {
    e.preventDefault();
    onNavigate(id);
  };

  return (
    <motion.footer
      className="footer"
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={VIEWPORT_ONCE}
      transition={{ duration: 0.65, ease: EASE_SOFT }}
    >
      <div className="footer-grid">
        <FadeIn y={18}>
          <a
            className="brand light"
            href="#home"
            onClick={(e) => handleLinkClick(e, "home")}
          >
            <span className="brand-mark">
              <StudioImage
                src={`${import.meta.env.BASE_URL}sm-logo.svg`}
                alt="SM Graphics logo"
                className="brand-mark-svg"
              />
            </span>
            <span>
              GRAPHICS
              <small>AI ZUBAIR PRODUCTIONS</small>
            </span>
          </a>
          <p className="footer-intro">
            Print. Personalise. Remember.
            <br />
            Made with care in Kumta.
          </p>
        </FadeIn>
        <FadeIn y={18} delay={0.08}>
          <p className="footer-label">Explore</p>
          {navItems.slice(1).map(([id, label]) => (
            <a
              key={id}
              href={`#${id}`}
              onClick={(e) => handleLinkClick(e, id)}
              className="footer-link"
            >
              {label}
            </a>
          ))}
        </FadeIn>
        <FadeIn y={18} delay={0.16}>
          <p className="footer-label">Say hello</p>
          <a href={`tel:+${waNumber}`} className="footer-link">
            +91 94829 13919
          </a>
          <a
            href="https://www.instagram.com/smcustomhub/"
            target="_blank"
            rel="noreferrer"
            className="footer-link"
          >
            @smcustomhub <ArrowUpRight size={14} />
          </a>
          <span>
            Masur Cross, Kumta
            <br />
            Karnataka
          </span>
        </FadeIn>
      </div>
      <div className="footer-bottom">
        <span>© {new Date().getFullYear()} SM Graphics</span>
        <span>Turning Memories into Gifts</span>
      </div>
    </motion.footer>
  );
}

function WhatsAppFloat() {
  const prefersReduced = useReducedMotion();

  return (
    <motion.a
      className="whatsapp-float"
      href={waLink()}
      target="_blank"
      rel="noreferrer"
      aria-label="Chat with SM Graphics on WhatsApp"
      initial={prefersReduced ? false : { opacity: 0, scale: 0.72, y: 18 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ duration: 0.55, delay: 0.9, ease: EASE_PRESS }}
      whileHover={prefersReduced ? undefined : { scale: 1.08, y: -2 }}
      whileTap={{ scale: 0.95 }}
    >
      {!prefersReduced && (
        <span className="whatsapp-pulse" aria-hidden="true" />
      )}
      <MessageCircle size={24} />
    </motion.a>
  );
}

function SectionIntro({ eyebrow, title, text, action }) {
  return (
    <div className="section-intro">
      <div>
        <FadeIn y={14}>
          <p className="eyebrow">{eyebrow}</p>
        </FadeIn>
        <HeadingReveal>{title}</HeadingReveal>
      </div>
      {text && (
        <FadeIn y={18} delay={0.1}>
          <p className="intro-copy">{text}</p>
        </FadeIn>
      )}
      {action && (
        <FadeIn y={14} delay={0.16}>
          {action}
        </FadeIn>
      )}
    </div>
  );
}

function ProductCard({ product, index = 0 }) {
  const preview = usePreview();
  const prefersReduced = useReducedMotion();

  return (
    <motion.article
      className="product-card"
      layout={!prefersReduced}
      initial={prefersReduced ? false : { opacity: 0, y: 24, scale: 0.97 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={VIEWPORT_ONCE}
      exit={prefersReduced ? undefined : { opacity: 0, scale: 0.94, y: 12 }}
      whileHover={prefersReduced ? undefined : { y: -6 }}
      transition={{
        duration: 0.45,
        delay: Math.min((index % 4) * 0.05, 0.2),
        ease: EASE_PRESS,
        layout: { duration: 0.42, ease: EASE_PRESS },
      }}
    >
      <div className="image-frame">
        <StudioImage src={product.image} alt={product.title} loading="lazy" />
        <span className="product-tag">{product.tag}</span>
        <div className="image-sheen" aria-hidden="true" />
      </div>
      <div className="card-meta">
        <p className="card-category">{product.category}</p>
        <h3>{product.title}</h3>
        <p>{product.description}</p>
        <div className="card-footer">
          <button
            className="details-button product-open"
            onClick={(event) => {
              event.currentTarget.focus();
              preview(product);
            }}
            aria-label={`View details for ${product.title}`}
          >
            View details
          </button>
          <span className="enquire-link" aria-hidden="true">
            Enquire <ArrowUpRight size={16} className="enquire-arrow" />
          </span>
        </div>
      </div>
    </motion.article>
  );
}

function ServiceCard({ service, index = 0 }) {
  const preview = usePreview();
  const prefersReduced = useReducedMotion();
  const message = `Hello SM Graphics!\n\nI would like to enquire about: ${service.title}\n\nPlease share the details.\n\nThank you!`;

  return (
    <motion.article
      className="service-card"
      layout={!prefersReduced}
      initial={prefersReduced ? false : { opacity: 0, y: 24, scale: 0.97 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={VIEWPORT_ONCE}
      exit={prefersReduced ? undefined : { opacity: 0, scale: 0.95, y: 12 }}
      whileHover={prefersReduced ? undefined : { y: -5 }}
      transition={{
        duration: 0.45,
        delay: Math.min((index % 3) * 0.05, 0.18),
        ease: EASE_PRESS,
        layout: { duration: 0.42, ease: EASE_PRESS },
      }}
    >
      <div className="service-image-wrap">
        <StudioImage src={service.image} alt={service.title} loading="lazy" />
      </div>
      <div className="service-card-body">
        <p className="card-category">{service.category}</p>
        <h3>{service.title}</h3>
        <p>{service.description}</p>
        <button
          className="details-button service-details"
          onClick={() => preview(service)}
          aria-label={`View details for ${service.title}`}
        >
          Explore service
        </button>
        <a
          href={waLink(message)}
          target="_blank"
          rel="noreferrer"
          className="text-link enquire-link"
        >
          <span>Enquire on WhatsApp</span>
          <ArrowUpRight size={16} className="enquire-arrow" />
        </a>
      </div>
    </motion.article>
  );
}

function HeroSection({ onNavigate }) {
  const prefersReduced = useReducedMotion();

  return (
    <section id="home" className="hero">
      <div className="hero-content">
        <FadeIn onMount y={14} delay={0.04} as="p" className="eyebrow">
          Custom print studio · Kumta, Karnataka
        </FadeIn>

        <WordReveal
          as="h1"
          delay={0.12}
          stagger={0.09}
          lines={[["Design."], ["Print."], ["Personalise."]]}
        />

        <FadeIn onMount y={20} delay={0.42} as="p" className="hero-copy">
          From creative graphic design and business branding to printing and
          personalised gifts, we bring your ideas to life.
        </FadeIn>

        <FadeIn onMount y={20} delay={0.56} className="hero-actions">
          <motion.a
            className="button button-white"
            href="#products"
            onClick={(e) => {
              e.preventDefault();
              onNavigate("products");
            }}
            whileHover={prefersReduced ? undefined : { y: -2 }}
            whileTap={{ scale: 0.97 }}
            transition={{ duration: 0.2, ease: EASE_PRESS }}
          >
            Explore products <ChevronRight size={17} />
          </motion.a>
          <VenomSymbiote>
            <WhatsAppButton label="Contact on WhatsApp" className="venom-cta" />
          </VenomSymbiote>
        </FadeIn>
      </div>

      <div className="hero-art">
        <FloatingElement className="hero-sticker" distance={7} duration={6.2}>
          SM
          <br />
          <span>PRINT / GIFT / BRAND</span>
        </FloatingElement>

        <HeroParallaxMedia className="hero-art-frame">
          <LiquidHeroImage
            src={`${import.meta.env.BASE_URL}photoes/hero3.webp`}
            alt="SM Graphics creative studio with desktop monitor displaying brand designs, surrounded by personalised mugs, jerseys, photo frames, business cards and packaging"
            fetchPriority="high"
            width="1000"
            height="1250"
          />
        </HeroParallaxMedia>

        <PrintScrollStamp
          id="hero-stamp-path"
          label="PRINT • GIFT • BRAND • KUMTA • "
          tone="light"
          className="hero-stamp"
        />

        <motion.div
          className="hero-caption"
          initial={prefersReduced ? false : { opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.68, ease: EASE_PRESS }}
        >
          <motion.span
            className="hero-caption-line"
            aria-hidden="true"
            initial={prefersReduced ? false : { scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ duration: 0.85, delay: 0.6, ease: EASE_PRESS }}
          />
          <span>01</span>
          <span>Ideas, made tangible.</span>
        </motion.div>
      </div>

      <ScrollCue targetId="services" />
    </section>
  );
}

function ServicesSection() {
  const [filter, setFilter] = useState("All services");
  const [expanded, setExpanded] = useState(false);
  const categories = [
    "All services",
    "Printing services",
    "Signage & branding",
  ];
  const handleFilter = (category) => {
    setFilter(category);
    setExpanded(false);
  };
  const visible =
    filter === "All services"
      ? services
      : services.filter((item) => item.category === filter);
  const displayed = expanded ? visible : visible.slice(0, 6);

  return (
    <RevealSection id="services" className="section">
      <SectionIntro
        eyebrow="The services"
        title={
          <>
            Your vision.
            <br />
            <em>Our craft.</em>
          </>
        }
        text="Print, signage and branded essentials with the finish and consistency your business deserves."
      />
      <FadeIn y={14}>
        <FilterTabs
          categories={categories}
          active={filter}
          onChange={handleFilter}
          layoutId="services-filter-pill"
        />
      </FadeIn>
      <motion.div id="services-grid" className="service-grid" layout>
        <AnimatePresence mode="popLayout">
          {displayed.map((service, index) => (
            <ServiceCard service={service} key={service.title} index={index} />
          ))}
        </AnimatePresence>
      </motion.div>
      {visible.length > 6 && (
        <div className="catalogue-more">
          <button
            type="button"
            className="button button-red catalogue-toggle"
            onClick={() => setExpanded((isExpanded) => !isExpanded)}
            aria-expanded={expanded}
            aria-controls="services-grid"
          >
            View {expanded ? "Less" : "More"}
          </button>
        </div>
      )}
    </RevealSection>
  );
}

function ProductsSection() {
  const [filter, setFilter] = useState("All products");
  const [query, setQuery] = useState("");
  const [expanded, setExpanded] = useState(false);
  const categories = ["All products", "Corporate gifts", "Apparel"];
  const handleFilter = (category) => {
    setFilter(category);
    setExpanded(false);
  };
  const visible = products.filter(
    (item) =>
      (filter === "All products" || item.category === filter) &&
      `${item.title} ${item.description}`
        .toLowerCase()
        .includes(query.toLowerCase()),
  );
  const displayed = expanded ? visible : visible.slice(0, 6);

  return (
    <RevealSection id="products" className="section dark-section has-ambient">
      <AmbientScrollShapes variant="dark" />
      <div className="dark-section-inner">
        <SectionIntro
          eyebrow="Made to be remembered"
          title={
            <>
              The gift is in
              <br />
              <em>the detail.</em>
            </>
          }
          text="Browse our collection of custom pieces and team apparel. Choose your favourite, then let’s make it yours."
        />

        <FadeIn y={14} className="catalogue-controls">
          <FilterTabs
            categories={categories}
            active={filter}
            onChange={handleFilter}
            layoutId="products-filter-pill"
          />
          <label className="search">
            <span>Search the catalogue</span>
            <input
              value={query}
              onChange={(e) => {
                setQuery(e.target.value);
                setExpanded(false);
              }}
              placeholder="e.g. mug, jersey..."
            />
          </label>
        </FadeIn>

        <AnimatePresence mode="wait">
          {visible.length ? (
            <motion.div
              key="product-grid"
              id="products-grid"
              className="product-grid"
              layout
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.22 }}
            >
              <AnimatePresence mode="popLayout">
                {displayed.map((product, index) => (
                  <ProductCard
                    product={product}
                    key={product.title}
                    index={index}
                  />
                ))}
              </AnimatePresence>
            </motion.div>
          ) : (
            <motion.div
              key="empty-state"
              className="empty-state"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.3, ease: EASE_PRESS }}
            >
              No pieces match that search. Try another word.
            </motion.div>
          )}
        </AnimatePresence>
        {visible.length > 6 && (
          <div className="catalogue-more">
            <button
              type="button"
              className="button button-red catalogue-toggle"
              onClick={() => setExpanded((isExpanded) => !isExpanded)}
              aria-expanded={expanded}
              aria-controls="products-grid"
            >
              View {expanded ? "Less" : "More"}
            </button>
          </div>
        )}
      </div>
    </RevealSection>
  );
}

function GallerySection() {
  const preview = usePreview();
  const [filter, setFilter] = useState("All work");
  const prefersReduced = useReducedMotion();
  const categories = [
    "All work",
    ...new Set(gallery.map((item) => item.category)),
  ];
  const visible =
    filter === "All work"
      ? gallery
      : gallery.filter((item) => item.category === filter);
  const isFiltered = filter !== "All work";

  return (
    <RevealSection id="gallery" className="section gallery-section has-ambient">
      <AmbientScrollShapes variant="light" />
      <SectionIntro
        eyebrow="Ideas & inspiration"
        title={
          <>
            Your next idea.
            <br />
            <em>Starts here.</em>
          </>
        }
        text="Take a look at signs, apparel and keepsakes made for our customers."
      />
      <FadeIn y={14}>
        <FilterTabs
          categories={categories}
          active={filter}
          onChange={setFilter}
          layoutId="gallery-filter-pill"
          className="gallery-filters"
        />
      </FadeIn>
      <motion.div
        className={`gallery-grid${isFiltered ? " is-filtered" : ""}`}
        layout={!prefersReduced}
      >
        <AnimatePresence mode="popLayout">
          {visible.map((item, index) => (
            <motion.article
              className={`gallery-card gallery-${index % 6}`}
              key={item.title}
              layout={!prefersReduced}
              initial={
                prefersReduced ? false : { opacity: 0, y: 28, scale: 0.96 }
              }
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={VIEWPORT_ONCE}
              exit={
                prefersReduced ? undefined : { opacity: 0, scale: 0.94, y: 12 }
              }
              transition={{
                duration: 0.52,
                delay: Math.min(index * 0.06, 0.28),
                ease: EASE_PRESS,
                layout: { duration: 0.45, ease: EASE_PRESS },
              }}
            >
              <StudioImage src={item.image} alt={item.title} loading="lazy" />
              <div className="gallery-scrim" aria-hidden="true" />
              <button
                className="gallery-open"
                onClick={() => preview(item, visible)}
                aria-label={`View ${item.title}`}
              />
              <div className="gallery-caption">
                <p>{item.category}</p>
                <h3>{item.title}</h3>
              </div>
            </motion.article>
          ))}
        </AnimatePresence>
      </motion.div>
      <FadeIn y={14} delay={0.1}>
        <p className="client-note">
          A few customer favourites from the SM Graphics studio.
        </p>
      </FadeIn>
    </RevealSection>
  );
}

function WhySection() {
  const prefersReduced = useReducedMotion();

  return (
    <RevealSection id="about" className="why-band">
      <div className="section why-section">
        <ImageReveal
          className="why-image"
          src={`${import.meta.env.BASE_URL}about.webp`}
          alt="SM Graphics team and studio"
          parallax
          parallaxOffset={24}
          zoomOnScroll
        />
        <div className="why-copy">
          <FadeIn y={14}>
            <p className="eyebrow">Why SM Graphics</p>
          </FadeIn>
          <HeadingReveal>
            Good design is felt before it is <em>explained.</em>
          </HeadingReveal>
          <FadeIn y={18} delay={0.1}>
            <p>
              We pair reliable production with a personal, hands-on service.
              Every colour, crop and finish is considered so the final piece
              feels unmistakably yours.
            </p>
          </FadeIn>
          <div className="principles">
            {[
              ["01", "Local & personal"],
              ["02", "Detail-led production"],
              ["03", "Made for real moments"],
            ].map(([num, label], i) => (
              <motion.div
                key={num}
                initial={prefersReduced ? false : { opacity: 0, x: -16 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={VIEWPORT_ONCE}
                transition={{
                  duration: 0.55,
                  delay: 0.12 + i * 0.09,
                  ease: EASE_PRESS,
                }}
              >
                <strong>{num}</strong>
                <span>{label}</span>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </RevealSection>
  );
}

function HowItWorks() {
  return (
    <section
      className="section process-section"
      aria-labelledby="process-title"
    >
      <div>
        <p className="eyebrow">From idea to enquiry</p>
        <h2 id="process-title">Let’s make it happen.</h2>
      </div>
      <ol className="process-steps">
        {[
          [
            "Find your inspiration",
            "Explore our products and printing services.",
          ],
          [
            "Tell us what you need",
            "Share your requirements through WhatsApp.",
          ],
          [
            "Make it yours",
            "Discuss your design and customisation with the studio.",
          ],
          [
            "Confirm with us",
            "Agree the details and place your order directly with SM Graphics.",
          ],
        ].map(([title, text]) => (
          <li key={title}>
            <h3>{title}</h3>
            <p>{text}</p>
          </li>
        ))}
      </ol>
      <WhatsAppButton label="Share your idea" />
    </section>
  );
}

function ContactSection() {
  const prefersReduced = useReducedMotion();

  return (
    <div id="contact" className="contact-wrapper">
      <RevealSection className="section about-grid">
        <div className="about-statement">
          <FadeIn y={14}>
            <p className="eyebrow">SM Graphics × AI Zubair Productions</p>
          </FadeIn>
          <HeadingReveal>
            Small studio.
            <br />
            <em>Big feeling.</em>
          </HeadingReveal>
          <FadeIn y={18} delay={0.12}>
            <p>
              SM Graphics is a creative printing and customisation studio in
              Kumta, built around one simple belief: the things we make should
              mean something. Whether you are building a business, celebrating a
              person or bringing a team together, we help you find the right
              format, finish and feeling.
            </p>
          </FadeIn>
        </div>

        <motion.div
          className="contact-card"
          initial={prefersReduced ? false : { opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={VIEWPORT_ONCE}
          transition={{ duration: 0.7, delay: 0.1, ease: EASE_PRESS }}
        >
          <p className="eyebrow">Come say hello</p>
          <h3>Let’s talk about your next project.</h3>
          {[
            {
              key: "phone",
              content: (
                <a href={`tel:+${waNumber}`} className="contact-line">
                  <Phone size={18} /> +91 94829 13919
                </a>
              ),
            },
            {
              key: "insta",
              content: (
                <a
                  href="https://www.instagram.com/smcustomhub/"
                  target="_blank"
                  rel="noreferrer"
                  className="contact-line"
                >
                  <Camera size={18} /> @smcustomhub <ArrowUpRight size={15} />
                </a>
              ),
            },
            {
              key: "loc",
              content: (
                <span className="contact-line">
                  <span className="pin">✦</span> Masur Cross, Kumta, Karnataka
                </span>
              ),
            },
          ].map((row, idx) => (
            <motion.div
              key={row.key}
              initial={prefersReduced ? false : { opacity: 0, x: -12 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={VIEWPORT_ONCE}
              transition={{
                duration: 0.5,
                delay: 0.2 + idx * 0.08,
                ease: EASE_PRESS,
              }}
            >
              {row.content}
            </motion.div>
          ))}
          <WhatsAppButton label="Enquire on WhatsApp" />
        </motion.div>
      </RevealSection>

      <RevealSection className="map-section">
        <div className="map-copy">
          <FadeIn y={14}>
            <p className="eyebrow">Find us in Kumta</p>
          </FadeIn>
          <HeadingReveal>
            Good things start
            <br />
            <em>close to home.</em>
          </HeadingReveal>
          <FadeIn y={18} delay={0.1}>
            <p>
              Drop us a message before you visit so we can give your project the
              attention it deserves.
            </p>
          </FadeIn>
          <FadeIn y={14} delay={0.16}>
            <a
              className="text-link enquire-link"
              href="https://www.google.com/maps/search/?api=1&query=Masur+Cross,+Kumta,+Karnataka"
              target="_blank"
              rel="noreferrer"
            >
              <span>Open in Google Maps</span>
              <ArrowUpRight size={16} className="enquire-arrow" />
            </a>
          </FadeIn>
        </div>

        <motion.div
          className="map-visual"
          initial={prefersReduced ? false : { opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={VIEWPORT_ONCE}
          transition={{ duration: 0.75, ease: EASE_SOFT }}
        >
          <div className="map-grid-lines" />
          <motion.div
            className="map-pin"
            initial={
              prefersReduced
                ? false
                : { scale: 0.6, y: -24, opacity: 0, rotate: -45 }
            }
            whileInView={{ scale: 1, y: 0, opacity: 1, rotate: -45 }}
            viewport={VIEWPORT_ONCE}
            transition={{ duration: 0.7, delay: 0.18, ease: EASE_PRESS }}
          >
            {!prefersReduced && (
              <span className="map-pin-pulse" aria-hidden="true" />
            )}
            <span className="map-pin-label">
              Masur Cross
              <br />
              Kumta
            </span>
          </motion.div>
          <div className="map-label top">KUMTA</div>
          <div className="map-label bottom">KARNATAKA · INDIA</div>
        </motion.div>
      </RevealSection>

      <RevealSection className="cta-band">
        <FadeIn y={14}>
          <p className="eyebrow">Have something in mind?</p>
        </FadeIn>
        <HeadingReveal>
          Let’s make it
          <br />
          <em>worth keeping.</em>
        </HeadingReveal>
        <FadeIn y={18} delay={0.14}>
          <WhatsAppButton label="Start your enquiry" />
        </FadeIn>
      </RevealSection>
    </div>
  );
}

export default function App() {
  const [activeSection, setActiveSection] = useActiveSection(sectionIdList);
  const prefersReduced = useReducedMotion();

  const navigateTo = useCallback(
    (id) => {
      const target = document.getElementById(id);
      if (!target) return;
      setActiveSection(id);
      target.scrollIntoView({
        behavior: prefersReduced ? "auto" : "smooth",
        block: "start",
      });
      if (window.history && window.history.replaceState) {
        window.history.replaceState(null, "", id === "home" ? "#" : `#${id}`);
      }
    },
    [prefersReduced, setActiveSection],
  );

  // Support opening directly on a hash link like /#products.
  useEffect(() => {
    const hash = window.location.hash.replace("#", "");
    if (hash && sectionIdList.includes(hash)) {
      const timer = window.setTimeout(() => {
        const el = document.getElementById(hash);
        if (el) el.scrollIntoView({ behavior: "auto", block: "start" });
      }, 60);
      return () => window.clearTimeout(timer);
    }
    return undefined;
  }, []);

  useEffect(() => {
    const onVisibility = () => {
      document.documentElement.classList.toggle("tab-hidden", document.hidden);
    };
    document.addEventListener("visibilitychange", onVisibility);
    const finePointer = window.matchMedia(
      "(hover: hover) and (pointer: fine)",
    ).matches;
    const onPointerMove = (e) => {
      const card = e.target.closest?.(".product-card, .service-card");
      if (!card) return;
      const rect = card.getBoundingClientRect();
      card.style.setProperty("--mx", `${e.clientX - rect.left}px`);
      card.style.setProperty("--my", `${e.clientY - rect.top}px`);
    };
    if (finePointer)
      document.addEventListener("pointermove", onPointerMove, {
        passive: true,
      });
    return () => {
      document.removeEventListener("visibilitychange", onVisibility);
      if (finePointer)
        document.removeEventListener("pointermove", onPointerMove);
    };
  }, []);

  return (
    <PreviewProvider>
      <MotionConfig reducedMotion="user">
        <LogoReveal />
        <ScrollProgress />
        <Navbar activeSection={activeSection} onNavigate={navigateTo} />
        <SectionProgressRail
          items={navItems}
          activeId={activeSection}
          onNavigate={navigateTo}
        />
        <a className="skip-link" href="#main-content">
          Skip to content
        </a>
        <main id="main-content" tabIndex={-1}>
          <HeroSection onNavigate={navigateTo} />
          <MarqueeTrack items={marqueeItems} />
          <ServicesSection />
          <ScrollGraphicBand
            variant="light"
            label="PRINT • SIGNAGE • BRANDING"
          />
          <ProductsSection />
          <GallerySection />
          <ScrollGraphicBand variant="warm" label="CRAFT • DETAIL • FINISH" />
          <WhySection />
          <HowItWorks />
          <ContactSection />
        </main>
        <WhatsAppFloat />
        <Footer onNavigate={navigateTo} />
      </MotionConfig>
    </PreviewProvider>
  );
}
