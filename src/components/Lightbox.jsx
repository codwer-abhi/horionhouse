import { ChevronLeft, ChevronRight, X } from 'lucide-react';

export function Lightbox({ items, activeIndex, onClose, onChange }) {
  const item = items[activeIndex];
  return <div className="lightbox" role="dialog" aria-modal="true" aria-label="Gallery image viewer" onClick={onClose}><button className="lightbox__close" type="button" onClick={onClose} aria-label="Close image viewer"><X /></button><button className="lightbox__arrow lightbox__arrow--left" type="button" onClick={(event) => { event.stopPropagation(); onChange((activeIndex - 1 + items.length) % items.length); }} aria-label="Previous image"><ChevronLeft /></button><figure onClick={(event) => event.stopPropagation()}><img src={item.src} alt={item.alt} /><figcaption>{item.category} · {String(activeIndex + 1).padStart(2, '0')} / {String(items.length).padStart(2, '0')}</figcaption></figure><button className="lightbox__arrow lightbox__arrow--right" type="button" onClick={(event) => { event.stopPropagation(); onChange((activeIndex + 1) % items.length); }} aria-label="Next image"><ChevronRight /></button></div>;
}
