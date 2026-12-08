import { ArrowUpRight, BedDouble, Users } from 'lucide-react';
import { Link } from 'react-router-dom';
import { formatInr } from '@/data/roomsData';

export function RoomPricingCard({ room, image }) {
  const isExtraPerson = room.id === 'extra-person';
  return <article className={`room-pricing-card ${isExtraPerson ? 'room-pricing-card--extra' : ''}`}><div className="room-pricing-card__image"><img src={image.src} alt={image.alt} loading="lazy" /><span>{room.category}</span></div><div className="room-pricing-card__body"><span className="eyebrow">{room.id === 'extra-person' ? 'Additional rate' : 'Horion House rooms'}</span><h3>{room.displayName}</h3><p>{room.description}</p><div className="room-pricing-card__meta"><span><BedDouble size={15} />Details on request</span><span><Users size={15} />Occupancy to be confirmed</span></div><div className="room-pricing-card__footer"><div><small>From</small><strong>{formatInr(room.price)}</strong></div><Link className="room-pricing-card__link" to={`/contact?enquiry=Rooms&room=${encodeURIComponent(room.name)}`}><span>Enquire now</span><ArrowUpRight size={16} /></Link></div></div></article>;
}
