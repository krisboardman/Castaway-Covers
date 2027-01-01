'use client';

import { useEffect, useState } from 'react';
import { trackLead } from '@/lib/analytics';
import { compressImage } from '@/lib/compress-image';

const inputClass =
  'w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-brand-teal';

const money = (n: number) => `$${n.toLocaleString('en-US')}`;

/**
 * A price range and the form that asks for an exact quote. Stays mounted while
 * there is no range, so typed contact details survive a changed measurement.
 */
export default function QuoteRequest({
  range,
  subject,
  details,
}: {
  range: { low: number; high: number } | null;
  subject: string;
  /** What the customer chose, sent along with their contact details. */
  details: Record<string, string>;
}) {
  const [contact, setContact] = useState({ name: '', email: '', phone: '', town: '', notes: '' });
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent' | 'failed'>('idle');
  const [photos, setPhotos] = useState<File[]>([]);
  const [photoNote, setPhotoNote] = useState('');
  const [preparing, setPreparing] = useState(false);
  const [photosFailed, setPhotosFailed] = useState(false);
  const request = JSON.stringify([range, details]);

  // A changed request can be sent again.
  useEffect(() => {
    setStatus('idle');
  }, [request]);

  if (!range) return null;

  const choosePhotos = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const input = e.target;
    const files = Array.from(input.files || []);
    const reject = (message: string) => {
      input.value = '';
      setPhotos([]);
      setPhotoNote(message);
    };
    setPhotoNote('');
    if (files.length > 3) return reject('Please choose up to 3 photos.');
    if (files.some((file) => file.size > 25 * 1024 * 1024)) return reject('Each photo must be under 25MB.');
    setPreparing(true);
    const smaller = await Promise.all(files.map((file) => compressImage(file)));
    setPreparing(false);
    const usable =
      smaller.every((file) => file.type === 'image/jpeg' || file.type === 'image/png') &&
      smaller.reduce((total, file) => total + file.size, 0) <= 4 * 1024 * 1024;
    if (!usable) return reject('Those photos could not be added. Try fewer, or text them to 732-639-0162.');
    setPhotos(smaller);
  };

  // Returns whether the photos were emailed. The request is sent either way.
  const sendPhotos = async (estimate: string) => {
    const body = new FormData();
    body.append('name', contact.name);
    body.append('email', contact.email);
    body.append('phone', contact.phone);
    body.append('summary', [subject, `Estimate shown: ${estimate}`, ...Object.entries(details).map(([k, v]) => `${k}: ${v}`)].join('\n'));
    photos.forEach((photo) => body.append('photo', photo));
    try {
      const response = await fetch('/api/quote-photos', { method: 'POST', body, signal: AbortSignal.timeout(30000) });
      return response.ok;
    } catch {
      return false;
    }
  };

  const send = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('sending');
    const estimate = `${money(range.low)} to ${money(range.high)}`;
    const emailed = photos.length > 0 && (await sendPhotos(estimate));
    setPhotosFailed(photos.length > 0 && !emailed);
    try {
      const response = await fetch('https://formspree.io/f/xblkwzzr', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          _subject: `${subject}: ${contact.name}`,
          ...contact,
          ...details,
          photos:
            photos.length === 0
              ? 'None'
              : emailed
                ? `${photos.length}, sent in a separate email`
                : `${photos.length} chosen but they did not send. Ask the customer for them.`,
          estimate_shown: estimate,
        }),
      });
      if (response.ok) {
        trackLead('estimate');
        setStatus('sent');
      } else {
        setStatus('failed');
      }
    } catch {
      setStatus('failed');
    }
  };

  return (
    <>
      <div className="text-center" aria-live="polite">
        <p className="text-sm text-gray-600">Estimated price</p>
        <p className="text-3xl font-bold text-gray-900">{money(range.low)} to {money(range.high)}</p>
        <p className="text-sm text-gray-600 mt-1">A starting estimate. We confirm your final price after measuring.</p>
      </div>

      {status === 'sent' ? (
        <div className="mt-5 bg-green-50 border-2 border-green-400 rounded-lg p-5 text-center">
          <p className="font-bold text-gray-900">Request sent</p>
          <p className="text-gray-700 text-sm">Thank you. We&apos;ll be in touch within 24-48 hours.</p>
          {photosFailed && (
            <p className="text-sm font-medium text-amber-700 mt-2" role="alert">
              Your photos didn&apos;t go through. Please text them to 732-639-0162.
            </p>
          )}
        </div>
      ) : (
        <form onSubmit={send} className="mt-5 space-y-3">
          <p className="font-semibold text-gray-900">Want an exact quote?</p>
          {/* First in the form, and boxed, so it isn't missed. */}
          <label className="block cursor-pointer rounded-lg border-2 border-dashed border-brand-teal bg-brand-teal/5 p-4">
            <span className="block font-semibold text-gray-900">📷 Add photos of your furniture</span>
            <span className="block text-sm text-gray-600 mb-2">Optional, up to 3</span>
            <input type="file" accept="image/jpeg,image/png" multiple onChange={choosePhotos} className="block w-full text-sm" />
            {preparing && <span className="block text-sm text-gray-600 mt-2">Preparing photos…</span>}
            {photos.length > 0 && <span className="block text-sm font-medium text-green-700 mt-2">{photos.length} photo{photos.length > 1 ? 's' : ''} ready</span>}
            {photoNote && <span className="block text-sm font-medium text-red-700 mt-2" role="alert">{photoNote}</span>}
          </label>
          <div className="grid sm:grid-cols-2 gap-3">
            <input required aria-label="Name" placeholder="Name" className={inputClass} value={contact.name} onChange={(e) => setContact({ ...contact, name: e.target.value })} />
            <input required type="email" aria-label="Email" placeholder="Email" className={inputClass} value={contact.email} onChange={(e) => setContact({ ...contact, email: e.target.value })} />
            <input type="tel" aria-label="Phone (optional)" placeholder="Phone (optional)" className={inputClass} value={contact.phone} onChange={(e) => setContact({ ...contact, phone: e.target.value })} />
            <input aria-label="Town (optional)" placeholder="Town (optional)" className={inputClass} value={contact.town} onChange={(e) => setContact({ ...contact, town: e.target.value })} />
          </div>
          <textarea aria-label="Anything else (optional)" placeholder="Anything else? (optional)" rows={3} className={inputClass} value={contact.notes} onChange={(e) => setContact({ ...contact, notes: e.target.value })} />
          {status === 'failed' && (
            <p className="text-sm font-medium text-red-700" role="alert">
              That didn&apos;t send. Please try again or text us at 732-639-0162.
            </p>
          )}
          <button type="submit" disabled={status === 'sending' || preparing} className="w-full bg-orange-600 text-white font-semibold px-6 py-3 rounded-lg hover:bg-orange-700 disabled:opacity-60">
            {status === 'sending' ? 'Sending…' : 'Request my exact quote'}
          </button>
        </form>
      )}
    </>
  );
}
