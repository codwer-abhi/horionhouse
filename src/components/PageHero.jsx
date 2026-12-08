import { ArrowDown } from 'lucide-react';
import { Link } from 'react-router-dom';

export function PageHero({ image, eyebrow, title, intro }) {
  return <section className="page-hero"><img src={image.src} alt={image.alt} /><div className="page-hero__veil" /><div className="shell page-hero__content"><span className="eyebrow eyebrow--light">{eyebrow}</span><h1>{title}</h1><p>{intro}</p></div><Link className="page-hero__scroll" to="#content"><ArrowDown size={16} /> Scroll to explore</Link></section>;
}
