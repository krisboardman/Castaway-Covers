'use client';

import { useEffect, useState } from 'react';
import { useSearchParams } from 'next/navigation';
import Link from 'next/link';
import { decodeQuote, money, type OrderQuote } from '@/lib/order-quote';
import {
  WARRANTY_HEADLINE,
  WARRANTY_SUMMARY,
  WARRANTY_COVERED,
  WARRANTY_NOT_COVERED,
} from '@/config/warranty';

type Status = 'idle' | 'sending' | 'done' | 'error';

const inputClass =
  'w-full rounded-md border border-gray-300 px-3 py-2 text-gray-900 focus:border-brand-teal focus:outline-none focus:ring-1 focus:ring-brand-teal';
const labelClass = 'block text-sm font-medium text-gray-700 mb-1';

export default function OrderForm() {
  const params = useSearchParams();
  const encoded = params.get('q');
  const [quote, setQuote] = useState<OrderQuote | null>(null);
  const [ready, setReady] = useState(false);
  const [status, setStatus] = useState<Status>('idle');
  const [message, setMessage] = useState('');
  const [agreed, setAgreed] = useState(false);

  useEffect(() => {
    setQuote(decodeQuote(encoded));
    setReady(true);
  }, [encoded]);

  if (!ready) return <p className="text-gray-600">Loading your quote…</p>;

  if (!quote) {
    return (
      <div className="bg-white rounded-lg shadow-sm p-8">
        <h1 className="text-2xl font-bold text-gray-900 mb-3">We couldn't open this quote</h1>
        <p className="text-gray-700">
          This page works from the personal link in your quote message. Please use that link again, or contact
          us at <a className="text-brand-teal underline" href="mailto:support@castawaycovers.com">support@castawaycovers.com</a>{' '}
          or 732-639-0162 and we'll send a new one.
        </p>
      </div>
    );
  }

  if (status === 'done') {
    return (
      <div className="bg-white rounded-lg shadow-sm p-8">
        <h1 className="text-2xl font-bold text-gray-900 mb-3">Thank you!</h1>
        <p className="text-gray-700">{message}</p>
      </div>
    );
  }

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!quote) return;
    const form = new FormData(e.currentTarget);
    setStatus('sending');
    setMessage('');
    try {
      const res = await fetch('/api/order-form', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          quote,
          customer: Object.fromEntries(
            ['name', 'email', 'phone', 'street', 'city', 'zip', 'access', 'timing', 'notes', 'website'].map((k) => [
              k,
              String(form.get(k) ?? ''),
            ])
          ),
          agreed,
        }),
      });
      const data = await res.json().catch(() => ({}));
      if (res.ok && data.success) {
        setStatus('done');
        setMessage(data.message);
      } else {
        setStatus('error');
        setMessage(data.message || 'Something went wrong. Please try again, or email support@castawaycovers.com.');
      }
    } catch {
      setStatus('error');
      setMessage('Something went wrong. Please try again, or email support@castawaycovers.com.');
    }
  }

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold text-gray-900">
          {quote.customerName ? `Hi ${quote.customerName.split(' ')[0]}, ` : ''}let's get your covers started
        </h1>
        <p className="text-gray-700 mt-2">
          Please review your quote and the warranty below, then tell us where the covers are going.
        </p>
      </div>

      <section className="bg-white rounded-lg shadow-sm p-6">
        <h2 className="text-xl font-semibold text-gray-900 mb-4">
          Your quote{quote.quoteNumber ? ` #${quote.quoteNumber}` : ''}
        </h2>
        <ul className="divide-y divide-gray-200">
          {quote.items.map((item, i) => (
            <li key={i} className="flex justify-between gap-4 py-2 text-gray-700">
              <span>{item.description}</span>
              <span className="font-medium whitespace-nowrap">{money(item.price)}</span>
            </li>
          ))}
          <li className="flex justify-between gap-4 py-3 text-gray-900 font-bold text-lg">
            <span>Total</span>
            <span>{money(quote.total)}</span>
          </li>
        </ul>
        {quote.notes && <p className="text-gray-700 mt-3 whitespace-pre-line">{quote.notes}</p>}
      </section>

      <section className="bg-white rounded-lg shadow-sm p-6">
        <h2 className="text-xl font-semibold text-gray-900 mb-3">Warranty</h2>
        <div className="bg-green-50 p-4 rounded-md mb-4">
          <p className="font-bold text-gray-900">{WARRANTY_HEADLINE}</p>
          <p className="text-gray-700">{WARRANTY_SUMMARY}</p>
        </div>
        <div className="grid sm:grid-cols-2 gap-6 text-sm text-gray-700">
          <div>
            <h3 className="font-semibold text-gray-900 mb-1">Covered</h3>
            <ul className="list-disc list-inside space-y-1">
              {WARRANTY_COVERED.map((t) => (
                <li key={t}>{t}</li>
              ))}
            </ul>
          </div>
          <div>
            <h3 className="font-semibold text-gray-900 mb-1">Not covered</h3>
            <ul className="list-disc list-inside space-y-1">
              {WARRANTY_NOT_COVERED.map((t) => (
                <li key={t}>{t}</li>
              ))}
            </ul>
          </div>
        </div>
        <p className="text-sm text-gray-600 mt-4">
          The full warranty, including how to file a claim, is on our{' '}
          <Link href="/warranty" target="_blank" className="text-brand-teal underline">
            warranty page
          </Link>
          .
        </p>
      </section>

      <form onSubmit={onSubmit} className="bg-white rounded-lg shadow-sm p-6 space-y-5">
        <h2 className="text-xl font-semibold text-gray-900">Your details</h2>

        {/* Honeypot: real people never see or fill this */}
        <div aria-hidden="true" className="hidden">
          <label>
            Website
            <input type="text" name="website" tabIndex={-1} autoComplete="off" />
          </label>
        </div>

        <div className="grid sm:grid-cols-2 gap-4">
          <div>
            <label className={labelClass} htmlFor="name">Full name *</label>
            <input id="name" name="name" required maxLength={100} autoComplete="name" defaultValue={quote.customerName} className={inputClass} />
          </div>
          <div>
            <label className={labelClass} htmlFor="phone">Phone *</label>
            <input id="phone" name="phone" type="tel" required maxLength={30} autoComplete="tel" className={inputClass} />
          </div>
        </div>
        <div>
          <label className={labelClass} htmlFor="email">Email *</label>
          <input id="email" name="email" type="email" required maxLength={120} autoComplete="email" className={inputClass} />
        </div>

        <fieldset className="space-y-4">
          <legend className="text-sm font-medium text-gray-700 mb-1">Address where the covers will be installed *</legend>
          <input name="street" required maxLength={120} placeholder="Street address" autoComplete="street-address" className={inputClass} aria-label="Street address" />
          <div className="grid grid-cols-3 gap-4">
            <input name="city" required maxLength={60} placeholder="Town" autoComplete="address-level2" className={`${inputClass} col-span-2`} aria-label="Town" />
            <input name="zip" required maxLength={10} placeholder="ZIP" autoComplete="postal-code" className={inputClass} aria-label="ZIP code" />
          </div>
        </fieldset>

        <div>
          <label className={labelClass} htmlFor="access">Gate codes, parking, or anything we should know to get to your patio</label>
          <textarea id="access" name="access" rows={2} maxLength={500} className={inputClass} />
        </div>
        <div>
          <label className={labelClass} htmlFor="timing">Best days or times for installation</label>
          <input id="timing" name="timing" maxLength={200} className={inputClass} />
        </div>
        <div>
          <label className={labelClass} htmlFor="notes">Anything else?</label>
          <textarea id="notes" name="notes" rows={3} maxLength={1000} className={inputClass} />
        </div>

        <label className="flex items-start gap-3 text-sm text-gray-700">
          <input type="checkbox" required checked={agreed} onChange={(e) => setAgreed(e.target.checked)} className="mt-1" />
          <span>I've reviewed the quote and the warranty above, and I'd like to place this order.</span>
        </label>

        {status === 'error' && <p role="alert" className="text-red-700">{message}</p>}

        <button
          type="submit"
          disabled={status === 'sending'}
          className="w-full sm:w-auto rounded-md bg-brand-teal px-6 py-3 font-semibold text-white hover:bg-brand-teal-dark disabled:opacity-60"
        >
          {status === 'sending' ? 'Sending…' : 'Place my order'}
        </button>
      </form>
    </div>
  );
}
