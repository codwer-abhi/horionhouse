import { ArrowLeft, ArrowRight, Quote } from 'lucide-react';
import { useState } from 'react';

const testimonials = [{ quote: 'A beautiful sense of calm from the first moment. Every detail feels intentional, warm, and entirely unhurried.', name: 'Guest reflection', detail: 'A considered stay' }, { quote: 'The kind of place that makes a gathering feel effortless — gracious service, wonderful atmosphere, and room to breathe.', name: 'Celebration guest', detail: 'An evening at Horion House' }, { quote: 'There is a rare ease to the house. It feels polished without ever losing the feeling of being genuinely welcomed.', name: 'Returning guest', detail: 'A weekend well spent' }];

export function TestimonialSlider() {
  const [active, setActive] = useState(0);
  const testimonial = testimonials[active];
  return <div className="testimonial-slider"><Quote className="testimonial-slider__quote" size={48} strokeWidth={1} /><p>“{testimonial.quote}”</p><div className="testimonial-slider__byline"><span>{testimonial.name}</span><small>{testimonial.detail}</small></div><div className="testimonial-slider__controls"><span>{String(active + 1).padStart(2, '0')} <i>/</i> {String(testimonials.length).padStart(2, '0')}</span><div><button type="button" onClick={() => setActive((active - 1 + testimonials.length) % testimonials.length)} aria-label="Previous testimonial"><ArrowLeft size={16} /></button><button type="button" onClick={() => setActive((active + 1) % testimonials.length)} aria-label="Next testimonial"><ArrowRight size={16} /></button></div></div></div>;
}
