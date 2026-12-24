import type { Metadata } from 'next';
import { Suspense } from 'react';
import OrderForm from './OrderForm';

// Private page: reached only from the link Kristen sends with a quote.
export const metadata: Metadata = {
  title: 'Your Castaway Covers Order',
  robots: { index: false, follow: false },
};

export default function OrderFormPage() {
  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <Suspense fallback={<p className="text-gray-600">Loading your quote…</p>}>
          <OrderForm />
        </Suspense>
      </div>
    </div>
  );
}
