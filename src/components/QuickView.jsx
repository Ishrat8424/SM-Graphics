import { createContext, useContext, useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import {
  X,
  ArrowLeft,
  ArrowRight,
  MessageCircle,
  Calendar,
  Sparkles,
  SlidersHorizontal,
  MessageSquareText,
  ReceiptText,
  Minus,
  Plus,
  Check,
} from 'lucide-react';
import { waLink, customisationFields, occasions } from '../data';
import { VenomSymbiote } from './VenomSymbiote';

const PreviewContext = createContext(null);
export const usePreview = () => useContext(PreviewContext);

let sharedAudioCtx = null;

function playQuantityTick(direction = 1) {
  try {
    if (typeof window === 'undefined') return;
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return;
    if (!sharedAudioCtx) sharedAudioCtx = new AudioCtx();
    if (sharedAudioCtx.state === 'suspended') {
      sharedAudioCtx.resume().catch(() => {});
    }
    const now = sharedAudioCtx.currentTime;
    const osc = sharedAudioCtx.createOscillator();
    const gain = sharedAudioCtx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(direction > 0 ? 640 : 480, now);
    osc.frequency.exponentialRampToValueAtTime(direction > 0 ? 780 : 390, now + 0.045);
    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.linearRampToValueAtTime(0.055, now + 0.006);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.055);
    osc.connect(gain);
    gain.connect(sharedAudioCtx.destination);
    osc.start(now);
    osc.stop(now + 0.06);
  } catch {
    // Ignore audio errors on restricted devices.
  }
}

export function StudioImage({ alt, onError, ...props }) {
  const [failed, setFailed] = useState(false);
  if (failed) {
    return (
      <div className="image-fallback" role="img" aria-label={`${alt} — image unavailable`}>
        <span>SM Graphics</span>
        <small>{alt}</small>
      </div>
    );
  }
  return <img {...props} alt={alt} onError={() => setFailed(true)} />;
}

const widgetMotion = () => ({
  initial: false,
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.25, ease: [0.22, 1, 0.36, 1] },
});

