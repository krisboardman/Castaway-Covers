import { NextResponse } from 'next/server';
import { Resend } from 'resend';

// Emails the photos attached to a quote request. The request itself goes through
// Formspree, which can't carry files.
const SENDER_ADDRESS = process.env.RESEND_FROM_EMAIL || 'Castaway Covers <orders@castawaycovers.com>';
const MAX_PHOTOS = 3;
const MAX_TOTAL_BYTES = 4 * 1024 * 1024;

const fail = (status: number) => NextResponse.json({ success: false }, { status });

export async function POST(request: Request) {
  try {
    const formData = await request.formData();
    const text = (key: string) => String(formData.get(key) || '').slice(0, 2000);
    const name = text('name');
    const email = text('email');
    const photos = formData.getAll('photo').filter((entry): entry is File => entry instanceof File);

    const valid =
      name &&
      /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) &&
      photos.length > 0 &&
      photos.length <= MAX_PHOTOS &&
      photos.every((photo) => photo.type === 'image/jpeg' || photo.type === 'image/png') &&
      photos.reduce((total, photo) => total + photo.size, 0) <= MAX_TOTAL_BYTES;
    if (!valid) return fail(400);

    const resend = new Resend(process.env.RESEND_API_KEY);
    const { error } = await resend.emails.send({
      from: SENDER_ADDRESS,
      to: process.env.NOTIFICATION_EMAIL || 'support@castawaycovers.com',
      replyTo: email,
      subject: `Photos for quote request: ${name}`,
      text: `${text('summary')}\n\nName: ${name}\nEmail: ${email}\nPhone: ${text('phone') || 'Not provided'}`,
      attachments: await Promise.all(
        photos.map(async (photo) => ({ filename: photo.name, content: Buffer.from(await photo.arrayBuffer()) })),
      ),
    });
    // Resend reports a rejected email in `error` rather than throwing.
    if (error) {
      console.error('QUOTE_PHOTOS_NOT_SENT', error);
      return fail(502);
    }
    return NextResponse.json({ success: true });
  } catch (error) {
    console.error('QUOTE_PHOTOS_NOT_SENT', error);
    return fail(500);
  }
}
