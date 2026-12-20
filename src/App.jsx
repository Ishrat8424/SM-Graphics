import { useEffect, useState } from 'react';
import { Link, NavLink, Route, Routes, useLocation } from 'react-router-dom';
import {
  AnimatePresence,
  MotionConfig,
  motion,
  useReducedMotion,
} from 'framer-motion';
import {
  ArrowUpRight,
  Camera,
  ChevronRight,
  Menu,
  MessageCircle,
  Phone,
  X,
} from 'lucide-react';
import { gallery, products, services, waLink, waNumber } from './data';
import {
  EASE_PRESS,
  EASE_SOFT,
  FadeIn,
  FilterTabs,
  FloatingElement,
  HeadingReveal,
  HeroParallaxMedia,
  ImageReveal,
  MarqueeTrack,
  PageTransition,
  RevealSection,
  SPRING_TACTILE,
  ScrollCue,
  ScrollProgress,
  StaggerGrid,
  StaggerItem,
  VIEWPORT_CARD,
  VIEWPORT_ONCE,
  WordReveal,
} from './components/Motion';

const navItems = [
  ['/', 'Home'],
  ['/services', 'Services'],
  ['/products', 'Products'],
  ['/gallery', 'Our Work'],
  ['/contact', 'About & Contact'],
];

const marqueeItems = ['PRINTING', 'CUSTOM GIFTS', 'BRANDING', 'TEAM APPAREL'];

function usePageTitle() {
  const location = useLocation();
  useEffect(() => {
    const label = navItems.find(([path]) => path === location.pathname)?.[1] || 'SM Graphics';
    document.title = `${label} — SM Graphics`;
  }, [location.pathname]);
}

