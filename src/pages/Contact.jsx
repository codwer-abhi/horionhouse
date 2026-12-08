import { Clock3, Mail, MapPin, Phone } from 'lucide-react';
import { useSearchParams } from 'react-router-dom';
import { ContactForm } from '@/components/ContactForm';
import { PageHero } from '@/components/PageHero';
import { Reveal } from '@/components/Reveal';
import { SectionHeading } from '@/components/SectionHeading';
import { images } from '@/data/content';

export function Contact() {
  const [searchParams] = useSearchParams();
  const enquiry = searchParams.get('enquiry') || 'General';
  const room = searchParams.get('room') || '';
  return <div id="content"><PageHero image={images.contact} eyebrow="Contact Horion House" title="We would love to hear from you" intro="Whether you are planning a stay, a celebration, or simply want to know more, our team is here." /><section className="section section--ivory contact-intro"><div className="shell contact-intro__grid"><Reveal><SectionHeading eyebrow="Get in touch" title={<>Let's begin<br /><em>the conversation.</em></>} description="Tell us a little about what you have in mind and we will come back to you with the details." /></Reveal><Reveal><div className="contact-details"><a href="mailto:nikhil@horionhospitality.com"><Mail size={19} /><span><small>Email</small>nikhil@horionhospitality.com</span></a><a href="tel:+0000000000"><Phone size={19} /><span><small>Phone</small>Phone placeholder</span></a><div><MapPin size={19} /><span><small>Address</small>Address placeholder<br />City · Country</span></div><div><Clock3 size={19} /><span><small>Response time</small>We will be in touch soon</span></div></div></Reveal></div></section><section className="section contact-form-section"><div className="shell contact-form-section__grid"><Reveal><span className="eyebrow">Your enquiry</span><h2>Make it<br /><em>personal.</em></h2><p>Complete the form and your email application will open with all the details prepared for you. Required fields are marked with an asterisk.</p></Reveal><Reveal><ContactForm defaultEnquiry={enquiry} defaultRoom={room} /></Reveal></div></section><section className="contact-map"><div className="contact-map__pattern" /><div className="shell contact-map__content"><span className="eyebrow">Find us here</span><h2>A place to<br /><em>arrive at.</em></h2><div className="map-placeholder"><MapPin size={22} /><span>Google Maps integration placeholder</span><small>Address details to be confirmed</small></div></div></section></div>;
}
