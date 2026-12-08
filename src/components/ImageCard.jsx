import { ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';

export function ImageCard({ image, eyebrow, title, to, className = '' }) {
  return <Link className={`image-card ${className}`} to={to}><img src={image.src} alt={image.alt} loading="lazy" /><div className="image-card__veil" /><div className="image-card__copy"><span className="eyebrow eyebrow--light">{eyebrow}</span><h3>{title}</h3><span className="image-card__link">Discover <ArrowUpRight size={16} /></span></div></Link>;
}
