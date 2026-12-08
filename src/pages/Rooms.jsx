import { ButtonLink } from '@/components/ButtonLink';
import { PageHero } from '@/components/PageHero';
import { Reveal } from '@/components/Reveal';
import { RoomPricingCard } from '@/components/RoomPricingCard';
import { SectionHeading } from '@/components/SectionHeading';
import { images } from '@/data/content';
import { roomPricing } from '@/data/roomsData';

export function Rooms() {
  return <div id="content"><PageHero image={images.suite} eyebrow="Rooms & suites" title="Space to settle in" intro="Calm, considered rooms for slow mornings, deep rest, and the simple luxury of feeling entirely at ease." /><section className="section section--ivory rooms-intro"><div className="shell rooms-intro__grid"><Reveal><span className="eyebrow">A room of your own</span><h2>Designed for<br /><em>the pause.</em></h2></Reveal><Reveal><p className="intro-copy">Each room is a quiet composition of natural textures, generous proportions, and thoughtful details. Official room amenities, sizes, and occupancy details will be confirmed by the Horion House team.</p><ButtonLink to="/contact?enquiry=Rooms">Enquire about a stay</ButtonLink></Reveal></div></section><section className="section rooms-list"><div className="shell"><div className="rooms-list__header"><SectionHeading eyebrow="The collection" title={<>Stay in your<br /><em>own rhythm.</em></>} description="Official Horion House rates are shown below in Indian Rupees. Room details and facilities are available on request." /></div><div className="room-pricing-grid">{roomPricing.map((room) => <Reveal key={room.id}><RoomPricingCard room={room} image={images[room.imageKey]} /></Reveal>)}</div></div></section><section className="section section--green rooms-cta"><div className="shell rooms-cta__grid"><div><span className="eyebrow eyebrow--light">A little more time</span><h2>Stay for<br /><em>the feeling.</em></h2></div><div><p>Tell us what brings you to Horion House and we will help shape a stay that feels right for you.</p><ButtonLink to="/contact?enquiry=Rooms" variant="light">Begin your enquiry</ButtonLink></div></div></section></div>;
}
