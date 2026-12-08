# Project memory

## Product intent & audience

- Horion House: production-quality, multi-page luxury hotel website (Vite + React + JSX + React Router) targeting affluent guests and event/banquet enquiries.
- 8 pages: Home, Our Story, Rooms & Suites, About Us, Banquets, Dining, Gallery, Contact.
- Contact form composes a prefilled email (mailto) to nikhil@horionhospitality.com — no backend submission; structured for future email-service integration.
- Room enquiry flow: Book Now / Enquire Now on each room card navigates to Contact with the room name prefilled into the form and encoded email body.
- Phone, address, menus, map, and social links remain editable placeholders; no lorem ipsum.

## Brand personality & voice

- International luxury hospitality brand: refined, warm, understated elegance — not corporate or generic.
- Real, specific copy; hospitality photography only (lobbies, suites, dining, banquets, architectural details).

## Visual design & UX direction

- Palette: white and ivory backgrounds, deep forest green sections, champagne gold accents and accent lines; alternate light/dark sections for depth.
- Typography: large serif headings with proper scaling; clean elegant type for pricing display.
- Layout: cinematic full-width hero imagery, spacious asymmetric editorial grids, premium image cards, elegant section dividers.
- Room pricing cards: photo, room name, short description, prominently displayed INR (₹) price, Book/Enquire CTA, smooth hover animation, fully responsive and mobile-readable.
- Footer: dark forest green, 4 columns, social icons, copyright + Privacy/Terms.
- Motion: Framer Motion page transitions, GSAP ScrollTrigger reveals, Lenis smooth scroll, parallax, staggered fades, image reveal masks, 3D card tilts; must respect `prefers-reduced-motion`.
- Navbar: transparent over hero, solid on scroll, hover underline animation, mobile hamburger drawer.
- Gallery: working filters + lightbox; testimonial slider.
- Accessibility & SEO: semantic HTML, alt attributes, per-page titles/descriptions, lazy loading, code splitting via lazy routes, clean console.

## Decisions, constraints & rationale

- Fully converted to JavaScript/JSX; duplicate TypeScript sources removed; build/lint checks point to JS. Design preservation is explicit: no changes to existing visuals, animations, 3D effects, navbar/footer, or responsive layouts.
- Centralized pricing in `src/data/roomsData.js`; all pricing displays read from it — never hardcode amounts.
- Official INR rates (do not alter, do not merge singles/doubles): Deluxe ₹5,000; Suite ₹7,500; Deluxe Single ₹4,500; Deluxe Double ₹5,000; Suite Single ₹7,000; Suite Double ₹7,500; Extra Person ₹1,500. No invented prices.
- Structure: `src/{assets,components,pages,data,styles}` + `public/{images,videos,logo}`; one JSX file per component; styles split into `global.css`, `responsive.css`, `animations.css`.
- Key components: Navbar, Footer, Hero, RoomCard, RoomPricing, GalleryGrid, ContactForm, Button, PageTransition, LoadingScreen, ScrollToTop; animations centralized in `animations/` + `useScrollAnimation` hook.
- Contact form fields: Full Name, Email, Phone, Enquiry Type (Rooms/Banquets/Dining/General), optional check-in/check-out dates, Number of Guests, Message; validates, encodes subject/body with `encodeURIComponent`, confirms email app opening.
- All buttons/links functional; verified production build, type check, lint, routes, all seven prices, enquiry prefills, and mailto redirection pass.

## Open questions & assumptions

- Real phone number, address, map embed, social URLs, and room photos/descriptions may still need replacing/upgrading beyond placeholders.
- Backend/email service integration planned but not chosen; mailto remains the submission path.
- Final image assets (stock vs. generated) for pricing cards and 3D element placement to be confirmed for visual consistency.