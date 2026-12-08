import { BrowserRouter, Route, Routes } from 'react-router-dom';
import { Layout } from '@/components/Layout';
import { ScrollToTop } from '@/components/ScrollToTop';
import { About } from '@/pages/About';
import { Banquets } from '@/pages/Banquets';
import { Contact } from '@/pages/Contact';
import { Dining } from '@/pages/Dining';
import { Gallery } from '@/pages/Gallery';
import { Home } from '@/pages/Home';
import { OurStory } from '@/pages/OurStory';
import { Rooms } from '@/pages/Rooms';

function App() {
  return <BrowserRouter><ScrollToTop /><Layout><Routes><Route path="/" element={<Home />} /><Route path="/our-story" element={<OurStory />} /><Route path="/rooms" element={<Rooms />} /><Route path="/about" element={<About />} /><Route path="/banquets" element={<Banquets />} /><Route path="/dining" element={<Dining />} /><Route path="/gallery" element={<Gallery />} /><Route path="/contact" element={<Contact />} /></Routes></Layout></BrowserRouter>;
}

export default App;
