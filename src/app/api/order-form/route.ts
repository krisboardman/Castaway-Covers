import { NextResponse } from 'next/server';
import { Resend } from 'resend';
import { sanitizeQuote, money } from '@/lib/order-quote';

const SENDER_ADDRESS = process.env.RESEND_FROM_EMAIL || 'Castaway Covers <orders@castawaycovers.com>';
const NOTIFY = process.env.NOTIFICATION_EMAIL || 'support@castawaycovers.com';

const field = (v: unknown, max: number) =>
  typeof v === 'string' ? v.replace(/[\r\n]+/g, ' ').trim().slice(0, max) : '';
const longField = (v: unknown, max: number) =>
  typeof v === 'string' ? v.trim().slice(0, max) : '';

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const c = body?.customer ?? {};

    // Honeypot: pretend success so bots move on
    if (field(c.website, 100)) return NextResponse.json({ success: true, message: 'Thank you!' });

    const quote = sanitizeQuote(body?.quote);
    const customer = {
      name: field(c.name, 100),
      email: field(c.email, 120),
      phone: field(c.phone, 30),
      street: field(c.street, 120),
      city: field(c.city, 60),
      zip: field(c.zip, 10),
      access: longField(c.access, 500),
      timing: field(c.timing, 200),
      notes: longField(c.notes, 1000),
    };

    const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(customer.email);
    if (!quote || !body?.agreed || !emailOk || !customer.name || !customer.phone || !customer.street || !customer.city || !customer.zip) {
      return NextResponse.json(
        { success: false, message: 'Please fill in all the required fields and confirm you have reviewed the quote.' },
        { status: 400 }
      );
    }

    // Backup in the Vercel function logs in case email is down
    console.log('ORDER_FORM_RECEIVED', JSON.stringify({ timestamp: new Date().toISOString(), customer, quote }));

    const itemLines = quote.items.map((i) => `  - ${i.description}: ${money(i.price)}`).join('\n');
    const emailToYou = `
ORDER FORM SUBMITTED
====================

Quote${quote.quoteNumber ? ` #${quote.quoteNumber}` : ''} (as shown to the customer):
${itemLines}
  TOTAL: ${money(quote.total)}
${quote.notes ? `\nQuote notes: ${quote.notes}\n` : ''}
CUSTOMER:
  Name: ${customer.name}
  Email: ${customer.email}
  Phone: ${customer.phone}

INSTALL ADDRESS:
  ${customer.street}
  ${customer.city}, ${customer.zip}

Access notes: ${customer.access || 'None'}
Best days/times: ${customer.timing || 'None'}
Other notes: ${customer.notes || 'None'}

The customer confirmed they reviewed the quote and the warranty.
(Compare the total above against your own quote before invoicing.)
`;

    // The customer copy is fixed text plus their own name, so this form
    // cannot be used to send arbitrary messages to other people.
    const emailToCustomer = `
Hi ${customer.name.split(' ')[0]},

Thank you! We received your order form${quote.quoteNumber ? ` for quote #${quote.quoteNumber}` : ''}, and we'll be in touch shortly to confirm the details and next steps.

If anything needs to change, just reply to this email or call 732-639-0162.

Castaway Covers
www.castawaycovers.com
`;

    try {
      const resend = new Resend(process.env.RESEND_API_KEY);
      await resend.emails.send({
        from: SENDER_ADDRESS,
        to: NOTIFY,
        replyTo: customer.email,
        subject: `Order form from ${customer.name} - ${money(quote.total)}`,
        text: emailToYou,
      });
      await resend.emails.send({
        from: SENDER_ADDRESS,
        to: customer.email,
        subject: 'We received your Castaway Covers order form',
        text: emailToCustomer,
      });
    } catch (emailError) {
      console.error('ORDER_FORM_EMAIL_FAILED', emailError);
      return NextResponse.json(
        {
          success: false,
          message:
            'We had trouble sending your confirmation. Please email support@castawaycovers.com or call 732-639-0162 so we can confirm your order.',
        },
        { status: 502 }
      );
    }

    return NextResponse.json({
      success: true,
      message: "We've received your details and sent a confirmation to your email. We'll be in touch shortly to confirm next steps.",
    });
  } catch (error) {
    console.error('Error handling order form:', error);
    return NextResponse.json({ success: false, message: 'Something went wrong. Please try again.' }, { status: 500 });
  }
}
