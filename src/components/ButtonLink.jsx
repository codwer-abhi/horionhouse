import { ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';

export function ButtonLink({ children, to, variant = 'dark', className = '' }) {
  return <Link className={`button button--${variant} ${className}`} to={to}><span>{children}</span><ArrowUpRight size={16} strokeWidth={1.5} /></Link>;
}
