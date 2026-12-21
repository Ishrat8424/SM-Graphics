import { createContext, useContext, useEffect, useRef, useState } from 'react';
import { X, ArrowLeft, ArrowRight, MessageCircle } from 'lucide-react';
import { waLink, customisationFields } from '../data';

const PreviewContext = createContext(null);
export const usePreview = () => useContext(PreviewContext);

export function StudioImage({ alt, onError, ...props }) {
  const [failed, setFailed] = useState(false);
  if (failed) return <div className="image-fallback" role="img" aria-label={`${alt} — image unavailable`}><span>SM Graphics</span><small>{alt}</small></div>;
  return <img {...props} alt={alt} onError={() => setFailed(true)} />;
}

function EnquiryForm({ item }) {
  const [quantity, setQuantity] = useState('1');
  const today = new Date();
  const minDate = `${today.getFullYear()}-${String(today.getMonth() + 1).padStart(2, '0')}-${String(today.getDate()).padStart(2, '0')}`;
  const changeQuantity = (step) => setQuantity(String(Math.max(1, (Number(quantity) || 1) + step)));
  const submit = (event) => {
    event.preventDefault();
    const form = event.currentTarget;
    const quantityInput = form.elements.namedItem('quantity');
    const count = Number(quantity);
    quantityInput.setCustomValidity(Number.isSafeInteger(count) && count >= 1 ? '' : 'Enter a whole number of at least 1.');
    if (!form.reportValidity()) return;
    const data = new FormData(form);
    const lines = ['Hello SM Graphics!', '', `Product: ${item.title}`, `Quantity: ${count}`];
    const entries = [
      { name: 'occasion', label: 'Occasion' },
      { name: 'requirements', label: 'Customisation requirements' },
      { name: 'delivery', label: 'Required by' },
    ];
    entries.forEach(({ name, label }) => {
      const value = String(data.get(name) || '').trim();
      if (value) lines.push(`${label}: ${value}`);
    });
    lines.push('', 'Please confirm availability, delivery and pricing.');
    window.open(waLink(lines.join('\n')), '_blank', 'noopener,noreferrer');
  };
  return <form className="enquiry-form" onSubmit={submit}>
    <div className="enquiry-field">
      <label htmlFor="enquiry-quantity">Quantity <span aria-hidden="true">*</span></label>
      <div className="quantity-control">
        <button type="button" aria-label="Decrease quantity" disabled={Number(quantity) <= 1} onClick={() => changeQuantity(-1)}>−</button>
        <input id="enquiry-quantity" name="quantity" type="number" min="1" step="1" required inputMode="numeric" value={quantity} onChange={event => { event.target.setCustomValidity(''); setQuantity(event.target.value); }} />
        <button type="button" aria-label="Increase quantity" onClick={() => changeQuantity(1)}>+</button>
      </div>
    </div>
    <label className="enquiry-field">Occasion
      <input name="occasion" type="text" maxLength={200} placeholder="e.g. Birthday, Wedding, Corporate Event" />
    </label>
    <label className="enquiry-field">Customisation requirements
      <textarea name="requirements" rows={4} maxLength={2000} placeholder="Tell us how you would like to customise this product..." />
    </label>
    <label className="enquiry-field">Required by (optional)
      <input type="date" name="delivery" min={minDate} />
    </label>
    <button type="submit" className="button button-red"><MessageCircle size={18} /> Enquire on WhatsApp</button>
  </form>;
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
  const move = (step) => setPreview(current => {
    const index = current.items.indexOf(current.item);
    return { ...current, item: current.items[(index + step + current.items.length) % current.items.length] };
  });
  return <PreviewContext.Provider value={open}>
    {children}
    <dialog ref={dialog} className={`quick-view${preview?.items ? ' gallery-view' : ''}${preview && !preview.items && customisationFields[preview.item.title] ? ' enquiry-view' : ''}`} aria-labelledby="preview-title" aria-describedby="preview-description"
      onCancel={() => setPreview(null)} onClick={e => { if (e.target === e.currentTarget) setPreview(null); }}
      onKeyDown={e => { if (preview?.items && ['ArrowLeft', 'ArrowRight'].includes(e.key)) { e.preventDefault(); move(e.key === 'ArrowLeft' ? -1 : 1); } }}>
      {preview && <div className="preview-layout">
        <button className="preview-close" autoFocus onClick={() => setPreview(null)} aria-label="Close preview"><X /></button>
        <StudioImage key={preview.item.image} src={preview.item.image} alt={preview.item.title} width="1000" height="800" />
        <div className="preview-copy">
          <p className="eyebrow">{preview.item.category}</p>
          <h2 id="preview-title">{preview.item.title}</h2>
          <p id="preview-description">{preview.item.description || 'Visual inspiration for your next project. This is illustrative imagery, not a photograph of completed customer work.'}</p>
          {!preview.items && <p>Ask us about designs, customisation options and pricing for your requirements.</p>}
          <p className="image-note">Illustrative image. Confirm the final design with our studio.</p>
          {!preview.items && customisationFields[preview.item.title]
            ? <EnquiryForm key={preview.item.title} item={preview.item} />
            : <a className="button button-red" href={waLink(`Hello SM Graphics! I am interested in ${preview.item.title}. Please share the available options, customisation details and pricing.`)} target="_blank" rel="noreferrer"><MessageCircle size={18} /> Enquire on WhatsApp</a>}

          {preview.items && <div className="preview-controls"><button aria-label="Previous image" onClick={() => move(-1)}><ArrowLeft /></button><span aria-live="polite">{preview.items.indexOf(preview.item) + 1} / {preview.items.length}</span><button aria-label="Next image" onClick={() => move(1)}><ArrowRight /></button></div>}
        </div>
      </div>}
    </dialog>
  </PreviewContext.Provider>;
}
