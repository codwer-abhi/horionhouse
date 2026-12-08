import { useMemo, useState } from 'react';
import { Lightbox } from '@/components/Lightbox';
import { PageHero } from '@/components/PageHero';
import { Reveal } from '@/components/Reveal';
import { galleryCategories, galleryItems, images } from '@/data/content';

export function Gallery() {
  const [category, setCategory] = useState('All');
  const [activeIndex, setActiveIndex] = useState(null);
  const filtered = useMemo(() => category === 'All' ? galleryItems : galleryItems.filter((item) => item.category === category), [category]);
  return <div id="content"><PageHero image={images.hero} eyebrow="The gallery" title="A glimpse of the house" intro="Explore the spaces, textures, and moments that make Horion House feel like itself." /><section className="section gallery-page"><div className="shell"><div className="gallery-toolbar"><span className="eyebrow">The collection</span><div className="gallery-filters" role="tablist" aria-label="Gallery categories">{galleryCategories.map((item) => <button className={category === item ? 'active' : ''} key={item} type="button" onClick={() => setCategory(item)}>{item}</button>)}</div></div><div className="gallery-grid">{filtered.map((item, index) => <Reveal key={`${item.src}-${category}`} className={`gallery-item gallery-item--${item.size}`}><button type="button" onClick={() => setActiveIndex(index)}><img src={item.src} alt={item.alt} loading="lazy" /><span>{item.category}<i>↗</i></span></button></Reveal>)}</div></div></section>{activeIndex !== null ? <Lightbox items={filtered} activeIndex={activeIndex} onClose={() => setActiveIndex(null)} onChange={setActiveIndex} /> : null}</div>;
}