function WhatsAppButton({ label = 'Talk on WhatsApp', message, className = '' }) {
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

function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();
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
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    if (!open) return undefined;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setOpen(false);
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [open]);

  return (
    <header className={`site-header${scrolled ? ' scrolled' : ''}${open ? ' menu-open' : ''}`}>
      <div className="nav-wrap">
        <Link className="brand" to="/" onClick={() => setOpen(false)}>
          <motion.span
            className="brand-mark"
            whileHover={prefersReduced ? undefined : { scale: 1.07, rotate: -4 }}
            transition={SPRING_TACTILE}
          >
            <img src="/sm-logo.svg" alt="SM Graphics logo" className="brand-mark-svg" />
          </motion.span>
          <span>
            SM GRAPHICS
            <small>AI ZUBAIR PRODUCTIONS</small>
          </span>
        </Link>

        {/* Desktop navigation */}
        <nav className="nav-links" aria-label="Primary navigation">
          {navItems.map(([path, label]) => {
            const isActive =
              path === '/' ? location.pathname === '/' : location.pathname.startsWith(path);
            return (
              <NavLink key={path} to={path} end={path === '/'} className="nav-link">
                <span>{label}</span>
                {isActive && (
                  <motion.span
                    className="nav-active-line"
                    layoutId="nav-active-line"
                    transition={SPRING_TACTILE}
                  />
                )}
              </NavLink>
            );
          })}
          <WhatsAppButton label="Start a conversation" />
        </nav>

        <button
          type="button"
          className="menu-toggle"
          aria-label="Toggle navigation"
          aria-expanded={open}
          onClick={() => setOpen((prev) => !prev)}
        >
          <AnimatePresence mode="wait" initial={false}>
            <motion.span
              key={open ? 'close' : 'menu'}
              className="menu-toggle-icon"
              initial={prefersReduced ? false : { opacity: 0, rotate: -45, scale: 0.85 }}
              animate={{ opacity: 1, rotate: 0, scale: 1 }}
              exit={prefersReduced ? undefined : { opacity: 0, rotate: 45, scale: 0.85 }}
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
            aria-label="Mobile navigation"
            initial={prefersReduced ? { opacity: 0 } : { opacity: 0, y: -14 }}
            animate={{ opacity: 1, y: 0 }}
            exit={prefersReduced ? { opacity: 0 } : { opacity: 0, y: -10 }}
            transition={{ duration: 0.28, ease: EASE_PRESS }}
          >
            {navItems.map(([path, label], index) => {
              const isActive =
                path === '/' ? location.pathname === '/' : location.pathname.startsWith(path);
              return (
                <motion.div
                  key={path}
                  initial={prefersReduced ? false : { opacity: 0, x: -12 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{
                    duration: 0.3,
                    delay: 0.04 + index * 0.045,
                    ease: EASE_PRESS,
                  }}
                >
                  <NavLink
                    to={path}
                    end={path === '/'}
                    onClick={() => setOpen(false)}
                    className={isActive ? 'mobile-nav-link active' : 'mobile-nav-link'}
                  >
                    <span>{label}</span>
                    {isActive && <span className="mobile-active-dot" aria-hidden="true" />}
                  </NavLink>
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

function Footer() {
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
          <Link className="brand light" to="/">
            <span className="brand-mark">
              <img src="/sm-logo.svg" alt="SM Graphics logo" className="brand-mark-svg" />
            </span>
            <span>
              GRAPHICS
              <small>AI ZUBAIR PRODUCTIONS</small>
            </span>
          </Link>
          <p className="footer-intro">
            Print. Personalise. Remember.
            <br />
            Made with care in Kumta.
          </p>
        </FadeIn>
        <FadeIn y={18} delay={0.08}>
          <p className="footer-label">Explore</p>
          {navItems.slice(1).map(([path, label]) => (
            <Link key={path} to={path} className="footer-link">
              {label}
            </Link>
          ))}
        </FadeIn>
        <FadeIn y={18} delay={0.16}>
          <p className="footer-label">Say hello</p>
          <a href={`tel:+91${waNumber}`} className="footer-link">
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
      {!prefersReduced && <span className="whatsapp-pulse" aria-hidden="true" />}
      <MessageCircle size={24} />
    </motion.a>
  );
}

function Layout({ children }) {
  usePageTitle();
  return (
    <>
      <ScrollProgress />
      <Navbar />
      <main>{children}</main>
      <WhatsAppFloat />
      <Footer />
    </>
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

function ProductCard({ product, filterable = false, index = 0 }) {
  const prefersReduced = useReducedMotion();
  const message = `Hello SM Graphics!\n\nI am interested in:\nProduct: ${product.title}\n\nPlease share the pricing and customization details.\n\nThank you!`;

  const cardMotion = filterable
    ? {
        layout: !prefersReduced,
        initial: prefersReduced ? false : { opacity: 0, y: 22, scale: 0.96 },
        animate: { opacity: 1, y: 0, scale: 1 },
        exit: prefersReduced ? undefined : { opacity: 0, scale: 0.94, y: 12 },
        transition: {
          duration: 0.42,
          delay: Math.min(index * 0.04, 0.24),
          ease: EASE_PRESS,
          layout: { duration: 0.42, ease: EASE_PRESS },
        },
      }
    : {};

  return (
    <motion.article
      className="product-card"
      whileHover={prefersReduced ? undefined : { y: -6 }}
      transition={{ duration: 0.3, ease: EASE_PRESS }}
      {...cardMotion}
    >
      <div className="image-frame">
        <img src={product.image} alt={product.title} loading="lazy" />
        <span className="product-tag">{product.tag}</span>
        <div className="image-sheen" aria-hidden="true" />
      </div>
      <div className="card-meta">
        <p className="card-category">{product.category}</p>
        <h3>{product.title}</h3>
        <p>{product.description}</p>
        <div className="card-footer">
          <span>Contact for Pricing</span>
          <a
            href={waLink(message)}
            target="_blank"
            rel="noreferrer"
            className="enquire-link"
          >
            <span>Enquire</span>
            <ArrowUpRight size={16} className="enquire-arrow" />
          </a>
        </div>
      </div>
    </motion.article>
  );
}

function ServiceCard({ service, filterable = false, index = 0 }) {
  const prefersReduced = useReducedMotion();
  const message = `Hello SM Graphics!\n\nI would like to enquire about: ${service.title}\n\nPlease share the details.\n\nThank you!`;

  const cardMotion = filterable
    ? {
        layout: !prefersReduced,
        initial: prefersReduced ? false : { opacity: 0, y: 22, scale: 0.97 },
        animate: { opacity: 1, y: 0, scale: 1 },
        exit: prefersReduced ? undefined : { opacity: 0, scale: 0.95, y: 12 },
        transition: {
          duration: 0.42,
          delay: Math.min(index * 0.04, 0.24),
          ease: EASE_PRESS,
          layout: { duration: 0.42, ease: EASE_PRESS },
        },
      }
    : {};

  return (
    <motion.article
      className="service-card"
      whileHover={prefersReduced ? undefined : { y: -5 }}
      transition={{ duration: 0.3, ease: EASE_PRESS }}
      {...cardMotion}
    >
      <div className="service-image-wrap">
        <img src={service.image} alt={service.title} loading="lazy" />
      </div>
      <div className="service-card-body">
        <p className="card-category">{service.category}</p>
        <h3>{service.title}</h3>
        <p>{service.description}</p>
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

function Home() {
  const prefersReduced = useReducedMotion();

  return (
    <>
      <section className="hero">
        <div className="hero-content">
          <FadeIn onMount y={14} delay={0.04} as="p" className="eyebrow">
            Custom print studio · Kumta, Karnataka
          </FadeIn>

          <WordReveal
            as="h1"
            delay={0.12}
            stagger={0.09}
            lines={[
              ['Turning'],
              [{ text: 'memories', italic: true }],
              ['into gifts.'],
            ]}
          />

          <FadeIn onMount y={20} delay={0.42} as="p" className="hero-copy">
            Thoughtful printing, personalisation and brand essentials made for the moments,
            people and businesses that matter.
          </FadeIn>

          <FadeIn onMount y={20} delay={0.56} className="hero-actions">
            <motion.div
              whileHover={prefersReduced ? undefined : { y: -2 }}
              whileTap={{ scale: 0.97 }}
              transition={{ duration: 0.2, ease: EASE_PRESS }}
            >
              <Link className="button button-white" to="/services">
                Explore our services <ChevronRight size={17} />
              </Link>
            </motion.div>
            <WhatsAppButton label="Contact on WhatsApp" />
          </FadeIn>
        </div>

        <div className="hero-art">
          <FloatingElement className="hero-sticker" distance={7} duration={6.2}>
            SM
            <br />
            <span>PRINT / GIFT / BRAND</span>
          </FloatingElement>

          <HeroParallaxMedia className="hero-art-frame">
            <img
              src="https://images.unsplash.com/photo-1544816155-12df9643f363?auto=format&fit=crop&w=1000&q=85"
              alt="Premium printed stationery and design materials"
            />
          </HeroParallaxMedia>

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

        <ScrollCue targetId="home-services" />
      </section>

      <MarqueeTrack items={marqueeItems} />

      <RevealSection id="home-services" className="section home-services">
        <SectionIntro
          eyebrow="What we do"
          title={
            <>
              Your vision.
              <br />
              <em>Our craft.</em>
            </>
          }
          text="From the first sketch to the final print, we bring a careful eye and a practical approach to every order."
          action={
            <Link className="text-link enquire-link" to="/services">
              <span>View all services</span>
              <ArrowUpRight size={16} className="enquire-arrow" />
            </Link>
          }
        />
        <StaggerGrid className="service-feature-grid" stagger={0.1}>
          {services.slice(0, 3).map((service) => (
            <StaggerItem key={service.title} className="service-feature-item">
              <ServiceCard service={service} />
            </StaggerItem>
          ))}
        </StaggerGrid>
      </RevealSection>

      <RevealSection className="section dark-section">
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
            text="Personalised pieces that carry a little more meaning — for birthdays, milestones, teams and the people who make your world brighter."
            action={
              <Link className="text-link light-link enquire-link" to="/products">
                <span>Browse the catalogue</span>
                <ArrowUpRight size={16} className="enquire-arrow" />
              </Link>
            }
          />
          <StaggerGrid className="product-feature-grid" stagger={0.08}>
            {products.slice(0, 4).map((product) => (
              <StaggerItem key={product.title} className="product-feature-item">
                <ProductCard product={product} />
              </StaggerItem>
            ))}
          </StaggerGrid>
        </div>
      </RevealSection>

      <RevealSection className="section why-section">
        <ImageReveal
          className="why-image"
          src="https://images.unsplash.com/photo-1586075010923-2dd4570fb338?auto=format&fit=crop&w=1000&q=85"
          alt="Print studio tools and crafted paper details"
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
              We pair reliable production with a personal, hands-on service. Every colour,
              crop and finish is considered so the final piece feels unmistakably yours.
            </p>
          </FadeIn>
          <div className="principles">
            {[
              ['01', 'Local & personal'],
              ['02', 'Detail-led production'],
              ['03', 'Made for real moments'],
            ].map(([num, label], i) => (
              <motion.div
                key={num}
                initial={prefersReduced ? false : { opacity: 0, x: -16 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={VIEWPORT_CARD}
                transition={{ duration: 0.55, delay: 0.12 + i * 0.09, ease: EASE_PRESS }}
              >
                <strong>{num}</strong>
                <span>{label}</span>
              </motion.div>
            ))}
          </div>
        </div>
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
    </>
  );
}

function PageHero({ eyebrow, titleLines, text }) {
  return (
    <section className="page-hero">
      <FadeIn onMount y={14} delay={0.04} as="p" className="eyebrow">
        {eyebrow}
      </FadeIn>
      <WordReveal as="h1" delay={0.1} stagger={0.075} lines={titleLines} />
      {text && (
        <FadeIn onMount y={18} delay={0.36} as="p">
          {text}
        </FadeIn>
      )}
    </section>
  );
}

function Services() {
  const [filter, setFilter] = useState('All services');
  const categories = ['All services', 'Printing services', 'Signage & branding'];
  const visible =
    filter === 'All services'
      ? services
      : services.filter((item) => item.category === filter);

  return (
    <>
      <PageHero
        eyebrow="The services"
        titleLines={[
          ['Make', 'your', 'brand'],
          [{ text: 'impossible to miss.', italic: true }],
        ]}
        text="Print, signage and branded essentials with the finish and consistency your business deserves."
      />
      <section className="section catalogue-section">
        <FadeIn y={14}>
          <FilterTabs
            categories={categories}
            active={filter}
            onChange={setFilter}
            layoutId="services-filter-pill"
          />
        </FadeIn>
        <motion.div className="service-grid" layout>
          <AnimatePresence mode="popLayout">
            {visible.map((service, index) => (
              <ServiceCard
                service={service}
                key={service.title}
                filterable
                index={index}
              />
            ))}
          </AnimatePresence>
        </motion.div>
      </section>
    </>
  );
}

function Products() {
  const [filter, setFilter] = useState('All products');
  const [query, setQuery] = useState('');
  const categories = ['All products', 'Corporate gifts', 'Apparel'];
  const visible = products.filter(
    (item) =>
      (filter === 'All products' || item.category === filter) &&
      `${item.title} ${item.description}`.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <>
      <PageHero
        eyebrow="The catalogue"
        titleLines={[
          ['Gifts', 'with', 'a'],
          [{ text: 'personal touch.', italic: true }],
        ]}
        text="Browse our collection of custom pieces and team apparel. Choose your favourite, then let’s make it yours."
      />
      <section className="section catalogue-section">
        <FadeIn y={14} className="catalogue-controls">
          <FilterTabs
            categories={categories}
            active={filter}
            onChange={setFilter}
            layoutId="products-filter-pill"
          />
          <label className="search">
            <span>Search the catalogue</span>
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="e.g. mug, jersey..."
            />
          </label>
        </FadeIn>

        <AnimatePresence mode="wait">
          {visible.length ? (
            <motion.div
              key="product-grid"
              className="product-grid"
              layout
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.22 }}
            >
              <AnimatePresence mode="popLayout">
                {visible.map((product, index) => (
                  <ProductCard
                    product={product}
                    key={product.title}
                    filterable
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
      </section>
    </>
  );
}

function Gallery() {
  const [filter, setFilter] = useState('All work');
  const prefersReduced = useReducedMotion();
  const categories = ['All work', ...new Set(gallery.map((item) => item.category))];
  const visible =
    filter === 'All work'
      ? gallery
      : gallery.filter((item) => item.category === filter);
  const isFiltered = filter !== 'All work';

  return (
    <>
      <PageHero
        eyebrow="Selected work"
        titleLines={[
          ['Made', 'here.'],
          [{ text: 'Made to last.', italic: true }],
        ]}
        text="A glimpse into the kind of thoughtful, tactile work we love to make. Your project could be next."
      />
      <section className="section gallery-section">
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
          className={`gallery-grid${isFiltered ? ' is-filtered' : ''}`}
          layout={!prefersReduced}
        >
          <AnimatePresence mode="popLayout">
            {visible.map((item, index) => (
              <motion.article
                className={`gallery-card gallery-${index % 6}`}
                key={item.title}
                layout={!prefersReduced}
                initial={prefersReduced ? false : { opacity: 0, y: 28, scale: 0.96 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={VIEWPORT_ONCE}
                exit={prefersReduced ? undefined : { opacity: 0, scale: 0.94, y: 12 }}
                transition={{
                  duration: 0.52,
                  delay: Math.min(index * 0.06, 0.28),
                  ease: EASE_PRESS,
                  layout: { duration: 0.45, ease: EASE_PRESS },
                }}
              >
                <img src={item.image} alt={item.title} loading="lazy" />
                <div className="gallery-scrim" aria-hidden="true" />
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
            Client photography is being added as the studio portfolio grows. Images shown
            here are visual direction references, ready to be replaced with SM Graphics
            work.
          </p>
        </FadeIn>
      </section>
    </>
  );
}

function Contact() {
  const prefersReduced = useReducedMotion();

  return (
    <>
      <PageHero
        eyebrow="About the studio"
        titleLines={[
          ['Small', 'studio.'],
          [{ text: 'Big feeling.', italic: true }],
        ]}
        text="SM Graphics is a creative printing and customisation studio in Kumta, built around one simple belief: the things we make should mean something."
      />
      <RevealSection className="section about-grid">
        <div className="about-statement">
          <FadeIn y={14}>
            <p className="eyebrow">SM Graphics × AI Zubair Productions</p>
          </FadeIn>
          <HeadingReveal>
            We turn everyday ideas into something you can <em>hold on to.</em>
          </HeadingReveal>
          <FadeIn y={18} delay={0.12}>
            <p>
              Whether you are building a business, celebrating a person or bringing a team
              together, we help you find the right format, finish and feeling. From a
              single meaningful gift to a full brand rollout, we bring care to the
              details.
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
              key: 'phone',
              content: (
                <a href={`tel:+91${waNumber}`} className="contact-line">
                  <Phone size={18} /> +91 94829 13919
                </a>
              ),
            },
            {
              key: 'insta',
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
              key: 'loc',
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
              transition={{ duration: 0.5, delay: 0.2 + idx * 0.08, ease: EASE_PRESS }}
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
              Drop us a message before you visit so we can give your project the attention
              it deserves.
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
            initial={prefersReduced ? false : { scale: 0.6, y: -24, opacity: 0, rotate: -45 }}
            whileInView={{ scale: 1, y: 0, opacity: 1, rotate: -45 }}
            viewport={VIEWPORT_ONCE}
            transition={{ duration: 0.7, delay: 0.18, ease: EASE_PRESS }}
          >
            {!prefersReduced && <span className="map-pin-pulse" aria-hidden="true" />}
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
    </>
  );
}

function AnimatedRoutes() {
  const location = useLocation();

  return (
    <AnimatePresence
      mode="wait"
      onExitComplete={() => {
        window.scrollTo({ top: 0, behavior: 'instant' });
      }}
    >
      <Routes location={location} key={location.pathname}>
        <Route
          path="/"
          element={
            <PageTransition>
              <Home />
            </PageTransition>
          }
        />
        <Route
          path="/services"
          element={
            <PageTransition>
              <Services />
            </PageTransition>
          }
        />
        <Route
          path="/products"
          element={
            <PageTransition>
              <Products />
            </PageTransition>
          }
        />
        <Route
          path="/gallery"
          element={
            <PageTransition>
              <Gallery />
            </PageTransition>
          }
        />
        <Route
          path="/contact"
          element={
            <PageTransition>
              <Contact />
            </PageTransition>
          }
        />
      </Routes>
    </AnimatePresence>
  );
}

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <Layout>
        <AnimatedRoutes />
      </Layout>
    </MotionConfig>
  );
}