function EnquiryForm({ item }) {
  const prefersReduced = useReducedMotion();
  const fields = customisationFields[item.title] || [];
  const [quantity, setQuantity] = useState('1');
  const [occasion, setOccasion] = useState('');
  const [delivery, setDelivery] = useState('');
  const [customisationDetails, setCustomisationDetails] = useState('');
  const [attachments, setAttachments] = useState([]);
  const acceptsAttachments = fields.some((field) => /photo|logo/i.test(`${field.name} ${field.label}`));
  const [soundEnabled, setSoundEnabled] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [confirmed, setConfirmed] = useState(false);

  const today = new Date();
  const minDate = `${today.getFullYear()}-${String(today.getMonth() + 1).padStart(2, '0')}-${String(today.getDate()).padStart(2, '0')}`;

  const numericQty = Math.max(1, Number(quantity) || 1);

  const changeQuantity = (step) => {
    const next = Math.max(1, (Number(quantity) || 1) + step);
    if (next !== numericQty && soundEnabled && !prefersReduced) {
      playQuantityTick(step);
    }
    setQuantity(String(next));
  };

  const submit = (event) => {
    event.preventDefault();
    const form = event.currentTarget;
    const quantityInput = form.elements.namedItem('quantity');
    const count = Number(quantity);
    quantityInput.setCustomValidity(Number.isInteger(count) && count >= 1 ? '' : 'Enter a whole number of at least 1.');
    if (!form.reportValidity()) {
      setIsSubmitting(false);
      return;
    }
    setIsSubmitting(true);
    const lines = ['Hello SM Graphics!', '', `Product: ${item.title}`, `Quantity: ${count}`];
    if (occasion.trim()) lines.push(`Occasion: ${occasion.trim()}`);
    if (customisationDetails.trim()) lines.push(`Customisation details: ${customisationDetails.trim()}`);
    if (attachments.length) lines.push(`Files to attach in WhatsApp: ${attachments.map((file) => file.name).join(', ')}`);
    if (delivery.trim()) lines.push(`Required by: ${delivery.trim()}`);
    lines.push('', 'Please confirm availability, delivery and pricing.');
    window.open(waLink(lines.join('\n')), '_blank', 'noopener,noreferrer');
    setIsSubmitting(false);
    setConfirmed(true);
    window.setTimeout(() => setConfirmed(false), 2200);
  };

  return (
    <form className="enquiry-form glass-configurator" onSubmit={submit}>
      {/* Quantity glass widget */}
      <motion.div className="glass-widget glass-qty-widget" {...widgetMotion(0.02, prefersReduced)}>
        <div className="widget-header">
          <label htmlFor="enquiry-quantity" className="widget-title">
            Quantity <span aria-hidden="true">*</span>
          </label>
        </div>

        <div className="glass-qty-row">
          <motion.button
            type="button"
            className="glass-qty-btn"
            aria-label="Decrease quantity"
            disabled={numericQty <= 1}
            onClick={() => changeQuantity(-1)}
            whileTap={prefersReduced ? undefined : { scale: 0.9 }}
          >
            <Minus size={18} />
          </motion.button>

          <div className="glass-qty-display">
            <AnimatePresence mode="popLayout" initial={false}>
              <motion.span
                key={numericQty}
                className="glass-qty-number"
                initial={prefersReduced ? false : { opacity: 0, y: -10, scale: 0.82 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={prefersReduced ? undefined : { opacity: 0, y: 10, scale: 0.82 }}
                transition={{ type: 'spring', stiffness: 460, damping: 28 }}
              >
                {numericQty}
              </motion.span>
            </AnimatePresence>
            <input
              id="enquiry-quantity"
              name="quantity"
              type="number"
              min="1"
              step="1"
              required
              inputMode="numeric"
              aria-label="Quantity"
              className="glass-qty-input"
              value={quantity}
              onChange={(event) => {
                event.target.setCustomValidity('');
                setQuantity(event.target.value);
              }}
            />
          </div>

          <motion.button
            type="button"
            className="glass-qty-btn glass-qty-btn-plus"
            aria-label="Increase quantity"
            onClick={() => changeQuantity(1)}
            whileTap={prefersReduced ? undefined : { scale: 0.9 }}
          >
            <Plus size={18} />
          </motion.button>
        </div>
      </motion.div>

      {/* Occasion glass widget */}
      <motion.div className="glass-widget" {...widgetMotion(0.06, prefersReduced)}>
        <label htmlFor="enquiry-occasion" className="widget-title">
          <Sparkles size={15} /> Occasion
        </label>
        <select
          id="enquiry-occasion"
          name="occasion"
          className="glass-input"
          value={occasion}
          onChange={(event) => setOccasion(event.target.value)}
        >
          <option value="">Select an occasion (optional)</option>
          {occasions.map((option) => <option key={option} value={option}>{option}</option>)}
        </select>
      </motion.div>

      <motion.div className="glass-widget" {...widgetMotion(0.1, prefersReduced)}>
        <label htmlFor="enquiry-customisation" className="widget-title"><SlidersHorizontal size={15} /> Customisation details</label>
        <textarea id="enquiry-customisation" name="customisation" rows={4} maxLength={2000} className="glass-input" placeholder="Describe the design, names, message, colours, sizes or other requirements..." value={customisationDetails} onChange={(event) => setCustomisationDetails(event.target.value)} />
      </motion.div>

      {acceptsAttachments && <motion.div className="glass-widget" {...widgetMotion(0.12, prefersReduced)}>
        <label htmlFor="enquiry-files" className="widget-title"><MessageSquareText size={15} /> Add photo or logo (optional)</label>
        <input id="enquiry-files" className="glass-input" type="file" accept="image/*,.pdf" multiple onChange={(event) => setAttachments(Array.from(event.target.files || []))} />
        {attachments.length > 0 && <small>{attachments.map((file) => file.name).join(', ')} — attach these files in WhatsApp.</small>}
      </motion.div>}

      {/* Delivery date glass widget */}
      <motion.div className="glass-widget" {...widgetMotion(0.14, prefersReduced)}>
        <label htmlFor="enquiry-delivery" className="widget-title">
          <Calendar size={15} /> Required by (optional)
        </label>
        <input
          type="date"
          id="enquiry-delivery"
          name="delivery"
          className="glass-input"
          min={minDate}
          value={delivery}
          onChange={(event) => setDelivery(event.target.value)}
        />
      </motion.div>

      {/* Live Glass Order Summary */}
      <motion.div className="glass-widget glass-summary" layout={!prefersReduced} {...widgetMotion(0.22, prefersReduced)}>
        <div className="widget-title">
          <ReceiptText size={15} /> Live Order Summary
        </div>
        <dl className="summary-list">
          <div>
            <dt>Product</dt>
            <dd>{item.title}</dd>
          </div>
          <div>
            <dt>Quantity</dt>
            <dd>
              <motion.span
                key={`sum-qty-${numericQty}`}
                initial={prefersReduced ? false : { scale: 1.25, color: '#FFD600' }}
                animate={{ scale: 1, color: '#121212' }}
                transition={{ duration: 0.28 }}
                className="summary-qty-pill"
              >
                {numericQty}
              </motion.span>
            </dd>
          </div>
          {occasion && (
            <div>
              <dt>Occasion</dt>
              <dd>{occasion}</dd>
            </div>
          )}
          {customisationDetails.trim() && <div><dt>Customisation</dt><dd>{customisationDetails.trim()}</dd></div>}
          {delivery && (
            <div>
              <dt>Required by</dt>
              <dd>{delivery}</dd>
            </div>
          )}
          <div className="summary-total-row">
            <dt>Price</dt>
            <dd>Price to be confirmed</dd>
          </div>
        </dl>
      </motion.div>

      <VenomSymbiote className="venom-symbiote-full">
        <motion.button
          type="submit"
          className={`button venom-cta glass-cta${confirmed ? ' is-confirmed pulse-confirm' : ''}`}
          disabled={isSubmitting}
          whileHover={prefersReduced ? undefined : { y: -2, scale: 1.01 }}
          whileTap={prefersReduced ? undefined : { scale: 0.97 }}
          transition={{ type: 'spring', stiffness: 420, damping: 24 }}
        >
          <AnimatePresence mode="wait" initial={false}>
            <motion.span
              key={confirmed ? 'cta-confirmed' : 'cta-default'}
              className="cta-label-swap"
              initial={prefersReduced ? false : { opacity: 0, filter: 'blur(4px)', y: 3 }}
              animate={{ opacity: 1, filter: 'blur(0px)', y: 0 }}
              exit={prefersReduced ? undefined : { opacity: 0, filter: 'blur(4px)', y: -3 }}
              transition={{ duration: 0.18 }}
            >
              {confirmed ? <><Check size={18} /> OPENING WHATSAPP</> : <><MessageCircle size={18} /> PLACE ORDER ON WHATSAPP</>}
            </motion.span>
          </AnimatePresence>
        </motion.button>
      </VenomSymbiote>
    </form>
  );
}

export function PreviewProvider({ children }) {
  const [preview, setPreview] = useState(null);
  const dialog = useRef(null);
  const trigger = useRef(null);
  const open = (item, items = null) => {
    trigger.current = document.activeElement;
    setPreview({ item, items });
  };
  useEffect(() => {
    if (!preview) return;
    const element = dialog.current;
    const overflow = document.body.style.overflow;
    element.showModal();
    document.body.style.overflow = 'hidden';
    return () => {
      element.close();
      document.body.style.overflow = overflow;
      if (trigger.current?.isConnected) trigger.current.focus({ preventScroll: true });
    };
  }, [!!preview]);
  const move = (step) => setPreview((current) => {
    const index = current.items.indexOf(current.item);
    return { ...current, item: current.items[(index + step + current.items.length) % current.items.length] };
  });
  return (
    <PreviewContext.Provider value={open}>
      {children}
      <dialog
        ref={dialog}
        className={`quick-view${preview?.items ? ' gallery-view' : ' enquiry-view glass-dialog'}`}
        aria-labelledby="preview-title"
        aria-describedby="preview-description"
        onCancel={() => setPreview(null)}
        onClick={(e) => { if (e.target === e.currentTarget) setPreview(null); }}
        onKeyDown={(e) => {
          if (preview?.items && ['ArrowLeft', 'ArrowRight'].includes(e.key)) {
            e.preventDefault();
            move(e.key === 'ArrowLeft' ? -1 : 1);
          }
        }}
      >
        {preview && (
          <div className="preview-layout">
            <button className="preview-close" autoFocus onClick={() => setPreview(null)} aria-label="Close preview">
              <X />
            </button>
            <StudioImage key={preview.item.image} src={preview.item.image} alt={preview.item.title} width="1000" height="800" />
            <div className="preview-copy">
              <p className="eyebrow">{preview.item.category}</p>
              <h2 id="preview-title">{preview.item.title}</h2>
              <p id="preview-description">
                {preview.item.description || 'Visual inspiration for your next project. This is illustrative imagery, not a photograph of completed customer work.'}
              </p>
              <p className="image-note">Illustrative image. Confirm the final design with our studio.</p>
              {!preview.items ? (
                <EnquiryForm key={preview.item.title} item={preview.item} />
              ) : (
                <a
                  className="button button-red"
                  href={waLink(`Hello SM Graphics! I am interested in ${preview.item.title}. Please share the available options, customisation details and pricing.`)}
                  target="_blank"
                  rel="noreferrer"
                >
                  <MessageCircle size={18} /> Enquire on WhatsApp
                </a>
              )}

              {preview.items && (
                <div className="preview-controls">
                  <button aria-label="Previous image" onClick={() => move(-1)}><ArrowLeft /></button>
                  <span aria-live="polite">{preview.items.indexOf(preview.item) + 1} / {preview.items.length}</span>
                  <button aria-label="Next image" onClick={() => move(1)}><ArrowRight /></button>
                </div>
              )}
            </div>
          </div>
        )}
      </dialog>
    </PreviewContext.Provider>
  );
}
