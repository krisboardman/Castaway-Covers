import { redirect } from 'next/navigation';
import { ONLINE_ORDERING } from '@/config/pricing';

// The cart is hidden while the site takes quote requests instead of orders.
export default function CartLayout({ children }: { children: React.ReactNode }) {
  if (!ONLINE_ORDERING) redirect('/design');
  return children;
}
