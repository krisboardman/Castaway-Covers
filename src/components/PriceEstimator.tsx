'use client';

import { useState } from 'react';
import { priceRange, type EstimateKind, type Shape } from '@/lib/price-estimate';
import { trackEvent, trackLead } from '@/lib/analytics';

type Field = 'a' | 'b' | 'c' | 'depth' | 'height';

const SHAPE_NAMES: Record<Shape, string> = { straight: 'Straight', l: 'L-shaped', u: 'U-shaped' };

const SIDE_LABELS: Record<Shape, Partial<Record<Field, string>>> = {
  straight: { a: 'A. Length' },
  l: { a: 'A. Long side', b: 'B. Short side' },
  u: { a: 'A. Back', b: 'B. Left side', c: 'C. Right side' },
};

// Everything that differs between the two kinds of quote.
const KINDS: Record<EstimateKind, {
  heading: string;
  shapes: Shape[];
  depthLabel: string;
  heightLabel: string;
  subject: string;
  limits: Record<Field, [number, number]>;
}> = {
  bar: {
    heading: 'Get a price range for your grill island or bar',
    shapes: ['straight', 'l', 'u'],
    depthLabel: 'Counter depth, front to back',
    heightLabel: 'Height, floor to countertop',
    subject: 'Grill island / bar quote request',
    limits: { a: [24, 300], b: [24, 300], c: [24, 300], depth: [12, 72], height: [24, 60] },
  },
  sectional: {
    heading: 'Get a price range for your sectional',
    shapes: ['l', 'u'],
    depthLabel: 'Seat depth, front to back',
    heightLabel: 'Height, floor to top of back cushions',
    subject: 'Sectional quote request',
    limits: { a: [40, 300], b: [40, 300], c: [40, 300], depth: [24, 60], height: [18, 48] },
  },
};

// Top-down outlines, so people can tell which side is which.
const OUTLINES: Record<Shape, { path: string; labels: [string, number, number][] }> = {
  straight: { path: 'M30 40 H210 V80 H30 Z', labels: [['A', 120, 30]] },
  l: { path: 'M30 30 H210 V70 H70 V130 H30 Z', labels: [['A', 120, 20], ['B', 16, 85]] },
  u: { path: 'M30 30 H210 V130 H170 V70 H70 V130 H30 Z', labels: [['A', 120, 20], ['B', 16, 85], ['C', 226, 85]] },
};

const inputClass =
  'w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-brand-teal';

const money = (n: number) => `$${n.toLocaleString('en-US')}`;

