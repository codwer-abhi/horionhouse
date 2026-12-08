export const logoSrc = '/WhatsApp_Image_2026-12-07_at_11.57.28_AM.jpeg';
import img from "../../public/landingpage.jpeg"
import img1 from "../../public/bedroom.jpeg"
import img2 from "../../public/dinning.jpeg"
import img3 from "../../public/contact.jpeg"
import img4 from "../../public/washroom.jpeg"
export const navLinks = [
  { label: 'Home', to: '/' },
  { label: 'Our Story', to: '/our-story' },
  { label: 'Rooms & Suites', to: '/rooms' },
  { label: 'About Us', to: '/about' },
  { label: 'Banquets', to: '/banquets' },
  { label: 'Dining', to: '/dining' },
  { label: 'Gallery', to: '/gallery' },
  { label: 'Contact', to: '/contact' },
];

export const images = {
  hero: { src: img1, alt: 'Horion House inspired hotel architecture glowing at dusk' },
  story: { src: img, alt: 'Contemporary architectural facade in soft evening light' },
  suite: { src: img1, alt: 'Elegant hotel room opening onto a bright balcony' },
  room: { src: 'https://images.pexels.com/photos/35747339/pexels-photo-35747339.jpeg?auto=compress&cs=tinysrgb&w=1400', alt: 'Calm neutral bedroom with soft architectural lighting' },
  washroom:{ src: img4, alt: 'Modern hotel bathroom with clean lines and natural light' },
  dining: { src: img2, alt: 'Refined dining table set with glassware and linen' },
  banquet: { src: 'https://images.pexels.com/photos/12688995/pexels-photo-12688995.jpeg?auto=compress&cs=tinysrgb&w=1400', alt: 'Grand banquet hall with chandeliers and floral details' },
  wedding: { src: 'https://images.pexels.com/photos/29040997/pexels-photo-29040997.jpeg?auto=compress&cs=tinysrgb&w=1400', alt: 'Elegant wedding reception tables ready for guests' },
  dinner: { src: 'https://images.pexels.com/photos/8856555/pexels-photo-8856555.jpeg?auto=compress&cs=tinysrgb&w=1400', alt: 'Candlelit table setting for an intimate dinner' },
  contact: { src: img3, alt: 'Contact page hero image with hotel exterior and landscaping' },
};

export const galleryItems = [
  { ...images.hero, category: 'Architecture', size: 'wide' },
  { ...images.suite, category: 'Rooms', size: 'tall' },
  { ...images.dining, category: 'Dining', size: 'standard' },
  { ...images.banquet, category: 'Banquets', size: 'standard' },
  { ...images.story, category: 'Architecture', size: 'tall' },
  { ...images.wedding, category: 'Events', size: 'wide' },
  { ...images.room, category: 'Rooms', size: 'standard' },
  { ...images.dinner, category: 'Experiences', size: 'tall' },
  { src: 'https://images.pexels.com/photos/6728103/pexels-photo-6728103.jpeg?auto=compress&cs=tinysrgb&w=1400', alt: 'Illuminated hotel exterior reflected in the evening', category: 'Architecture', size: 'standard' },
  { src: 'https://images.pexels.com/photos/12689009/pexels-photo-12689009.jpeg?auto=compress&cs=tinysrgb&w=1400', alt: 'Ornate ballroom with tables prepared for a celebration', category: 'Banquets', size: 'wide' },
  { src: 'https://images.pexels.com/photos/12181763/pexels-photo-12181763.jpeg?auto=compress&cs=tinysrgb&w=1400', alt: 'Warm wine service and glassware in an intimate dining setting', category: 'Dining', size: 'standard' },
  { src: 'https://images.pexels.com/photos/10445927/pexels-photo-10445927.jpeg?auto=compress&cs=tinysrgb&w=1400', alt: 'Festive dining table with soft golden light', category: 'Experiences', size: 'tall' },
];

export const galleryCategories = ['All', 'Hotel', 'Rooms', 'Dining', 'Banquets', 'Events', 'Architecture', 'Experiences'];
