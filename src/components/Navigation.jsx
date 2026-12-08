import { Menu, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { logoSrc, navLinks } from '@/data/content';

export function Navigation() {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const location = useLocation();
  useEffect(() => { setIsOpen(false); }, [location.pathname]);
  useEffect(() => { const handleScroll = () => setIsScrolled(window.scrollY > 36); window.addEventListener('scroll', handleScroll, { passive: true }); handleScroll(); return () => window.removeEventListener('scroll', handleScroll); }, []);
  return <header className={`site-nav ${isScrolled ? 'site-nav--scrolled' : ''}`}><div className="shell site-nav__inner"><Link className="site-nav__brand" to="/" aria-label="Horion House home"><img src={logoSrc} alt="Horion House — Hotel, Banquets, Dining" /></Link><nav className="site-nav__links" aria-label="Main navigation">{navLinks.map((link) => <Link className={location.pathname === link.to ? 'active' : ''} key={link.to} to={link.to}>{link.label}</Link>)}</nav><Link className="site-nav__enquire" to="/contact">Enquire <span>↗</span></Link><button className="site-nav__menu" type="button" aria-label={isOpen ? 'Close navigation' : 'Open navigation'} onClick={() => setIsOpen((open) => !open)}>{isOpen ? <X size={24} /> : <Menu size={24} />}</button></div><div className={`mobile-menu ${isOpen ? 'mobile-menu--open' : ''}`}><nav aria-label="Mobile navigation">{navLinks.map((link, index) => <Link key={link.to} to={link.to} style={{ transitionDelay: `${index * 35}ms` }}>{link.label}</Link>)}</nav><div className="mobile-menu__footer"><span>HORION HOUSE</span><a href="mailto:nikhil@horionhospitality.com">nikhil@horionhospitality.com</a></div></div></header>;
}