export default function PriceEstimator({ kind }: { kind: EstimateKind }) {
  const config = KINDS[kind];
  const [shape, setShape] = useState<Shape>('l');
  const [values, setValues] = useState<Record<Field, string>>({ a: '', b: '', c: '', depth: '', height: '' });
  const [sticksUp, setSticksUp] = useState(false);
  const [range, setRange] = useState<{ low: number; high: number } | null>(null);
  const [error, setError] = useState('');
  const [contact, setContact] = useState({ name: '', email: '', phone: '', town: '', notes: '' });
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent' | 'failed'>('idle');

  const fields: [Field, string][] = [
    ...(Object.entries(SIDE_LABELS[shape]) as [Field, string][]),
    ['depth', config.depthLabel],
    ['height', config.heightLabel],
  ];

  // Any change to the measurements makes the shown range out of date.
  const edit = (change: () => void) => {
    change();
    setRange(null);
    setError('');
    setStatus('idle');
  };

  const showRange = (e: React.FormEvent) => {
    e.preventDefault();
    const n = (f: Field) => Number(values[f]) || 0;
    for (const [field, label] of fields) {
      const [min, max] = config.limits[field];
      if (n(field) < min || n(field) > max) {
        setError(`${label.replace(/^[ABC]\. /, '')}: enter a number from ${min} to ${max} inches, or contact us.`);
        return;
      }
    }
    if ((shape !== 'straight' && n('b') <= n('depth')) || (shape === 'u' && (n('c') <= n('depth') || n('a') <= n('depth')))) {
      setError('Measure each side along its outside edge, including the corner, so it is longer than the depth.');
      return;
    }
    setRange(priceRange(kind, { shape, a: n('a'), b: n('b'), c: n('c'), depth: n('depth'), height: n('height'), sticksUp }));
    trackEvent('estimate_shown', { kind, shape });
  };

  const sendRequest = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!range) return;
    setStatus('sending');
    try {
      const response = await fetch('https://formspree.io/f/xblkwzzr', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          _subject: `${config.subject}: ${contact.name}`,
          name: contact.name,
          email: contact.email,
          phone: contact.phone,
          town: contact.town,
          notes: contact.notes,
          shape: SHAPE_NAMES[shape],
          measurements: fields.map(([field, label]) => `${label}: ${values[field]}"`).join('; '),
          ...(kind === 'bar' && { something_sticks_up: sticksUp ? 'Yes' : 'No' }),
          estimate_shown: `${money(range.low)} to ${money(range.high)}`,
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

  const outline = OUTLINES[shape];

  return (
    <div className="mt-8 max-w-2xl mx-auto bg-white rounded-xl shadow-sm p-6 md:p-8">
      <h3 className="text-2xl font-bold text-gray-900 mb-1">{config.heading}</h3>
      <p className="text-gray-700 mb-5">A few measurements in inches. Rough is fine.</p>

      <form onSubmit={showRange} noValidate>
        <div className="flex flex-wrap gap-2 mb-4">
          {config.shapes.map((value) => (
            <label
              key={value}
              className={`flex items-center gap-2 cursor-pointer rounded-lg border-2 px-4 py-2 text-sm font-medium ${
                shape === value ? 'border-brand-teal bg-brand-teal/5 text-gray-900' : 'border-gray-200 text-gray-700'
              }`}
            >
              <input type="radio" name="estimateShape" checked={shape === value} onChange={() => edit(() => setShape(value))} />
              {SHAPE_NAMES[value]}
            </label>
          ))}
        </div>

        <svg viewBox="0 0 240 145" className="w-full max-w-xs mx-auto mb-2" role="img" aria-label="Top view showing which side is which">
          <path d={outline.path} fill="#f3f4f6" stroke="#374151" strokeWidth="2" />
          {outline.labels.map(([text, x, y]) => (
            <text key={text} x={x} y={y} textAnchor="middle" fontSize="15" fontWeight="bold" fill="#111827">{text}</text>
          ))}
        </svg>
        <p className="text-xs text-gray-500 text-center mb-4">Seen from above. Measure each side along its outside edge.</p>

        <div className="grid sm:grid-cols-2 gap-3">
          {fields.map(([field, label]) => (
            <label key={field} className="block text-sm font-medium text-gray-700">
              {label}
              <input
                type="number"
                inputMode="decimal"
                value={values[field]}
                onChange={(e) => edit(() => setValues({ ...values, [field]: e.target.value }))}
                className={`mt-1 ${inputClass}`}
                placeholder="inches"
              />
            </label>
          ))}
        </div>

        {kind === 'bar' && (
          <label className="flex items-start gap-2 mt-4 text-sm text-gray-700">
            <input type="checkbox" className="mt-1" checked={sticksUp} onChange={(e) => edit(() => setSticksUp(e.target.checked))} />
            A grill lid, tap, faucet or post sticks up above the counter
          </label>
        )}

        {error && <p className="mt-3 text-sm font-medium text-red-700" role="alert">{error}</p>}

        <button type="submit" className="mt-4 w-full bg-brand-teal text-white font-semibold px-6 py-3 rounded-lg hover:bg-brand-teal-dark">
          See my price range
        </button>
      </form>

      {range && (
        <div className="mt-6 border-t border-gray-200 pt-6">
          <div className="text-center" aria-live="polite">
            <p className="text-sm text-gray-600">Estimated price</p>
            <p className="text-3xl font-bold text-gray-900">{money(range.low)} to {money(range.high)}</p>
            <p className="text-sm text-gray-600 mt-1">A starting estimate. We confirm your final price after measuring.</p>
          </div>

          {status === 'sent' ? (
            <div className="mt-5 bg-green-50 border-2 border-green-400 rounded-lg p-5 text-center">
              <p className="font-bold text-gray-900">Request sent</p>
              <p className="text-gray-700 text-sm">Thank you. We&apos;ll be in touch within 24-48 hours.</p>
            </div>
          ) : (
            <form onSubmit={sendRequest} className="mt-5 space-y-3">
              <p className="font-semibold text-gray-900">Want an exact quote?</p>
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
              <button type="submit" disabled={status === 'sending'} className="w-full bg-orange-600 text-white font-semibold px-6 py-3 rounded-lg hover:bg-orange-700 disabled:opacity-60">
                {status === 'sending' ? 'Sending…' : 'Request my exact quote'}
              </button>
            </form>
          )}
        </div>
      )}
    </div>
  );
}
