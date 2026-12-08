import { Footer } from '@/components/Footer';
import { Navigation } from '@/components/Navigation';

export function Layout({ children }) {
  return <><Navigation /><main>{children}</main><Footer /></>;
}
